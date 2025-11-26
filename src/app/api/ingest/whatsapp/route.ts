import { uploadDocument } from "@/app/dashboard/actions";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const formData = await req.formData();

  const file = formData.get("file");
  const from = (formData.get("from") as string | null) ?? "";

  if (!file || !(file instanceof File)) {
    return new Response("No media file provided.", { status: 400 });
  }

  const internalFormData = new FormData();
  internalFormData.set("file", file);
  internalFormData.set(
    "description",
    `Uploaded via WhatsApp${from ? ` from ${from}` : ""}.`,
  );

  try {
    await uploadDocument(internalFormData);
    return new Response("WhatsApp media stored.", { status: 200 });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      JSON.stringify({
        event: "WHATSAPP_INGEST_ERROR",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error ingesting WhatsApp media",
      }),
    );
    return new Response("Failed to ingest WhatsApp media.", {
      status: 500,
    });
  }
}

