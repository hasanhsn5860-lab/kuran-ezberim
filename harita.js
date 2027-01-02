// Ezber haritası, kademeli gizleme, günlük seri, yazı boyutu
(() => {
    const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch (e) { return v; } };
    const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const gunNo = () => { const t = new Date(); return Math.floor((t - t.getTimezoneOffset() * 60000) / 86400000); };
    const seri = () => { const s = oku("seri", { gun: 0, sayi: 0 }); return gunNo() - s.gun <= 1 ? s.sayi : 0; };
    const calisti = () => {
        const s = oku("seri", { gun: 0, sayi: 0 });
        if (s.gun !== gunNo()) yaz("seri", { gun: gunNo(), sayi: seri() + 1 });
    };
    const boyutUygula = b => document.documentElement.style.setProperty("--ar", b + "px");
    boyutUygula(oku("boyut", 32));

    function harita() {
        const durum = oku("durum", {}), anahtarlar = Object.keys(sureler);
        const tamam = anahtarlar.filter(k => durum[k] === 2).length;
        const yuzde = Math.round(tamam / anahtarlar.length * 100);
        bolum(`<h2>Ezber Haritası</h2><p>🔥 Günlük seri: ${seri()} gün</p>
            <p>${tamam} / ${anahtarlar.length} sure ezberlendi (%${yuzde})</p><progress max="100" value="${yuzde}"></progress>
            <div>${anahtarlar.map(k => `<button class="sure d${durum[k] || 0}" data-k="${k}">${["⬜", "🟨", "✅"][durum[k] || 0]} ${sureler[k].ad}</button>`).join("")}</div>`);
        icerik.querySelectorAll(".sure").forEach(b => b.onclick = () => calis(b.dataset.k));
    }

    function calis(k) {
        const sure = sureler[k];
        let seviye = 0;
        bolum(`<h2>${sure.ad}</h2>
            <button id="hg">← Harita</button> <button id="kucult">A−</button> <button id="buyut">A+</button><br>
            <button id="gizle">🙈 Biraz daha gizle</button> <button id="goster">👀 Hepsini göster</button>
            <p><small>Gizli kelimeye dokunursan açılır.</small></p>
            ${sure.ayetler.map(a => `<p class="ha" dir="rtl" lang="ar">${a[0].split(/\s+/).map(w => `<span>${w}</span>`).join(" ")}</p>`).join("")}
            <button data-d="1" class="isaret">🟨 Öğreniyorum</button> <button data-d="2" class="isaret">✅ Ezberledim</button> <p id="not"></p>`);
        const kelimeler = [...icerik.querySelectorAll(".ha span")];
        // Her kelimeye sabit bir sıra: 4 adımda hepsi gizlenir
        const sira = karistir(kelimeler);
        kelimeler.forEach(s => s.onclick = () => s.classList.remove("gizli"));
        document.getElementById("gizle").onclick = () => {
            seviye = Math.min(4, seviye + 1);
            sira.slice(0, Math.ceil(sira.length * seviye / 4)).forEach(s => s.classList.add("gizli"));
            calisti();
        };
        document.getElementById("goster").onclick = () => { seviye = 0; kelimeler.forEach(s => s.classList.remove("gizli")); };
        document.getElementById("hg").onclick = harita;
        for (const [id, fark] of [["kucult", -4], ["buyut", 4]]) {
            document.getElementById(id).onclick = () => {
                const b = Math.max(24, Math.min(56, oku("boyut", 32) + fark));
                yaz("boyut", b); boyutUygula(b);
            };
        }
        icerik.querySelectorAll(".isaret").forEach(b => b.onclick = () => {
            const durum = oku("durum", {});
            durum[k] = Number(b.dataset.d); yaz("durum", durum); calisti();
            document.getElementById("not").textContent = "Kaydedildi ✓";
        });
    }

    const b = document.createElement("button");
    b.textContent = "🗺️ Ezber Haritası"; b.onclick = harita;
    document.querySelector(".kartlar").prepend(b);
})();
