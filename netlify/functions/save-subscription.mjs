import { getStore } from "@netlify/blobs";

const json = (data, status=200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store" }
});

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const body = await req.json();
    const { subscription, city, timezone } = body || {};
    if (!subscription?.endpoint || !subscription?.keys?.p256dh || !subscription?.keys?.auth) {
      return json({ error: "Invalid push subscription" }, 400);
    }
    if (typeof city !== "string" || !city.trim() || typeof timezone !== "string" || !timezone.trim()) {
      return json({ error: "City and timezone are required" }, 400);
    }
    // Yalnızca bilinen tarayıcı bildirim servisleri ve listedeki şehirler kabul edilir
    const adres = new URL(subscription.endpoint);
    const servisler = ["fcm.googleapis.com", "push.services.mozilla.com", "push.apple.com", "notify.windows.com"];
    if (adres.protocol !== "https:" || !servisler.some(h => adres.hostname === h || adres.hostname.endsWith("." + h))) {
      return json({ error: "Invalid endpoint" }, 400);
    }
    const sehirler = ["İstanbul","Ankara","İzmir","Bursa","Antalya","Konya","Adana","Gaziantep","Kayseri","Samsun","Trabzon","Erzurum","Diyarbakır","Şanlıurfa","Istanbul","Izmir","Diyarbakir","Sanliurfa"];
    if (!sehirler.includes(city.trim())) return json({ error: "Unknown city" }, 400);
    // Store only the push endpoint/keys and the user's chosen city/timezone.
    const store = getStore("prayer-push-subscriptions");
    const id = Buffer.from(subscription.endpoint).toString("base64url");
    await store.set(id, JSON.stringify({
      subscription,
      city: city.trim(),
      country: "Turkey",
      timezone: timezone.trim(),
      lastSent: {}
    }));
    return json({ ok: true });
  } catch {
    return json({ error: "Could not save subscription" }, 400);
  }
};