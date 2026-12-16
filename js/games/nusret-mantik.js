/* ===== Nusret'in Gecesi – kurallar (ekrandan bağımsız, test edilebilir) =====
   Sırayla oynanır: her hamlede gemi bir kare gider ya da bekler, sonra projektörler ilerler.
   En alt sıra kıyının gölgesidir, ışık oraya ulaşmaz. Bütün noktalara mayın bırakıp başladığın yere dön. */
(function (root) {
  'use strict';
  const SUTUN = 6, SATIR = 5, GOLGE = SATIR - 1, HAK = 3, EK_HAMLE = 14, MAYIN_SATIRI = 1;
  const BASLA = GOLGE * SUTUN;                 // sol alt köşe
  // isik: her projektörün hamle hamle aydınlattığı sütun (sırayla başa döner)
  const BOLUMLER = [
    { ad: 'İlk Sefer', isik: [[1, 2, 3, 4, 3, 2]], mayin: [2, 4],
      bilgi: 'Nusret küçük bir mayın gemisiydi. Görevi sessizlik ve dikkat istiyordu.' },
    { ad: 'İki Projektör', isik: [[0, 1, 2, 3, 2, 1], [5, 4, 3, 4]], mayin: [1, 3, 5],
      bilgi: 'Mayınlar Erenköy Koyu\'na, kıyıya paralel bir sıra hâlinde döküldü.' },
    { ad: '7–8 Mart Gecesi', isik: [[0, 1, 2, 1], [3, 4, 5, 4], [2, 3, 2, 1, 0, 1]], mayin: [0, 2, 3, 5],
      bilgi: 'Nusret\'in o gece döktüğü 26 mayın, 18 Mart Deniz Zaferi\'nde büyük rol oynadı.' },
  ];

  const aydinlik = (no, t) => BOLUMLER[no].isik.map((d) => d[t % d.length]);
  const isikta = (no, hucre, t) => Math.floor(hucre / SUTUN) !== GOLGE && aydinlik(no, t).includes(hucre % SUTUN);
  const noktalar = (no) => BOLUMLER[no].mayin.map((s) => MAYIN_SATIRI * SUTUN + s);
  const komsuMu = (a, b) => a === b ||
    Math.abs(Math.floor(a / SUTUN) - Math.floor(b / SUTUN)) + Math.abs((a % SUTUN) - (b % SUTUN)) === 1;

  // Hiç yakalanmadan bitirmenin en az hamle sayısı (genişlik öncelikli arama)
  function enIyi(no) {
    const n = noktalar(no), tam = (1 << n.length) - 1;
    const donem = BOLUMLER[no].isik.reduce((a, d) => { let x = a; while (x % d.length) x += a; return x; }, 1);
    let kuyruk = [[BASLA, 0]];
    const gorulen = new Set();
    for (let t = 1; t <= 200 && kuyruk.length; t++) {
      const sonraki = [];
      for (const [h, m] of kuyruk) {
        for (const y of [h, h - SUTUN, h + SUTUN, h - 1, h + 1]) {
          if (y < 0 || y >= SUTUN * SATIR || !komsuMu(h, y) || isikta(no, y, t)) continue;
          const i = n.indexOf(y), m2 = i >= 0 ? m | (1 << i) : m;
          if (m2 === tam && y === BASLA) return t;
          const k = y + ':' + m2 + ':' + (t % donem);
          if (!gorulen.has(k)) { gorulen.add(k); sonraki.push([y, m2]); }
        }
      }
      kuyruk = sonraki;
    }
    return Infinity;
  }

  function yeni(no) {
    const en = enIyi(no);
    return { no, yer: BASLA, t: 0, birakilan: [], hak: HAK, yakalanma: 0, enIyi: en, sinir: en + EK_HAMLE, son: null };
  }
  const yildiz = (s) => (s.yakalanma ? 1 : s.t <= s.enIyi + 3 ? 3 : 2);

  // Bir hamle. Dönen: null (geçersiz) ya da { birakti, yakalandi }
  function oyna(s, hedef) {
    if (s.son || hedef < 0 || hedef >= SUTUN * SATIR || !komsuMu(s.yer, hedef)) return null;
    s.yer = hedef; s.t++;
    const yakalandi = isikta(s.no, hedef, s.t);
    let birakti = false;
    if (yakalandi) { s.hak--; s.yakalanma++; }
    if (noktalar(s.no).includes(hedef) && !s.birakilan.includes(hedef) && !yakalandi) { s.birakilan.push(hedef); birakti = true; }
    if (s.hak <= 0) s.son = 'yakalandi';
    else if (s.birakilan.length === noktalar(s.no).length && hedef === BASLA) s.son = 'kazandi';
    else if (s.t >= s.sinir) s.son = 'sabah';
    return { birakti, yakalandi };
  }

  root.NUSRET = { BOLUMLER, SUTUN, SATIR, GOLGE, BASLA, aydinlik, isikta, noktalar, komsuMu, enIyi, yeni, oyna, yildiz };
  if (typeof module !== 'undefined') module.exports = root.NUSRET;
})(typeof window !== 'undefined' ? window : globalThis);
