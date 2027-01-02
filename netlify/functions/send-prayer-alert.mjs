import { getStore } from "@netlify/blobs";
import webpush from "web-push";

const PRAYERS = [
  ["İmsak", "Fajr"], ["Öğle", "Dhuhr"], ["İkindi", "Asr"],
  ["Akşam", "Maghrib"], ["Yatsı", "Isha"]
];

function localParts(timeZone) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(now);
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return {
    date: `${p.day}-${p.month}-${p.year}`,
    dayKey: `${p.year}-${p.month}-${p.day}`,
    minute: `${p.hour}:${p.minute}`
  };
}

export default async () => {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env;
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !VAPID_SUBJECT) {
    console.error("Missing VAPID environment variables");
    return;
  }
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

  const store = getStore("prayer-push-subscriptions");
  const listing = await store.list();
  const onbellek = new Map(); // her şehrin vakti bir kez çekilir
  for (const item of listing.blobs || []) {
    let record;
    try { record = await store.get(item.key, { type: "json" }); } catch { continue; }
    if (!record?.subscription || !record.city || !record.timezone) continue;

    try {
      const now = localParts(record.timezone);
      const url = new URL(`https://api.aladhan.com/v1/timingsByCity/${now.date}`);
      url.searchParams.set("city", record.city);
      url.searchParams.set("country", "Turkey");
      url.searchParams.set("method", "13");
      const adres = url.toString();
      if (!onbellek.has(adres)) {
        onbellek.set(adres, fetch(adres).then(r => r.ok ? r.json() : null).catch(() => null));
      }
      const result = await onbellek.get(adres);
      if (result?.code !== 200) continue;

      const dakika = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
      let vakit = "";
      const due = PRAYERS.find(([name, key]) => {
        const time = String(result.data.timings[key] || "").slice(0, 5);
        const gecikme = dakika(now.minute) - dakika(time);
        if (gecikme < 0 || gecikme > 4 || record.lastSent?.[`${now.dayKey}-${key}`] === true) return false;
        vakit = time;
        return true;
      });
      if (!due) continue;

      const [name, key] = due;
      const payload = JSON.stringify({
        title: `Ezan vakti: ${name}`,
        body: `${record.city} için ${name} vakti girdi.`,
        tag: `vakit-${now.dayKey}-${vakit}`,
        url: "/"
      });
      try {
        await webpush.sendNotification(record.subscription, payload, { TTL: 300 });
        record.lastSent = { ...(record.lastSent || {}), [`${now.dayKey}-${key}`]: true };
        await store.set(item.key, JSON.stringify(record));
      } catch (err) {
        if (err.statusCode === 404 || err.statusCode === 410) {
          await store.delete(item.key);
        } else {
          console.error("Push send failed", err.statusCode || err.message);
        }
      }
    } catch (err) {
      console.error("Prayer check failed", err.message);
    }
  }
};