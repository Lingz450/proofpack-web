import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function daysBetween(a: Date, b: Date) {
  const ms = b.getTime() - a.getTime();
  return ms / (1000 * 60 * 60 * 24);
}

async function runReminders() {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const users = await prisma.user.findMany();

  for (const user of users) {
    const [packs, documents] = await Promise.all([
      prisma.pack.findMany({
        where: { userId: user.id },
        include: {
          requirements: true,
        },
      }),
      prisma.document.findMany({
        where: { userId: user.id },
      }),
    ]);

    const notifications: {
      type: "PACK_SUBMISSION" | "DOCUMENT_EXPIRY" | "WEEKLY_DIGEST";
      packId?: string;
      documentId?: string;
      channel: "EMAIL" | "WHATSAPP" | "PUSH";
      dueAt: Date;
      message: string;
    }[] = [];

    // Pack submission reminders based on per-pack settings.
    for (const pack of packs) {
      if (
        pack.targetSubmissionDate &&
        pack.submissionReminderDays !== null &&
        pack.submissionReminderDays !== undefined
      ) {
        const target = new Date(pack.targetSubmissionDate);
        const reminderDate = new Date(
          target.getTime() -
            pack.submissionReminderDays * 24 * 60 * 60 * 1000,
        );

        if (reminderDate >= now && reminderDate <= tomorrow) {
          const daysLeft = Math.round(daysBetween(now, target));
          notifications.push({
            type: "PACK_SUBMISSION",
            packId: pack.id,
            documentId: undefined,
            channel: "EMAIL",
            dueAt: reminderDate,
            message: `Your pack "${pack.name}" is scheduled for submission in ${daysLeft} days.`,
          });
        }
      }
    }

    // Document expiry reminders (default 30 days lead).
    for (const doc of documents) {
      if (doc.validUntil) {
        const expiry = new Date(doc.validUntil);
        const reminderDate = new Date(
          expiry.getTime() - 30 * 24 * 60 * 60 * 1000,
        );
        if (reminderDate >= now && reminderDate <= tomorrow) {
          const daysLeft = Math.round(daysBetween(now, expiry));
          notifications.push({
            type: "DOCUMENT_EXPIRY",
            packId: undefined,
            documentId: doc.id,
            channel: "EMAIL",
            dueAt: reminderDate,
            message: `Document "${doc.title}" will expire in approximately ${daysLeft} days.`,
          });
        }
      }
    }

    // Weekly digest: if today is Monday, create one digest notification.
    if (now.getDay() === 1) {
      const upcomingPacks = packs.filter(
        (pack) =>
          pack.targetSubmissionDate &&
          new Date(pack.targetSubmissionDate) >= now &&
          daysBetween(now, new Date(pack.targetSubmissionDate)) <= 30,
      );

      const expiringDocuments = documents.filter(
        (doc) =>
          doc.validUntil &&
          new Date(doc.validUntil) >= now &&
          daysBetween(now, new Date(doc.validUntil)) <= 60,
      );

      const message = `Weekly digest: ${upcomingPacks.length} upcoming pack deadlines and ${expiringDocuments.length} documents expiring soon.`;

      notifications.push({
        type: "WEEKLY_DIGEST",
        packId: undefined,
        documentId: undefined,
        channel: "EMAIL",
        dueAt: now,
        message,
      });
    }

    if (notifications.length === 0) {
      // eslint-disable-next-line no-continue
      continue;
    }

    await prisma.notificationLog.createMany({
      data: notifications.map((n) => ({
        userId: user.id,
        type: n.type,
        packId: n.packId ?? null,
        documentId: n.documentId ?? null,
        channel: n.channel,
        dueAt: n.dueAt,
        message: n.message,
      })),
    });

    for (const n of notifications) {
      // Stub: here you would integrate with real providers.
      // eslint-disable-next-line no-console
      console.log(
        `[Reminder] To: ${user.email} | Type: ${n.type} | Channel: ${n.channel} | Message: ${n.message}`,
      );
    }
  }
}

export async function GET() {
  await runReminders();
  return new Response("Reminders run.", { status: 200 });
}

