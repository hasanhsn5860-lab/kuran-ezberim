export default async () => {
  const key = process.env.VAPID_PUBLIC_KEY;
  if (!key) return new Response("VAPID_PUBLIC_KEY is not configured", { status: 500 });
  return Response.json({ publicKey: key });
};