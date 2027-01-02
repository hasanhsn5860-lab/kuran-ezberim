const sureler = {
    fatiha: {
        ad: "Fatiha Suresi",
        ayetler: [
            ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
             "Bismillahirrahmanirrahim.",
             "Rahmân ve Rahîm olan Allah'ın adıyla."],

            ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
             "Elhamdü lillahi rabbil âlemin.",
             "Hamd, âlemlerin Rabbi Allah'a mahsustur."],

            ["الرَّحْمَٰنِ الرَّحِيمِ",
             "Errahmânirrahim.",
             "O, Rahmân'dır, Rahîm'dir."],

            ["مَالِكِ يَوْمِ الدِّينِ",
             "Mâliki yevmiddin.",
             "Hesap gününün sahibidir."],

            ["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
             "İyyâke na'büdü ve iyyâke nesteîn.",
             "Yalnız sana kulluk eder, yalnız senden yardım dileriz."],

            ["اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
             "İhdinas sırâtal müstakîm.",
             "Bizi dosdoğru yola ilet."],

            ["صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
             "Sırâtallezîne en'amte aleyhim ğayril mağdûbi aleyhim ve leddâllîn.",
             "Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapmışların yoluna değil."]
        ]
    },

    ihlas: {
        ad: "İhlas Suresi",
        ayetler: [
            ["قُلْ هُوَ اللَّهُ أَحَدٌ",
             "Kul hüvallâhü ehad.",
             "De ki: O, Allah'tır, tektir."],

            ["اللَّهُ الصَّمَدُ",
             "Allâhüssamed.",
             "Allah, her şeyin kendisine muhtaç olduğu, kendisi hiçbir şeye muhtaç olmayandır."],

            ["لَمْ يَلِدْ وَلَمْ يُولَدْ",
             "Lem yelid ve lem yûled.",
             "Doğurmamış ve doğmamıştır."],

            ["وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
             "Ve lem yekün lehû küfüven ehad.",
             "Hiçbir şey onun dengi değildir."]
        ]
    },

    felak: {
        ad: "Felak Suresi",
        ayetler: [
            ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
             "Kul eûzü birabbil felak.",
             "De ki: Sabahın Rabbine sığınırım."],

            ["مِنْ شَرِّ مَا خَلَقَ",
             "Min şerri mâ halak.",
             "Yarattıklarının kötülüğünden."],

            ["وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
             "Ve min şerri ğâsikın izâ vekab.",
             "Karanlığı çöktüğünde gecenin kötülüğünden."],

            ["وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
             "Ve min şerrin neffâsâti fil ukad.",
             "Düğümlere üfleyenlerin kötülüğünden."],

            ["وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
             "Ve min şerri hâsidin izâ hased.",
             "Haset ettiği zaman hasetçinin kötülüğünden."]
        ]
    },

    nas: {
        ad: "Nas Suresi",
        ayetler: [
            ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
             "Kul eûzü birabbin nâs.",
             "De ki: İnsanların Rabbine sığınırım."],

            ["مَلِكِ النَّاسِ",
             "Melikin nâs.",
             "İnsanların hükümdarına."],

            ["إِلَٰهِ النَّاسِ",
             "İlâhin nâs.",
             "İnsanların ilahına."],

            ["مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
             "Min şerril vesvâsil hannâs.",
             "Sinsi vesvesecinin kötülüğünden."],

            ["الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
             "Ellezî yüvesvisü fî sudûrin nâs.",
             "O ki insanların gönüllerine vesvese verir."],

            ["مِنَ الْجِنَّةِ وَالنَّاسِ",
             "Minel cinneti ven nâs.",
             "Cinlerden ve insanlardan olanların kötülüğünden."]
        ]
    }
};
let temizle = null;

let acikMod = null;

function durdurHepsi() {
    hafizDurdur();
    if (temizle) {
        temizle();
        temizle = null;
    }
    if (kontrolDinleme) {
        const d = kontrolDinleme;
        kontrolDinleme = null;
        d.onresult = d.onerror = d.onend = null;
        d.abort();
    }
}

function ac(mod) {
    durdurHepsi();
    acikMod = mod;

    const secim = document.getElementById("sure").value;
    const sure = sureler[secim];
    const alan = document.getElementById("icerik");
    alan.hidden = false;

    if (mod === "ezber") {
        alan.innerHTML = `
            <h2>${sure.ad}</h2>
            <button onclick="okunusuGizle()">Okunuşu gizle / göster</button>
            <p>
                <label>Tekrar sayısı:
                    <select id="tekrar">
                        <option>1</option>
                        <option selected>3</option>
                        <option>5</option>
                        <option>10</option>
                    </select>
                </label>
                <button onclick="hafizDurdur()">⏹ Durdur</button>
            </p>
            <p id="sesDurum" role="status"></p>
            <p><small>Ses: Mişari Raşid el-Afâsî,
                <a href="https://everyayah.com/" target="_blank" rel="noopener" style="color:#e8bf70">everyayah.com</a></small></p>
            ${sure.ayetler.map((ayet, i) => `
    <p>${i + 1}. Ayet</p>
    <p dir="rtl" style="font-size:32px">${ayet[0]}</p>
    <p class="okunus" style="font-size:20px">${ayet[1]}</p>
    <button onclick="hafizDinle(${i + 1})">▶ ${i + 1}. ayeti dinle</button>
`).join("")}
        `;
    }

    if (mod === "test") {
        alan.innerHTML = `
            <h2>Ezberimi Test Et</h2>
            <h3>${sure.ad}</h3>
            <p>Metne bakmadan okumaya çalış.</p>
            <button id="ipucuButon">İpucu Al</button>
            <p id="ipucu" dir="rtl" style="font-size:32px"></p>
            <button onclick="ac('ezber')">Sureyi Göster</button>
            <button onclick="kapat()">Kapat</button>
        `;

        let sira = 0;
        document.getElementById("ipucuButon").onclick = () => {
            document.getElementById("ipucu").textContent =
                (sira + 1) + ". ayet: " + sure.ayetler[sira][0].split(" ").slice(0, 2).join(" ");
            sira = (sira + 1) % sure.ayetler.length;
        };
    }

    if (mod === "sesli") {
        alan.innerHTML = `
            <h2>Sesli Oku</h2>
            <h3>${sure.ad}</h3>
            ${sure.ayetler.map((ayet, i) => `
    <p><strong>${i + 1}. Ayet</strong></p>
    <p dir="rtl" style="font-size:32px">${ayet[0]}</p>
    <p><strong>Okunuş:</strong> ${ayet[1]}</p>
    <p><strong>Meal:</strong> ${ayet[2]}</p>
`).join("")}
            <button id="baslat">Kaydı Başlat</button>
            <button id="durdur" disabled>Kaydı Bitir</button>
            <p id="durum">Mikrofon hazır.</p>
            <button onclick="okumayiKontrolEt()">🎙️ Okumamı Kontrol Et</button>
<p id="kontrolSonuc"></p>
<button onclick="if(kontrolDinleme) kontrolDinleme.stop()">
    Kontrolü Bitir
</button>
            <audio id="ses" controls></audio>
            <br>
            <button onclick="kapat()">Kapat</button>
        `;

        const baslat = document.getElementById("baslat");
        const durdur = document.getElementById("durdur");
        const durum = document.getElementById("durum");
        const ses = document.getElementById("ses");

        let akis, kayit, adres;
        let aktif = true;

        temizle = () => {
            aktif = false;
            if (kayit && kayit.state === "recording") kayit.stop();
            if (akis) akis.getTracks().forEach(t => t.stop());
            if (adres) URL.revokeObjectURL(adres);
        };

        baslat.onclick = async () => {
            baslat.disabled = true;
            try {
                akis = await navigator.mediaDevices.getUserMedia({audio:true});
                if (!aktif) {
                    akis.getTracks().forEach(t => t.stop());
                    return;
                }

                kayit = new MediaRecorder(akis);
                const parcalar = [];

                kayit.ondataavailable = e => {
                    if (e.data.size) parcalar.push(e.data);
                };

                kayit.onstop = () => {
                    akis.getTracks().forEach(t => t.stop());
                    if (!aktif) return;
                    if (adres) URL.revokeObjectURL(adres);
                    adres = URL.createObjectURL(
                        new Blob(parcalar, {type:kayit.mimeType})
                    );
                    ses.src = adres;
                    durum.textContent = "Kayıt tamamlandı.";
                    baslat.disabled = false;
                    durdur.disabled = true;
                };

                kayit.start();
                durum.textContent = "Kayıt yapılıyor...";
                durdur.disabled = false;
            } catch (e) {
                if (akis) akis.getTracks().forEach(t => t.stop());
                durum.textContent = "Mikrofon açılamadı: " + e.message;
                baslat.disabled = false;
            }
        };

        durdur.onclick = () => {
            if (kayit && kayit.state === "recording") kayit.stop();
        };
    }

    if (mod === "soru") {
        alan.innerHTML = `
            <h2>Din ve İman Soru-Cevap</h2>
            <p><small>Din Kültürü ve Ahlak Bilgisi öğretmenim Muhammed Çoban hocama selamlar 🌿</small></p>
            <input id="ara" type="search" placeholder="Soru ara: abdest, iman..." aria-label="Soru ara">
            <div id="liste"></div>
            <p><small>Burada her sorunun cevabı yok. Kendi durumunla ilgili
            dinî sorular için müftülüğe veya bir hocaya danış.</small></p>
            <button onclick="kapat()">Kapat</button>
        `;

        const kucuk = m => m.toLocaleLowerCase("tr");
        const liste = document.getElementById("liste");
        const goster = aranan => {
            const bulunan = sorular.filter(x =>
                kucuk(x.soru + " " + x.cevap).includes(kucuk(aranan.trim())));
            liste.innerHTML = bulunan.map(x => `
                <details>
                    <summary>${x.soru}</summary>
                    <p>${x.cevap}</p>
                    <p><small>Kaynak: ${x.kaynak}</small></p>
                </details>`).join("") || "<p>Bu konuda henüz cevap yok.</p>";
        };
        document.getElementById("ara").oninput = e => goster(e.target.value);
        goster("");
    }

    if (mod === "oyun") {
        oyunuBaslat(alan, sure);
    }

    alan.scrollIntoView({behavior:"smooth"});
}

document.getElementById("sure").addEventListener("change", () => {
    if (acikMod) ac(acikMod);
});

function okunusuGizle() {
    document.querySelectorAll(".okunus").forEach(el => {
        el.hidden = !el.hidden;
    });
}

function kapat() {
    durdurHepsi();
    acikMod = null;
    document.getElementById("icerik").hidden = true;
}
let kontrolDinleme = null;

function okumayiKontrolEt() {
    const sonuc = document.getElementById("kontrolSonuc");

    const Tanima = window.SpeechRecognition ||
                   window.webkitSpeechRecognition;

    if (!Tanima) {
        sonuc.textContent = "Tarayıcın ses tanımayı desteklemiyor.";
        return;
    }

    if (kontrolDinleme) kontrolDinleme.abort();

    const secim = document.getElementById("sure").value;
    const sure = sureler[secim];

    const temizleMetin = metin => metin
        .replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, "")
        .replace(/[.,!?،؟]/g, "")
        .replace(/ة/g, "ه")
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي")
        .trim();

    const beklenen = temizleMetin(
        sure.ayetler.map(a => a[0]).join(" ")
    ).split(/\s+/);

    const dinleme = new Tanima();
    kontrolDinleme = dinleme;

    dinleme.lang = "ar-SA";
    dinleme.continuous = true;
    dinleme.interimResults = false;

    let okunan = "";

    dinleme.onstart = () => {
        sonuc.textContent = "Dinliyorum, sureyi oku.";
    };

    dinleme.onresult = e => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
            if (e.results[i].isFinal) {
                okunan += " " + e.results[i][0].transcript;
            }
        }
        sonuc.textContent = "Algılanan: " + okunan;
    };

    dinleme.onerror = e => {
        sonuc.textContent = "Dinleme hatası: " + e.error;
    };

    dinleme.onend = () => {
    if (kontrolDinleme === dinleme) {
        kontrolDinleme = null;
    }

    if (!okunan.trim()) {
        sonuc.textContent = "Ses algılanmadı. Tekrar dene.";
        return;
    }

    const kelimeler = temizleMetin(okunan).split(/\s+/);
    const bulunan = eslesenKelimeler(beklenen, kelimeler);
    const eksikAyetler = [];
    let sira = 0;

    sure.ayetler.forEach((ayet, i) => {
        const adet = temizleMetin(ayet[0]).split(/\s+/).length;
        const tamam = bulunan.slice(sira, sira + adet).every(Boolean);
        sira += adet;

        if (!tamam) {
            eksikAyetler.push(`${i + 1}. ayet: ${ayet[1]}`);
        }
    });

    sonuc.style.whiteSpace = "pre-line";

    sonuc.textContent = eksikAyetler.length
        ? "Farklı algılanan ayetlerin Türkçe okunuşları:\n\n"
          + eksikAyetler.join("\n\n")
        : "Tüm beklenen kelimeler sırayla algılandı.";
};

    try {
        dinleme.start();
    } catch (e) {
        sonuc.textContent = "Mikrofon başlatılamadı.";
    }
}

// Beklenen kelimelerden hangileri sırayla duyuldu? Fazladan ya da
// atlanan bir kelime, sonraki ayetleri yanlış saydırmaz.
function eslesenKelimeler(beklenen, okunan) {
    const t = Array.from({length: beklenen.length + 1},
        () => new Array(okunan.length + 1).fill(0));

    for (let i = beklenen.length - 1; i >= 0; i--) {
        for (let j = okunan.length - 1; j >= 0; j--) {
            t[i][j] = beklenen[i] === okunan[j]
                ? t[i + 1][j + 1] + 1
                : Math.max(t[i + 1][j], t[i][j + 1]);
        }
    }

    const sonuc = new Array(beklenen.length).fill(false);
    let i = 0, j = 0;
    while (i < beklenen.length && j < okunan.length) {
        if (beklenen[i] === okunan[j]) {
            sonuc[i] = true;
            i++;
            j++;
        } else if (t[i + 1][j] >= t[i][j + 1]) {
            i++;
        } else {
            j++;
        }
    }
    return sonuc;
}


// Hafız sesi: dosya adı 3 haneli sure + 3 haneli ayet numarasıdır.
const sureNo = { fatiha: 1, ihlas: 112, felak: 113, nas: 114 };
const hafiz = new Audio();

function hafizDurdur() {
    hafiz.onended = null;
    hafiz.pause();
    const d = document.getElementById("sesDurum");
    if (d) d.textContent = "";
}

function hafizDinle(ayetNo) {
    hafizDurdur();

    const secim = document.getElementById("sure").value;
    const uc = n => String(n).padStart(3, "0");
    const toplam = Number(document.getElementById("tekrar").value);
    const durum = document.getElementById("sesDurum");
    let kacinci = 1;

    const cal = () => {
        durum.textContent = `${ayetNo}. ayet: ${kacinci}/${toplam}`;
        hafiz.play().catch(e => {
            if (e.name !== "AbortError") {
                durum.textContent = "Ses açılamadı. İnternetini kontrol et.";
            }
        });
    };

    hafiz.src = "https://everyayah.com/data/Alafasy_128kbps/"
        + uc(sureNo[secim]) + uc(ayetNo) + ".mp3";

    hafiz.onended = () => {
        if (kacinci < toplam) {
            kacinci++;
            hafiz.currentTime = 0;
            cal();
        } else {
            durum.textContent = "";
        }
    };

    cal();
}


// Yeni soru eklemek için aynı biçimde bir satır ekle. Kaynağını mutlaka yaz.
const link = (adres, ad) =>
    `<a href="${adres}" target="_blank" rel="noopener" style="color:#e8bf70">${ad}</a>`;
const soruKitabi = link("https://egitimhizmetleri.diyanet.gov.tr/Documents/Dini%20Bilgiler%20Soru%20Kitab%C4%B1%201.pdf", "Diyanet, Dini Bilgiler Soru Kitabı 1");

const sorular = [
    { soru: "İslam'ın şartları nelerdir?",
      cevap: "Beştir: kelime-i şehadet getirmek, namaz kılmak, oruç tutmak, zekât vermek, hacca gitmek.",
      kaynak: soruKitabi },
    { soru: "İmanın şartları nelerdir?",
      cevap: "Altıdır: Allah'a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe ve kadere (hayır ve şerrin Allah'tan geldiğine) inanmak.",
      kaynak: soruKitabi },
    { soru: "Abdestin farzları nelerdir?",
      cevap: "Yüzü yıkamak, kolları dirseklerle birlikte yıkamak, başı meshetmek, ayakları topuklarla birlikte yıkamak. Mezheplere göre ayrıntılar ve ek şartlar değişebilir.",
      kaynak: link("https://islamansiklopedisi.org.tr/abdest", "TDV İslâm Ansiklopedisi, Abdest") }
];

// Namaz vakti ve Ramazan geri sayımı
// Diyanet 2027 takvimi: 1 Ramazan 8 Şubat, bayram 9 Mart.
const ramazanBas = new Date("2027-02-08T00:00:00+03:00");
const bayramBas = new Date("2027-03-09T00:00:00+03:00");
const vakitAdlari = { Fajr: "İmsak (sabah)", Dhuhr: "Öğle", Asr: "İkindi",
                      Maghrib: "Akşam", Isha: "Yatsı" };
const sehirSecimi = document.getElementById("sehir");
let vakitler = [];
let istekNo = 0;
let sonDeneme = 0;

function kalan(ms) {
    const sn = Math.floor(ms / 1000);
    return `${Math.floor(sn / 3600)} saat ${Math.floor(sn / 60) % 60} dakika ${sn % 60} saniye`;
}

async function vakitleriAl() {
    const no = ++istekNo;
    sonDeneme = Date.now();
    try {
        // bugün ve yarın (yatsıdan sonra yarının imsakı gerekir)
        const gunler = await Promise.all([0, 1].map(async ek => {
            const t = new Date(Date.now() + ek * 86400000);
            const tarih = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Europe/Istanbul",
                day: "2-digit", month: "2-digit", year: "numeric"
            }).format(t).replace(/\//g, "-");
            const cevap = await fetch(
                `https://api.aladhan.com/v1/timingsByCity/${tarih}?city=`
                + encodeURIComponent(sehirSecimi.value)
                + "&country=Turkey&method=13&iso8601=true");
            if (!cevap.ok) throw new Error(cevap.status);
            return (await cevap.json()).data.timings;
        }));
        if (no !== istekNo) return;
        vakitler = gunler.flatMap(g => Object.keys(vakitAdlari)
            .map(k => ({ ad: vakitAdlari[k], zaman: new Date(g[k]) })));
    } catch (e) {
        if (no !== istekNo) return;
        document.getElementById("ezanSayac").textContent =
            "Namaz vakitleri alınamadı. İnternetini kontrol et.";
    }
}

function sayaclariGuncelle() {
    const simdi = Date.now();
    const siradaki = vakitler.find(v => v.zaman > simdi);
    if (siradaki) {
        document.getElementById("ezanSayac").textContent =
            `${siradaki.ad} vaktine ${kalan(siradaki.zaman - simdi)} kaldı.`;
    }
    // yarının listesi azalınca yenile (en sık dakikada bir dene)
    if (vakitler.filter(v => v.zaman > simdi).length <= 5
            && simdi - sonDeneme > 60000) {
        vakitleriAl();
    }

    const r = document.getElementById("ramazanSayac");
    if (simdi < ramazanBas) {
        const fark = ramazanBas - simdi;
        const gun = Math.floor(fark / 86400000);
        r.textContent = `Ramazan'ın ilk gününe ${gun ? gun + " gün " : ""}${kalan(fark % 86400000)} kaldı.`;
    } else if (simdi < bayramBas) {
        r.textContent = "Ramazan ayındayız. Hayırlı Ramazanlar!";
    } else {
        r.textContent = "";
    }
}

sehirSecimi.addEventListener("change", () => {
    vakitler = [];
    document.getElementById("ezanSayac").textContent = "Namaz vakitleri yükleniyor...";
    vakitleriAl();
});
vakitleriAl();
sayaclariGuncelle();
setInterval(sayaclariGuncelle, 1000);

// Geri bildirim: Netlify Forms'a gönderilir
document.getElementById("geribildirim").addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.target;
    const durum = document.getElementById("gbDurum");
    durum.textContent = "Gönderiliyor...";
    try {
        const cevap = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!cevap.ok) throw new Error(cevap.status);
        form.reset();
        durum.textContent = "Teşekkürler, mesajın gönderildi.";
    } catch (hata) {
        durum.textContent = "Gönderilemedi. Sonra tekrar dene.";
    }
});

// Arka plan ilahisi: ilahi.mp3 dosyası index.html ile aynı klasörde olmalı
const ilahi = new Audio("ilahi.mp3");
ilahi.loop = true;
ilahi.volume = 0.25;
const ilahiButon = document.getElementById("ilahiButon");

function ilahiDurdur() {
    ilahi.pause();
    ilahiButon.textContent = "🎵 İlahiyi aç";
}

ilahiButon.onclick = () => {
    if (!ilahi.paused) {
        ilahiDurdur();
        return;
    }
    hafizDurdur();
    ilahiButon.textContent = "⏸ İlahiyi kapat";
    ilahi.play().catch(e => {
        if (e.name === "AbortError") return;
        ilahiDurdur();
        document.getElementById("ilahiDurum").textContent = "İlahi açılamadı.";
    });
};

// Hafız sesi, kayıt veya okuma kontrolü başlayınca ilahi sussun
hafiz.addEventListener("play", ilahiDurdur);
document.getElementById("icerik").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b && /Kaydı Başlat|Kontrol Et/.test(b.textContent)) ilahiDurdur();
});
document.getElementById("icerik").addEventListener("play", ilahiDurdur, true);

// Tanıtım videosu oynarken ilahi ve hafız sesi sussun
document.querySelector("#tanitim video").addEventListener("play", () => {
    ilahiDurdur();
    hafizDurdur();
});


const ekSorular = `İslam dininin kutsal kitabı hangisidir?|Kur'an-ı Kerim.
Kur'an-ı Kerim kaç sureden oluşur?|114 sure.
Kur'an'ın ilk suresi hangisidir?|Fatiha Suresi.
Kur'an'ın son suresi hangisidir?|Nas Suresi.
En uzun sure hangisidir?|Bakara Suresi.
En kısa sure hangisidir?|Kevser Suresi.
İlk inen ayetler hangi suredendir?|Alak Suresi'nin ilk beş ayeti.
Besmeleyle başlamayan sure hangisidir?|Tevbe Suresi.
Kur'an kaç yılda indirildi?|Yaklaşık 23 yılda.
Kur'an hangi ayda inmeye başladı?|Ramazan ayında, Kadir Gecesi'nde.
Kur'an'ı tamamen ezberleyene ne denir?|Hafız.
Vahiy meleği kimdir?|Cebrail (a.s.).
Dört büyük melek hangileridir?|Cebrail, Mikail, İsrafil ve Azrail.
Dört büyük kitap hangileridir?|Tevrat, Zebur, İncil ve Kur'an.
Tevrat hangi peygambere indirildi?|Hz. Musa'ya.
Zebur hangi peygambere indirildi?|Hz. Davud'a.
İncil hangi peygambere indirildi?|Hz. İsa'ya.
İlk peygamber kimdir?|Hz. Âdem.
Son peygamber kimdir?|Hz. Muhammed (s.a.v.).
Peygamberimiz nerede doğdu?|Mekke'de.
Peygamberimizin annesi ve babası kimdir?|Annesi Hz. Âmine, babası Abdullah.
Hicret nedir?|Peygamberimizin ve Müslümanların Mekke'den Medine'ye göç etmesi (622).
Günde kaç vakit farz namaz vardır?|Beş: sabah, öğle, ikindi, akşam, yatsı.
Farz namazların rekât sayıları nelerdir?|Sabah 2, öğle 4, ikindi 4, akşam 3, yatsı 4.
Kıble neresidir?|Mekke'deki Kâbe.
Ezan okuyan kişiye ne denir?|Müezzin.
Cuma namazı hangi vakitte kılınır?|Cuma günü öğle vaktinde.
Ramazan orucu nedir?|İmsaktan akşam ezanına kadar ibadet niyetiyle yeme, içme ve orucu bozan şeylerden uzak durmaktır.
Sahur nedir?|Oruç için imsaktan önce yenen yemektir.
Teravih namazı ne zaman kılınır?|Ramazan gecelerinde, yatsı namazından sonra.
Zekât nedir?|Belirli mal varlığına sahip Müslümanın ihtiyaç sahiplerine vermesi farz olan paydır.
Hac nerede yapılır?|Mekke ve çevresindeki kutsal yerlerde.
İki dinî bayram hangileridir?|Ramazan Bayramı ve Kurban Bayramı.
Guslün farzları nelerdir? (Hanefi)|Ağza su vermek, burna su vermek ve bütün bedeni yıkamak.
Teyemmüm nedir?|Su bulunamadığında veya kullanılamadığında temiz toprak cinsi bir şeyle yapılan temizliktir.`;
ekSorular.split("\n").forEach(satir => {
    const [soru, cevap] = satir.split("|");
    sorular.push({ soru, cevap, kaynak: "Temel dinî bilgiler (öğretmenine kontrol ettir)" });
});

// Yeni 6 surenin metni elle yazılmaz, AlQuran Cloud'dan alınır.
const yeniSureler = [
    ["asr", 103, "Asr Suresi"], ["fil", 105, "Fil Suresi"],
    ["kureys", 106, "Kureyş Suresi"], ["kevser", 108, "Kevser Suresi"],
    ["kafirun", 109, "Kâfirûn Suresi"], ["nasr", 110, "Nasr Suresi"]
];
const duzMetin = m => m.replace(/<[^>]*>/g, "").replace(/\uFEFF/g, "").trim();

async function sureYukle([anahtar, no, ad]) {
    const cevap = await fetch(`https://api.alquran.cloud/v1/surah/${no}/editions/quran-simple,tr.transliteration,tr.diyanet`);
    if (!cevap.ok) throw new Error(cevap.status);
    const [arapca, okunus, meal] = (await cevap.json()).data;
    const ayetler = arapca.ayahs.map((a, i) => {
        let metin = duzMetin(a.text);
        // ilk ayetin başına eklenen besmeleyi ayır (4 kelime)
        if (i === 0 && metin.startsWith("\u0628\u0650\u0633")) {
            metin = metin.split(/\s+/).slice(4).join(" ");
        }
        return [metin, duzMetin(okunus.ayahs[i].text), duzMetin(meal.ayahs[i].text)];
    });
    sureler[anahtar] = { ad, ayetler };
    sureNo[anahtar] = no;
    document.getElementById("sure").add(new Option(ad, anahtar));
}

(async () => {
    for (const sure of yeniSureler) {
        try {
            await sureYukle(sure);
        } catch (e) {
            document.getElementById("sureDurum").textContent =
                "Bazı sureler yüklenemedi. İnternetini kontrol edip sayfayı yenile.";
        }
    }
})();

// Kelime oyunu: eksik kelimeyi bul
const karistir = d => d.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

// Kelime oyunu için kelime kelime Türkçe okunuş (her satır bir ayet)
const kelimeOkunus = {
    fatiha: ["Bismi llâhi r-rahmâni r-rahîm", "El-hamdü lillâhi rabbi l-âlemîn", "Er-rahmâni r-rahîm", "Mâliki yevmi d-dîn", "İyyâke na'büdü ve-iyyâke nesteîn", "İhdinâ s-sırâta l-müstakîm", "Sırâta llezîne en'amte aleyhim ğayri l-mağdûbi aleyhim ve-lâ d-dâllîn"],
    ihlas: ["Kul hüve llâhü ehad", "Allâhü s-samed", "Lem yelid ve-lem yûled", "Ve-lem yekün lehû küfüven ehad"],
    felak: ["Kul eûzü bi-rabbi l-felak", "Min şerri mâ halak", "Ve-min şerri ğâsikın izâ vekab", "Ve-min şerri n-neffâsâti fi l-ukad", "Ve-min şerri hâsidin izâ hased"],
    nas: ["Kul eûzü bi-rabbi n-nâs", "Meliki n-nâs", "İlâhi n-nâs", "Min şerri l-vesvâsi l-hannâs", "Ellezî yüvesvisü fî sudûri n-nâs", "Mine l-cinneti ve-n-nâs"],
    asr: ["Ve-l-asr", "İnne l-insâne le-fî husr", "İlle llezîne âmenû ve-amilü s-sâlihâti ve-tevâsav bi-l-hakkı ve-tevâsav bi-s-sabr"],
    fil: ["E-lem tera keyfe feale rabbüke bi-ashâbi l-fîl", "E-lem yec'al keydehüm fî tadlîl", "Ve-ersele aleyhim tayran ebâbîl", "Termîhim bi-hicâratin min siccîl", "Fe-cealehüm ke-asfin me'kûl"],
    kureys: ["Li-îlâfi kurayş", "Îlâfihim rihlete ş-şitâi ve-s-sayf", "Fe-l-ya'büdû rabbe hâze l-beyt", "Ellezî at'amehüm min cûın ve-âmenehüm min havf"],
    kevser: ["İnnâ a'taynâke l-kevser", "Fe-salli li-rabbike ve-nhar", "İnne şânieke hüve l-ebter"],
    kafirun: ["Kul yâ eyyühe l-kâfirûn", "Lâ a'büdü mâ ta'büdûn", "Ve-lâ entüm âbidûne mâ a'büd", "Ve-lâ ene âbidün mâ abedtüm", "Ve-lâ entüm âbidûne mâ a'büd", "Leküm dînüküm ve-liye dîn"],
    nasr: ["İzâ câe nasru llâhi ve-l-feth", "Ve-raeyte n-nâse yedhulûne fî dîni llâhi efvâcâ", "Fe-sebbih bi-hamdi rabbike ve-stağfirhü innehû kâne tevvâbâ"]
};

function oyunuBaslat(alan, sure) {
    // Kelime sayısı tutmazsa okunuş gösterilmez (yanlış eşleşme olmasın)
    const anahtar = Object.keys(sureler).find(k => sureler[k] === sure);
    const okunuslar = new Map();
    sure.ayetler.forEach((ayet, i) => {
        const ar = ayet[0].split(/\s+/);
        const tr = ((kelimeOkunus[anahtar] || [])[i] || "").split(" ");
        if (ar.length === tr.length) ar.forEach((k, j) => okunuslar.set(k, tr[j]));
    });
    let puan = 0, tur = 0;
    const tumKelimeler = [...new Set(sure.ayetler.flatMap(a => a[0].split(/\s+/)))];

    const soruSor = () => {
        if (tur === 5) {
            alan.innerHTML = `<h2>Bitti! ${puan}/5</h2>
                <button id="yeniden">Tekrar oyna</button>
                <button onclick="kapat()">Kapat</button>`;
            document.getElementById("yeniden").onclick = () => oyunuBaslat(alan, sure);
            return;
        }
        tur++;
        const ayet = karistir(sure.ayetler)[0];
        const kelimeler = ayet[0].split(/\s+/);
        const yer = Math.floor(Math.random() * kelimeler.length);
        const dogru = kelimeler[yer];
        const secenekler = karistir([dogru,
            ...karistir(tumKelimeler.filter(k => k !== dogru)).slice(0, 2)]);
        kelimeler[yer] = "____";

        alan.innerHTML = `<h2>${sure.ad}: eksik kelime</h2>
            <p>Soru ${tur}/5 · Puan ${puan}</p>
            <p dir="rtl" style="font-size:32px">${kelimeler.join(" ")}</p>
            <p style="font-size:20px">${ayet[0].split(/\s+/).every(k => okunuslar.has(k))
                ? ayet[0].split(/\s+/).map((k, j) => j === yer ? "____" : okunuslar.get(k)).join(" ")
                : ""}</p>
            <div id="secenekler" dir="rtl"></div>
            <p id="oyunSonuc" role="status"></p>`;

        const kutu = document.getElementById("secenekler");
        secenekler.forEach(k => {
            const b = document.createElement("button");
            b.textContent = k;
            if (okunuslar.has(k)) {
                const alt = document.createElement("span");
                alt.textContent = okunuslar.get(k);
                alt.dir = "ltr";
                alt.style.cssText = "display:block; font-size:18px";
                b.appendChild(alt);
            }
            b.style.fontSize = "28px";
            b.onclick = () => {
                kutu.querySelectorAll("button").forEach(x => x.disabled = true);
                if (k === dogru) puan++;
                document.getElementById("oyunSonuc").textContent =
                    k === dogru ? "Doğru! ✓" : "Doğrusu: " + dogru
                        + (okunuslar.has(dogru) ? " (" + okunuslar.get(dogru) + ")" : "");
                const ileri = document.createElement("button");
                ileri.textContent = "Devam";
                ileri.onclick = soruSor;
                alan.appendChild(ileri);
            };
            kutu.appendChild(b);
        });
    };
    soruSor();
}
