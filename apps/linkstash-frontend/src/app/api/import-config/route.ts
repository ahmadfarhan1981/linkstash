// Read the running server's environment only when this endpoint is requested.
export const dynamic = "force-dynamic";

export async function GET() {
  const raw = process.env.IMPORT_TIMEOUT;
  const parsed = raw?.trim() ? Number(raw) : NaN;
  const timeout =
    Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : 120000;

  return Response.json(
    { timeout },
    { headers: { "Cache-Control": "no-store" } },
  );
}
