/* ===== Destanlar Diyarı – Atölye =====
   Çizim tahtası ve mini hikaye. Eserler yalnızca bu cihazda (localStorage) saklanır. */
(function () {
  'use strict';

  const ANAHTAR = 'dd_eserler';
  const SINIR = 12;                       // localStorage dolmasın
  const KAGIT = '#fffdf6';
  const $ = (id) => document.getElementById(id);
  const durum = (yazi) => { $('durum').textContent = yazi; };

  /* ---------- Sekmeler ---------- */
  function sekme(hikayeMi) {
    $('cizimBolum').classList.toggle('gizli', hikayeMi);
    $('hikayeBolum').classList.toggle('gizli', !hikayeMi);
    $('sekmeCizim').setAttribute('aria-pressed', String(!hikayeMi));
    $('sekmeHikaye').setAttribute('aria-pressed', String(hikayeMi));
    durum('');
  }
  $('sekmeCizim').addEventListener('click', () => sekme(false));
  $('sekmeHikaye').addEventListener('click', () => sekme(true));

  /* ---------- Araçlar ---------- */
  const tuval = $('tuval');
  const ctx = tuval.getContext('2d');
  let renk = '#1f2937', kalinlik = 10, damga = null;
  let gecmis = [];                        // geri alma için önceki kareler
  let ciziliyor = null;                   // { id, x, y }
  let cizimKimlik = null, hikayeKimlik = null;  // düzenlenen eser
  let kirli = false;                      // kaydedilmemiş çizim var mı

  function secimGrubu(kutu, ogeler, sinif, hazirla, sec) {
    ogeler.forEach((o, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = sinif;
      b.setAttribute('aria-pressed', 'false');
      hazirla(b, o, i);
      b.addEventListener('click', () => sec(o, b));
      $(kutu).appendChild(b);
    });
  }
  function isaretle(b) {
    ['renkler', 'kalinliklar', 'damgalar'].forEach((k) => {
      if ($(k).contains(b)) $(k).querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  }
  const damgaBirak = () => { damga = null; $('damgalar').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false')); };

  const RENKLER = [['#1f2937', 'Siyah'], ['#e11d48', 'Kırmızı'], ['#f97316', 'Turuncu'], ['#facc15', 'Sarı'], ['#16a34a', 'Yeşil'],
    ['#0ea5e9', 'Mavi'], ['#7c3aed', 'Mor'], ['#8b5a2b', 'Kahverengi'], ['#94a3b8', 'Gri'], [KAGIT, 'Silgi']];
  secimGrubu('renkler', RENKLER, 'renk', (b, o) => { b.style.background = o[0]; b.title = o[1]; b.setAttribute('aria-label', o[1]); if (o[1] === 'Silgi') b.textContent = '🧽'; },
    (o, b) => { renk = o[0]; damgaBirak(); isaretle(b); });
  secimGrubu('kalinliklar', [['İnce', 4], ['Orta', 10], ['Kalın', 24]], 'dugme', (b, o) => { b.textContent = o[0]; },
    (o, b) => { kalinlik = o[1]; isaretle(b); });
  secimGrubu('damgalar', ['🐺', '🦅', '🏹', '⛰️', '🔥', '🌳', '🐎', '⛺', '⭐', '🌙'], 'dugme', (b, o) => { b.textContent = o; b.setAttribute('aria-label', 'Damga ' + o); },
    (o, b) => { damga = o; isaretle(b); });
  $('renkler').querySelector('button').click();
  $('kalinliklar').querySelectorAll('button')[1].click();

  /* ---------- Çizim ---------- */
  function kagit() { ctx.fillStyle = KAGIT; ctx.fillRect(0, 0, tuval.width, tuval.height); }
  function sakla() { gecmis.push(ctx.getImageData(0, 0, tuval.width, tuval.height)); if (gecmis.length > 20) gecmis.shift(); kirli = true; }
  function nokta(ev) {
    const r = tuval.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * tuval.width / r.width, y: (ev.clientY - r.top) * tuval.height / r.height };
  }
  function ciz(a, b) {
    ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x + 0.01, b.y); ctx.stroke();
  }
  tuval.addEventListener('pointerdown', (ev) => {
    if (ciziliyor || ev.button > 0) return;
    ev.preventDefault();
    const p = nokta(ev);
    sakla();
    if (damga) {
      ctx.font = (kalinlik * 4 + 40) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000';
      ctx.fillText(damga, p.x, p.y);
      return;
    }
    tuval.setPointerCapture(ev.pointerId);
    ciziliyor = { id: ev.pointerId, x: p.x, y: p.y };
    ciz(p, p);
  });
  tuval.addEventListener('pointermove', (ev) => {
    if (!ciziliyor || ev.pointerId !== ciziliyor.id) return;
    const p = nokta(ev);
    ciz(ciziliyor, p);
    ciziliyor.x = p.x; ciziliyor.y = p.y;
  });
  const bitir = (ev) => { if (ciziliyor && ev.pointerId === ciziliyor.id) ciziliyor = null; };
  tuval.addEventListener('pointerup', bitir);
  tuval.addEventListener('pointercancel', bitir);

  $('geriAl').addEventListener('click', () => { const k = gecmis.pop(); if (k) ctx.putImageData(k, 0, 0); });
  $('temizle').addEventListener('click', () => { sakla(); kagit(); cizimKimlik = null; $('cizimAd').value = ''; durum('Yeni sayfa açıldı. Geri al ile eskisine dönebilirsin.'); });
  $('indir').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = tuval.toDataURL('image/png'); a.download = 'destan-resmim.png';
    a.click();
  });

  /* ---------- Hikaye ---------- */
  const metin = $('hikayeMetin');
  const say = () => { $('sayac').textContent = metin.value.length + ' / 800'; };
  metin.addEventListener('input', say);
  secimGrubu('fikirler', [
    'Bir sabah Gri Kurt çadırımın önünde beni bekliyordu.',
    'Demir dağın ardında hiç kimsenin görmediği bir vadi vardı.',
    'Altın yayı bulduğum gün her şey değişti.'
  ], 'dugme', (b, o, i) => { b.textContent = '💡 Fikir ' + (i + 1); b.removeAttribute('aria-pressed'); },
    (o) => { if (!metin.value.trim()) { metin.value = o + ' '; say(); metin.focus(); } else durum('Fikir almak için önce yazı kutusunu boşalt.'); });

  /* ---------- Eserlerim ---------- */
  function oku() {
    const l = DD.oku(ANAHTAR, []);
    return Array.isArray(l) ? l.filter((e) => e && (e.tur === 'hikaye' ? typeof e.metin === 'string' : String(e.resim).startsWith('data:image/'))) : [];
  }
  function yaz(l) { try { localStorage.setItem(ANAHTAR, JSON.stringify(l)); return true; } catch (e) { return false; } }

  // Yeni eseri ekler ya da düzenleneni günceller. Başarılıysa kimliğini döndürür.
  function kaydet(eser, kimlik) {
    const l = oku();
    const i = l.findIndex((e) => e.id === kimlik);
    if (i < 0 && l.length >= SINIR) { durum('Atölyede en fazla ' + SINIR + ' eser durabilir. Yeni eser için birini sil.'); return null; }
    eser.id = i < 0 ? Date.now().toString(36) + Math.random().toString(36).slice(2, 6) : kimlik;
    if (i < 0) l.unshift(eser); else l[i] = eser;
    if (!yaz(l)) { durum('Kaydedilemedi: tarayıcının hafızası dolu ya da kapalı.'); return null; }
    let odul = '';
    const bayrak = 'dd_atolye_' + eser.tur;
    if (!DD.oku(bayrak, false)) { DD.yaz(bayrak, true); DD.xpEkle(10); odul = ' +10 XP!'; }
    durum('Kaydedildi.' + odul);
    listele();
    return eser.id;
  }

  $('cizimKaydet').addEventListener('click', () => {
    const id = kaydet({ tur: 'cizim', ad: $('cizimAd').value.trim() || 'Adsız resim', resim: tuval.toDataURL('image/jpeg', 0.8) }, cizimKimlik);
    if (id) { cizimKimlik = id; kirli = false; }
  });
  $('hikayeKaydet').addEventListener('click', () => {
    if (!metin.value.trim()) { durum('Önce hikayeni yaz.'); return; }
    const id = kaydet({ tur: 'hikaye', ad: $('hikayeAd').value.trim() || 'Adsız hikaye', metin: metin.value }, hikayeKimlik);
    if (id) hikayeKimlik = id;
  });

  function ac(e) {
    if (e.tur === 'hikaye') {
      sekme(true);
      $('hikayeAd').value = e.ad; metin.value = e.metin; hikayeKimlik = e.id; say();
    } else {
      if (kirli && !confirm('Tahtadaki kaydedilmemiş çizim silinsin mi?')) return;
      sekme(false);
      const img = new Image();
      img.onload = () => { kagit(); ctx.drawImage(img, 0, 0, tuval.width, tuval.height); gecmis = []; kirli = false; };
      img.src = e.resim;
      $('cizimAd').value = e.ad; cizimKimlik = e.id;
    }
    window.scrollTo({ top: 0, behavior: DD.reduced ? 'auto' : 'smooth' });
  }

  function sil(e) {
    if (!confirm('"' + e.ad + '" silinsin mi?')) return;
    yaz(oku().filter((x) => x.id !== e.id));
    if (cizimKimlik === e.id) cizimKimlik = null;
    if (hikayeKimlik === e.id) hikayeKimlik = null;
    listele();
  }

  function oge(etiket, ozellik) { return Object.assign(document.createElement(etiket), ozellik); }
  function listele() {
    const l = oku();
    $('bos').classList.toggle('gizli', l.length > 0);
    $('eserler').replaceChildren(...l.map((e) => {
      const kart = oge('article', { className: 'eser' });
      if (e.tur !== 'hikaye') kart.appendChild(oge('img', { src: e.resim, alt: e.ad }));
      const ic = oge('div', { className: 'ic' });
      ic.appendChild(oge('b', { textContent: (e.tur === 'hikaye' ? '✍️ ' : '🖌️ ') + e.ad }));
      if (e.tur === 'hikaye') ic.appendChild(oge('p', { textContent: e.metin }));
      const satir = oge('div', { className: 'satir' });
      const acB = oge('button', { type: 'button', className: 'dugme', textContent: '✏️ Aç' });
      const silB = oge('button', { type: 'button', className: 'dugme', textContent: '🗑️ Sil' });
      acB.addEventListener('click', () => ac(e));
      silB.addEventListener('click', () => sil(e));
      satir.append(acB, silB);
      ic.appendChild(satir);
      kart.appendChild(ic);
      return kart;
    }));
  }

  kagit();
  listele();
  DD.xpGoster();
})();
