import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });
  try {
    const { endpoint } = await req.json();
    if (typeof endpoint !== "string" || !endpoint) return Response.json({ error: "Endpoint required" }, { status: 400 });
    const id = Buffer.from(endpoint).toString("base64url");
    await getStore("prayer-push-subscriptions").delete(id);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Could not remove subscription" }, { status: 400 });
  }
};