/* ===== Destanlar Diyarı – Türk Boyları Haritası =====
   Şematik harita: kıyılar ve yollar yaklaşıktır. Kollar bugünkü dil ailelerine göre gruplanmıştır. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (id) => document.getElementById(id);
  // boylam/enlem -> harita noktası
  const X = (b) => (b - 18) * 8.2, Y = (e) => (72 - e) * 13;
  const ALTAY = [88, 49];

  const BOYLAR = [
    { id: 'oguz', ad: 'Oğuzlar', ikon: '🏹', renk: '#ff6b35',
      yol: [ALTAY, [68, 45], [56, 36], [45, 39], [33, 39], [24, 42]],
      nereye: 'Batıya yürüdüler: İran ve Kafkasya üzerinden Anadolu\'ya, oradan Balkanlar\'a ulaştılar.',
      bugun: 'Türkiye Türkleri, Azerbaycanlılar, Türkmenler ve Moldova\'daki Gagavuzlar.',
      kelime: 'su (Türkmencede: suw)',
      bilgi: 'Selçuklu ve Osmanlı devletlerini kuranlar Oğuz boylarındandır. Dede Korkut Hikâyeleri de Oğuzları anlatır.',
      soru: 'Dede Korkut Hikâyeleri hangi Türk boyunu anlatır?', sec: ['Oğuzlar', 'Yakutlar', 'Çuvaşlar'], dogru: 0 },
    { id: 'kipcak', ad: 'Kıpçaklar', ikon: '🐎', renk: '#38bdf8',
      yol: [ALTAY, [76, 52], [62, 50], [48, 48], [34, 49]],
      nereye: 'Uçsuz bucaksız bozkırlara yayıldılar: bugünkü Kazakistan\'dan Karadeniz\'in kuzeyine kadar.',
      bugun: 'Kazaklar, Kırgızlar, Tatarlar ve Başkurtlar.',
      kelime: 'su (Kazakça)',
      bilgi: 'Kımız, kısrak sütünden yapılan geleneksel bir bozkır içeceğidir. Kırgızların Manas Destanı dünyanın en uzun destanlarından biridir.',
      soru: 'Manas Destanı hangi halkın destanıdır?', sec: ['Gagavuzlar', 'Kırgızlar', 'Azerbaycanlılar'], dogru: 1 },
    { id: 'karluk', ad: 'Karluklar', ikon: '📜', renk: '#34d399',
      yol: [ALTAY, [84, 43], [76, 39], [65, 40]],
      nereye: 'Güneye, İpek Yolu şehirlerine yerleştiler: Doğu Türkistan ve Semerkant çevresi.',
      bugun: 'Özbekler ve Uygurlar.',
      kelime: 'suv (Özbekçe), su (Uygurca)',
      bilgi: 'Büyük şair Ali Şîr Nevâî, eserlerini bu koldan gelen Çağatay Türkçesiyle yazdı.',
      soru: 'İpek Yolu şehirlerinde yaşayan bu koldan hangi halk gelir?', sec: ['Özbekler', 'Tuvalar', 'Türkmenler'], dogru: 0 },
    { id: 'ogur', ad: 'Ogurlar (Bulgarlar)', ikon: '🛶', renk: '#a78bfa',
      yol: [ALTAY, [70, 56], [58, 57], [47, 55]],
      nereye: 'Erkenden batıya gittiler. Bir bölümü İdil (Volga) boyuna, bir bölümü Tuna kıyılarına yerleşti.',
      bugun: 'İdil boyunda yaşayan Çuvaşlar.',
      kelime: 'şıv (Çuvaşça)',
      bilgi: 'Çuvaşça, bu eski koldan bugün konuşulan tek dildir. Tuna Bulgarları zamanla Slavca konuşmaya başladı; Bulgaristan adını onlardan alır.',
      soru: 'Çuvaşlar hangi ırmağın çevresinde yaşar?', sec: ['Nil', 'İdil (Volga)', 'Amazon'], dogru: 1 },
    { id: 'sibirya', ad: 'Sibirya Türkleri', ikon: '❄️', renk: '#fbbf24',
      yol: [ALTAY, [96, 55], [112, 59], [129, 62]],
      nereye: 'Kuzeye ve doğuya, Sibirya\'nın ormanlarına ve Lena Irmağı boyuna yayıldılar.',
      bugun: 'Yakutlar (Sahalar), Tuvalar ve Hakaslar.',
      kelime: 'uu (Yakutça)',
      bilgi: 'Yakutistan\'da kışın sıcaklık -50 derecenin altına inebilir. Yakutların destan geleneğine "Olonho" denir.',
      soru: 'Olonho destanları hangi halkındır?', sec: ['Yakutlar', 'Özbekler', 'Tatarlar'], dogru: 0 },
  ];

  function el(ad, o, ust) {
    const e = document.createElementNS(NS, ad);
    Object.keys(o).forEach((k) => (k === 'yazi' ? (e.textContent = o[k]) : e.setAttribute(k, o[k])));
    if (ust) ust.appendChild(e);
    return e;
  }
  const oku = () => { const l = DD.oku('dd_harita', []); return Array.isArray(l) ? l : []; };

  /* ---------- Harita ---------- */
  const svg = $('harita');
  [[34, 43, 62, 26], [51, 42, 22, 58], [60, 45, 14, 18], [108, 54, 10, 30]].forEach((g) =>
    el('ellipse', { cx: X(g[0]), cy: Y(g[1]), rx: g[2], ry: g[3], class: 'su' }, svg));
  el('path', { d: 'M' + [[107, 54], [114, 60], [126, 61], [127, 68], [126, 71]].map((p) => X(p[0]) + ' ' + Y(p[1])).join(' L'), class: 'irmak' }, svg);
  [['Karadeniz', 34, 45.6], ['Hazar', 51, 47.2], ['Anadolu', 34, 36], ['İran', 54, 32], ['Sibirya', 100, 66], ['Çin', 104, 36]].forEach((y) =>
    el('text', { x: X(y[1]), y: Y(y[2]), class: 'yer', yazi: y[0] }, svg));

  const oklar = {};
  BOYLAR.forEach((b) => {
    const tanim = el('marker', { id: 'uc-' + b.id, viewBox: '0 0 10 10', refX: 6, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto' }, el('defs', {}, svg));
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: b.renk }, tanim);
    // noktaların ortalarından geçen yumuşak eğri
    const n = b.yol.map((p) => [X(p[0]), Y(p[1])]);
    let d = 'M' + n[0].join(' ');
    for (let i = 1; i < n.length - 1; i++) d += ' Q' + n[i].join(' ') + ' ' + [(n[i][0] + n[i + 1][0]) / 2, (n[i][1] + n[i + 1][1]) / 2].join(' ');
    d += ' L' + n[n.length - 1].join(' ');
    const g = el('g', { class: 'kol' }, svg);
    el('path', { d, class: 'ok', stroke: b.renk, 'marker-end': 'url(#uc-' + b.id + ')', pathLength: 1 }, g);
    el('path', { d, class: 'dokunma' }, g);          // parmakla kolay dokunulsun
    const s = n[n.length - 1];
    el('text', { x: s[0], y: s[1] - 18, class: 'boy', fill: b.renk, yazi: b.ikon + ' ' + b.ad.split(' ')[0],
      'text-anchor': s[0] < 120 ? 'start' : s[0] > 860 ? 'end' : 'middle' }, g);
    g.addEventListener('click', () => sec(b));
    oklar[b.id] = g;
  });
  el('circle', { cx: X(ALTAY[0]), cy: Y(ALTAY[1]), r: 13, class: 'yurt' }, svg);
  el('text', { x: X(ALTAY[0]), y: Y(ALTAY[1]) + 38, class: 'boy', fill: '#fff', yazi: 'Altay', 'text-anchor': 'middle' }, svg);

  /* ---------- Boy düğmeleri ve kart ---------- */
  const dugmeler = {};
  BOYLAR.forEach((b) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'boy-dugme'; d.style.setProperty('--renk', b.renk);
    d.addEventListener('click', () => sec(b));
    $('boylar').appendChild(d);
    dugmeler[b.id] = d;
  });

  function damgalar() {
    const l = oku();
    BOYLAR.forEach((b) => { dugmeler[b.id].textContent = b.ikon + ' ' + b.ad + (l.includes(b.id) ? ' ✅' : ''); });
    $('damga').textContent = BOYLAR.filter((b) => l.includes(b.id)).length + '/' + BOYLAR.length;
  }

  function sec(b) {
    BOYLAR.forEach((x) => {
      oklar[x.id].classList.toggle('sonuk', x.id !== b.id);
      oklar[x.id].classList.remove('parla');
      dugmeler[x.id].setAttribute('aria-pressed', String(x.id === b.id));
    });
    void oklar[b.id].getBoundingClientRect();
    oklar[b.id].classList.add('parla');

    const kart = $('kart');
    const oge = (ad, sinif, yazi) => { const e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi) e.textContent = yazi; return e; };
    kart.replaceChildren(oge('h2', '', b.ikon + ' ' + b.ad));
    [['📍 Nereye gittiler?', b.nereye], ['👨‍👩‍👧 Bugün kimler?', b.bugun], ['🗣️ "Su" nasıl denir?', b.kelime], ['🎪 Biliyor muydun?', b.bilgi]].forEach((s) => {
      const p = oge('p'); p.append(oge('b', '', s[0]), ' ' + s[1]); kart.appendChild(p);
    });
    const soru = oge('div', 'mini-soru');
    soru.appendChild(oge('b', '', '❓ ' + b.soru));
    const secenekler = oge('div', 'satir');
    const sonuc = oge('p'); sonuc.setAttribute('role', 'status');
    b.sec.forEach((m, i) => {
      const d = oge('button', 'sec-dugme', m); d.type = 'button';
      d.addEventListener('click', () => {
        if (i !== b.dogru) { sonuc.textContent = 'Olmadı, yukarıdaki bilgilere bir daha bak.'; return; }
        const l = oku();
        let yazi = 'Doğru!';
        if (!l.includes(b.id)) {
          l.push(b.id); DD.yaz('dd_harita', l); DD.xpEkle(10); yazi += ' Damga kazandın, +10 XP!';
          if (BOYLAR.every((x) => l.includes(x.id)) && DD.rozetVer('bozkir-gezgini')) { DD.xpEkle(30); yazi += ' 🧭 Bozkır Gezgini rozeti senin, +30 XP!'; }
        }
        sonuc.textContent = yazi;
        secenekler.querySelectorAll('button').forEach((x) => { x.disabled = true; });
        d.classList.add('dogru');
        damgalar();
      });
      secenekler.appendChild(d);
    });
    soru.append(secenekler, sonuc);
    kart.appendChild(soru);
    kart.classList.remove('gizli');
    kart.scrollIntoView({ block: 'nearest', behavior: DD.reduced ? 'auto' : 'smooth' });
  }

  damgalar();
  DD.xpGoster();
})();
