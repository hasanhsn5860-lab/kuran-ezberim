const icerik = document.getElementById("icerik");
const harekesiz = m => m.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/ٱ/g, "ا");
const besmelesiz = m => harekesiz(m).startsWith("بسم") ? m.split(/\s+/).slice(4).join(" ") : m;
const sesCal = new Audio();
const sakla = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} };

// Ana menü: bir bölüm açılınca ana sayfa gizlenir
const geri = document.createElement("button");
geri.id = "geri"; geri.textContent = "← Ana menü";
document.querySelector("main").prepend(geri);
function temizleBolum() { sesCal.pause(); sesCal.onended = null; kapat(); durdurHepsi(); }
geri.onclick = () => { temizleBolum(); document.body.classList.remove("bolum"); scrollTo(0, 0); };
const eskiAc = window.ac;
window.ac = mod => { sesCal.pause(); document.body.classList.add("bolum"); eskiAc(mod); scrollTo(0, 0); };
// Bölümlerdeki "Kapat" düğmesi de ana menüye döndürür
icerik.addEventListener("click", e => { if (e.target.textContent.trim() === "Kapat") geri.onclick(); });

function bolum(html) {
    temizleBolum();
    document.body.classList.add("bolum");
    icerik.hidden = false; icerik.innerHTML = html; scrollTo(0, 0);
}
for (const [ad, is] of [["📜 Yasin", yasin], ["🤲 Namaz Duaları", dualar], ["📿 Zikirmatik", zikir], ["🏆 Bilgi Yarışması", yarisma]]) {
    const b = document.createElement("button");
    b.textContent = ad; b.onclick = is;
    document.querySelector(".kartlar").appendChild(b);
}

// Yeni sureler
(async () => {
    for (const s of [["duha",93,"Duha Suresi"],["insirah",94,"İnşirah Suresi"],["tin",95,"Tîn Suresi"],["kadr",97,"Kadir Suresi"],
        ["tekasur",102,"Tekâsür Suresi"],["humeze",104,"Hümeze Suresi"],["maun",107,"Mâûn Suresi"],["tebbet",111,"Tebbet Suresi"]]) {
        try { await sureYukle(s); const a = sureler[s[0]].ayetler[0]; a[0] = besmelesiz(a[0]); } catch (e) {}
    }
})();

// Yasin: hafız okur, okunan ayet parlar
async function yasin() {
    bolum(`<h2>Yasin Suresi</h2><p id="yd">Yükleniyor...</p>`);
    try {
        const c = await fetch("https://api.alquran.cloud/v1/surah/36/editions/ar.alafasy,tr.transliteration,tr.diyanet");
        if (!c.ok) throw 0;
        const [ar, ok, me] = (await c.json()).data;
        if (!document.getElementById("yd")) return;
        icerik.innerHTML = `<h2>Yasin Suresi</h2><div id="yk"><button id="yb">▶️ Dinle</button> <span id="yd">Bir ayete dokunursan oradan başlar.</span></div>` +
            ar.ayahs.map((a, i) => `<div class="ayet"><b>${i + 1}</b><p dir="rtl" lang="ar">${duzMetin(i ? a.text : besmelesiz(duzMetin(a.text)))}</p><p>${duzMetin(ok.ayahs[i].text)}</p><small>${duzMetin(me.ayahs[i].text)}</small></div>`).join("");
        const kutular = icerik.querySelectorAll(".ayet"), dugme = document.getElementById("yb"), durum = document.getElementById("yd");
        let sira = 0;
        const cal = i => {
            sira = i;
            kutular.forEach((k, j) => k.classList.toggle("okunan", i === j));
            kutular[i].scrollIntoView({ behavior: "smooth", block: "center" });
            durum.textContent = `${i + 1}. ayet okunuyor`;
            sesCal.src = ar.ayahs[i].audio;
            dugme.textContent = "⏸️ Durdur";
            sesCal.play().catch(() => { durum.textContent = "Ses çalınamadı."; dugme.textContent = "▶️ Dinle"; });
        };
        sesCal.onended = () => sira + 1 < kutular.length ? cal(sira + 1) : (dugme.textContent = "▶️ Dinle");
        dugme.onclick = () => {
            if (sesCal.paused) cal(sira);
            else { sesCal.pause(); dugme.textContent = "▶️ Dinle"; }
        };
        kutular.forEach((k, i) => k.onclick = () => cal(i));
    } catch (e) {
        const d = document.getElementById("yd");
        if (d) d.textContent = "Yasin yüklenemedi. İnternetini kontrol et.";
    }
}

function dualar() {
    const liste = [
        ["Sübhaneke", "Sübhânekellâhümme ve bi hamdik, ve tebârakesmük, ve teâlâ ceddük, (vecelle senâük) ve lâ ilâhe ğayrük."],
        ["Ettehiyyatü", "Ettehiyyâtü lillâhi vessalevâtü vettayyibât. Esselâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berakâtüh. Esselâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh."],
        ["Allâhümme Salli", "Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."],
        ["Allâhümme Barik", "Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârakte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd."],
        ["Rabbenâ Âtinâ", "Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhirati haseneten ve kınâ azâben-nâr."],
        ["Rabbenağfirlî", "Rabbenağfirlî ve li vâlideyye ve lil mü'minîne yevme yekûmül hisâb."],
        ["Kunut 1", "Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîk. Ve nü'minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleykel-hayra küllehû neşkürüke ve lâ nekfürük. Ve nahleu ve netrükü men yefcürük."],
        ["Kunut 2", "Allâhümme iyyâke na'büdü ve leke nüsallî ve nescüdü ve ileyke nes'â ve nahfidü. Nercû rahmeteke ve nahşâ azâbek. İnne azâbeke bil küffâri mülhık."]];
    // Kayıt dosyası adları; Rabbena duaları Kur'an ayeti olduğu için hafızdan gelir
    const dosya = ["subhaneke", "ettehiyyatu", "salli", "barik", null, null, "kunut1", "kunut2"];
    const ayet = { 4: "2:201", 5: "14:41" };
    bolum(`<h2>Namaz Duaları</h2>` + liste.map(([a, m], i) => `<details><summary>${a}</summary><p>${m}</p>
        <button class="dinle" data-i="${i}">▶️ Dinle</button> <small></small></details>`).join(""));
    icerik.querySelectorAll(".dinle").forEach(b => b.onclick = async () => {
        const i = Number(b.dataset.i), not = b.nextElementSibling;
        const calan = b.textContent.startsWith("⏸️");
        sesCal.pause(); sesCal.onended = null;
        icerik.querySelectorAll(".dinle").forEach(x => x.textContent = "▶️ Dinle");
        if (calan) return;
        not.textContent = "";
        try {
            sesCal.src = ayet[i]
                ? (await (await fetch(`https://api.alquran.cloud/v1/ayah/${ayet[i]}/ar.alafasy`)).json()).data.audio
                : `${dosya[i]}.mp3`;
            sesCal.onended = () => b.textContent = "▶️ Dinle";
            await sesCal.play();
            b.textContent = "⏸️ Durdur";
            if (i === 4) not.textContent = "Ayet, duadan önceki birkaç kelimeyle başlar.";
        } catch (e) { not.textContent = ayet[i] ? "Ses açılamadı." : "Bu duanın sesi henüz eklenmedi."; }
    });
}

function zikir() {
    let n = Number(sakla("zikir")) || 0;
    bolum(`<h2>Zikirmatik</h2><p id="zt"></p><button id="zb">${n}</button><br><button id="zs">Sıfırla</button>`);
    const b = document.getElementById("zb");
    const yaz = () => { b.textContent = n; sakla("zikir", n); document.getElementById("zt").textContent = `33'lük tur: ${Math.floor(n / 33)}`; };
    b.onclick = () => { n++; if (n % 33 === 0 && navigator.vibrate) navigator.vibrate(200); yaz(); };
    document.getElementById("zs").onclick = () => { n = 0; yaz(); };
    yaz();
}

function yarisma() {
    const secilen = karistir(sorular).slice(0, 10);
    let i = 0, puan = 0;
    bolum(`<h2>Bilgi Yarışması</h2><div id="yr"></div>`);
    const alan = document.getElementById("yr");
    const sor = () => {
        if (i === secilen.length) {
            const rekor = Math.max(puan, Number(sakla("rekor")) || 0);
            sakla("rekor", rekor);
            alan.innerHTML = `<h3>Puanın: ${puan} / ${secilen.length}</h3><p>En iyi puanın: ${rekor}</p><button>Tekrar oyna</button>`;
            alan.querySelector("button").onclick = yarisma;
            return;
        }
        const s = secilen[i];
        const yanlis = karistir([...new Set(sorular.map(x => x.cevap))].filter(c => c !== s.cevap)).slice(0, 2);
        alan.innerHTML = `<p>Soru ${i + 1}/${secilen.length} · Puan ${puan}</p><h3>${s.soru}</h3>`;
        const siklar = karistir([s.cevap, ...yanlis]).map(c => {
            const b = document.createElement("button");
            b.className = "sik"; b.textContent = c;
            b.onclick = () => {
                if (c === s.cevap) puan++;
                siklar.forEach(x => { x.disabled = true; if (x.textContent === s.cevap) x.classList.add("dogru"); });
                const ileri = document.createElement("button");
                ileri.textContent = "Devam"; ileri.onclick = () => { i++; sor(); };
                alan.appendChild(ileri);
            };
            alan.appendChild(b);
            return b;
        });
    };
    sor();
}

// Günün ayeti
(() => {
    const hepsi = Object.keys(sureler).flatMap(k => sureler[k].ayetler.map((a, i) => [k, i, a]));
    const simdi = new Date();
    const gun = Math.floor((simdi - simdi.getTimezoneOffset() * 60000) / 86400000);
    const [k, i, a] = hepsi[gun % hepsi.length];
    const kutu = document.createElement("section");
    kutu.className = "sayac"; kutu.id = "gunun";
    kutu.innerHTML = `<h2>🌙 Günün Ayeti</h2><p dir="rtl" lang="ar">${a[0]}</p><p>${a[1]}</p><p>${a[2]}</p>
        <small>${sureler[k].ad}, ${i + 1}. ayet</small><br><button id="gd">▶️ Dinle</button> <button id="gp">📤 Arkadaşına gönder</button>`;
    document.querySelector(".kartlar").before(kutu);
    document.getElementById("gd").onclick = async e => {
        try {
            const c = await (await fetch(`https://api.alquran.cloud/v1/ayah/${sureNo[k]}:${i + 1}/ar.alafasy`)).json();
            sesCal.onended = null; sesCal.src = c.data.audio; await sesCal.play();
        } catch (h) { e.target.textContent = "Ses açılamadı"; }
    };
    document.getElementById("gp").onclick = async e => {
        const metin = `${a[0]}\n${a[2]}\n(${sureler[k].ad}, ${i + 1})\nhttps://kuran-ezberim.netlify.app`;
        try {
            if (navigator.share) await navigator.share({ text: metin });
            else { await navigator.clipboard.writeText(metin); e.target.textContent = "Kopyalandı ✓"; }
        } catch (h) {}
    };
})();


// Sesler üst üste binmesin
sesCal.addEventListener("play", () => { ilahiDurdur(); hafizDurdur(); });
document.querySelector("video")?.addEventListener("play", () => sesCal.pause());

// Ezan: site açıkken vakit girince okunur ve bildirim çıkar
(() => {
    const ezan = new Audio("ezan.mp3");
    const okunan = new Set();
    let acik = false;
    const kutu = document.createElement("section");
    kutu.id = "ezanAyari";
    kutu.innerHTML = `<button id="ea">🔔 Ezan sesini aç</button> <button id="ed" hidden>⏹️ Ezanı durdur</button>
        <p id="en"><small>Ezan yalnızca bu site açıkken okunur.</small></p>`;
    document.querySelector(".kartlar").before(kutu);
    const ac = document.getElementById("ea"), dur = document.getElementById("ed"), not = document.getElementById("en");
    const durdur = () => { ezan.pause(); ezan.currentTime = 0; dur.hidden = true; };
    dur.onclick = durdur;
    ezan.onended = durdur;

    ac.onclick = async () => {
        if (acik) { acik = false; durdur(); ac.textContent = "🔔 Ezan sesini aç"; return; }
        acik = true;
        ac.textContent = "🔕 Ezan sesini kapat";
        // Tarayıcı, sesi sonradan çalabilmek için ilk dokunuşta izin verir
        ezan.muted = true;
        try { await ezan.play(); ezan.pause(); ezan.currentTime = 0; } catch (e) {}
        ezan.muted = false;
        let izin = "yok";
        if ("Notification" in window) izin = await Notification.requestPermission();
        if (izin === "granted" && navigator.serviceWorker) navigator.serviceWorker.register("sw.js").catch(() => {});
        not.textContent = izin === "granted"
            ? "Açık. Site açık kaldığı sürece vakit girince ezan okunur ve bildirim çıkar."
            : "Ezan sesi açık, bildirim izni yok. Siteyi açık tut.";
    };

    async function bildir(metin, zaman) {
        const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul",
            year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
            .formatToParts(zaman).map(x => [x.type, x.value]));
        const tag = `vakit-${p.year}-${p.month}-${p.day}-${p.hour}:${p.minute}`;
        if (!("Notification" in window) || Notification.permission !== "granted") return;
        try {
            const kayit = await navigator.serviceWorker?.getRegistration();
            if (kayit) await kayit.showNotification("Kuran Ezberim", { body: metin, icon: "favicon.svg", tag });
            else new Notification("Kuran Ezberim", { body: metin, tag });
        } catch (e) {}
    }

    setInterval(() => {
        if (!acik) return;
        const simdi = Date.now();
        const v = vakitler.find(v => simdi >= v.zaman && simdi - v.zaman < 60000);
        if (!v || okunan.has(+v.zaman)) return;
        okunan.add(+v.zaman);
        sesCal.pause(); ilahiDurdur(); hafizDurdur();
        dur.hidden = false;
        ezan.currentTime = 0;
        ezan.play().catch(() => { not.textContent = "Ezan sesi çalınamadı."; dur.hidden = true; });
        bildir(`${v.ad} vakti girdi.`, v.zaman);
    }, 1000);
})();

// Site kapalıyken namaz vakti bildirimi (Netlify Functions gerekir)
(() => {
    const b = document.createElement("button");
    b.textContent = "📲 Site kapalıyken de bildir";
    const not = document.createElement("p");
    document.getElementById("ezanAyari").append(b, not);
    let acik = false;
    navigator.serviceWorker?.getRegistration().then(r => r?.pushManager?.getSubscription()).then(s => {
        if (s) { acik = true; b.textContent = "📴 Arka plan bildirimini kapat"; }
    }).catch(() => {});
    const sehir = document.getElementById("sehir");
    b.onclick = async () => {
        b.disabled = true;
        try {
            if (acik) { await removePrayerPush(); not.textContent = "Kapatıldı."; }
            else { await setupPrayerPush(sehir.value); not.textContent = "Açıldı. Vakit girince kısa bildirim gelir; ezanın tamamı okunmaz."; }
            acik = !acik;
            b.textContent = acik ? "📴 Arka plan bildirimini kapat" : "📲 Site kapalıyken de bildir";
        } catch (e) { not.textContent = e.message; }
        b.disabled = false;
    };
    sehir.addEventListener("change", () => { if (acik) setupPrayerPush(sehir.value).catch(e => not.textContent = e.message); });
})();
