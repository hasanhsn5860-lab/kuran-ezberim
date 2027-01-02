// Add this file to the site and call setupPrayerPush("Istanbul") after the user enables notifications.
function base64UrlToUint8Array(base64Url) {
  const padding = "=".repeat((4 - base64Url.length % 4) % 4);
  const base64 = (base64Url + padding).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
}

async function setupPrayerPush(city) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    throw new Error("Bu tarayıcı Web Push bildirimlerini desteklemiyor.");
  }
  if (!window.isSecureContext) throw new Error("Bildirimler HTTPS gerektirir.");
  const permission = await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Bildirim izni verilmedi.");

  await navigator.serviceWorker.register("/sw.js");
  const registration = await navigator.serviceWorker.ready;
  const keyResponse = await fetch("/.netlify/functions/push-public-key", { cache: "no-store" });
  if (!keyResponse.ok) throw new Error("Push anahtarı alınamadı.");
  const { publicKey } = await keyResponse.json();
  if (!publicKey) throw new Error("VAPID public key eksik.");

  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: base64UrlToUint8Array(publicKey)
    });
  }

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Istanbul";
  const saved = await fetch("/.netlify/functions/save-subscription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subscription, city, timezone })
  });
  if (!saved.ok) throw new Error("Bildirim aboneliği kaydedilemedi.");
  return "Arka plan bildirim aboneliği tamamlandı.";
}

async function removePrayerPush() {
  const registration = await navigator.serviceWorker.getRegistration("/");
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  await fetch("/.netlify/functions/remove-subscription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ endpoint: subscription.endpoint })
  });
  await subscription.unsubscribe();
}

window.setupPrayerPush = setupPrayerPush;
window.removePrayerPush = removePrayerPush;