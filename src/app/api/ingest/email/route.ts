import { uploadDocument } from "@/app/dashboard/actions";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const formData = await req.formData();

  const file = formData.get("file");
  const from = (formData.get("from") as string | null) ?? "";
  const subject = (formData.get("subject") as string | null) ?? "";

  if (!file || !(file instanceof File)) {
    return new Response("No file attached.", { status: 400 });
  }

  const internalFormData = new FormData();
  internalFormData.set("file", file);
  if (subject) {
    internalFormData.set("title", subject);
  }
  internalFormData.set(
    "description",
    `Uploaded via email${from ? ` from ${from}` : ""}.`,
  );

  try {
    await uploadDocument(internalFormData);
    return new Response("Email attachment stored.", { status: 200 });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      JSON.stringify({
        event: "EMAIL_INGEST_ERROR",
        error:
          error instanceof Error ? error.message : "Unknown error ingesting email",
      }),
    );
    return new Response("Failed to ingest email attachment.", {
      status: 500,
    });
  }
}

