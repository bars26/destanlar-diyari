/* ===== Gemiler Karadan – kurallar (ekrandan bağımsız, test edilebilir) =====
   Boğaz kıyısından (S) Haliç'e (H) kızak yolu döşenir. Düzlük 1, tepe (T) 2 kalas ister;
   kaya (K) ve evlerden (E) geçilmez. Bütün yağ kapları (Y) toplanmalıdır. */
(function (root) {
  'use strict';
  const BOLUMLER = [
    { ad: 'İlk Kızak', pay: 2, harita: [
      '....H',
      '.EE..',
      '..TY.',
      'K.TE.',
      'S....'],
      bilgi: 'Gemiler, yağlanmış kalaslardan yapılan kızakların üzerinde çekildi. Yağ, sürtünmeyi azaltır.' },
    { ad: 'Galata\'nın Arkası', pay: 2, harita: [
      '...Y.H',
      '.EE...',
      '.TTEK.',
      '..T...',
      'S..K.Y'],
      bilgi: 'Galata\'da Cenevizliler yaşıyordu. Kızak yolu Galata\'nın arkasındaki tepelerden geçirildi.' },
    { ad: 'Son Tepe', pay: 3, harita: [
      '...YEH',
      '.E..T.',
      '.KTT..',
      '...E.K',
      'YE....',
      'S....Y'],
      bilgi: '22 Nisan 1453\'te gemiler Haliç\'e indirildi. Haliç\'teki zincir böylece aşılmış oldu.' },
  ];

  function coz(no) {
    const g = BOLUMLER[no].harita, R = g.length, C = g[0].length;
    const hucre = (i) => g[Math.floor(i / C)][i % C];
    const bul = (h) => { for (let i = 0; i < R * C; i++) if (hucre(i) === h) return i; return -1; };
    const yaglar = [];
    for (let i = 0; i < R * C; i++) if (hucre(i) === 'Y') yaglar.push(i);
    return { R, C, hucre, bas: bul('S'), son: bul('H'), yaglar };
  }
  const komsuMu = (a, b, C) => Math.abs(Math.floor(a / C) - Math.floor(b / C)) + Math.abs((a % C) - (b % C)) === 1;
  const gecilir = (h) => h !== 'K' && h !== 'E';
  const bedel = (h) => (h === 'T' ? 2 : 1);

  // Bütün yağları toplayıp Haliç'e varan en ucuz yolun kalas sayısı (yol kendini kesemez)
  function enIyi(no) {
    const b = coz(no);
    let best = Infinity;
    const gorulen = new Set([b.bas]);
    (function git(i, maliyet, yag) {
      if (maliyet >= best) return;
      if (i === b.son) { if (yag === b.yaglar.length) best = maliyet; return; }
      for (const j of [i - b.C, i + b.C, i - 1, i + 1]) {
        if (j < 0 || j >= b.R * b.C || !komsuMu(i, j, b.C) || gorulen.has(j) || !gecilir(b.hucre(j))) continue;
        gorulen.add(j);
        git(j, maliyet + bedel(b.hucre(j)), yag + (b.hucre(j) === 'Y' ? 1 : 0));
        gorulen.delete(j);
      }
    })(b.bas, 0, 0);
    return best;
  }

  function yeni(no) {
    const b = coz(no), en = enIyi(no);
    return { no, b, yol: [b.bas], enIyi: en, kalas: en + BOLUMLER[no].pay };
  }
  const harcanan = (s) => s.yol.slice(1).reduce((t, i) => t + bedel(s.b.hucre(i)), 0);
  const toplanan = (s) => s.yol.filter((i) => s.b.hucre(i) === 'Y').length;
  const vardi = (s) => s.yol[s.yol.length - 1] === s.b.son;
  const kazandi = (s) => vardi(s) && toplanan(s) === s.b.yaglar.length;
  const yildiz = (s) => (harcanan(s) <= s.enIyi ? 3 : harcanan(s) <= s.enIyi + 1 ? 2 : 1);

  // Bir kareye dokunma. Dönen: 'eklendi' | 'geri' | 'engel' | 'uzak' | 'kalas' | 'bitti'
  function dokun(s, i) {
    const yer = s.yol.indexOf(i);
    if (yer >= 0) {                       // yoldaki kareye dokunmak oraya kadar geri alır
      if (yer === s.yol.length - 1) return 'uzak';
      s.yol.length = yer + 1;
      return 'geri';
    }
    if (vardi(s)) return 'bitti';
    if (!komsuMu(s.yol[s.yol.length - 1], i, s.b.C)) return 'uzak';
    if (!gecilir(s.b.hucre(i))) return 'engel';
    if (harcanan(s) + bedel(s.b.hucre(i)) > s.kalas) return 'kalas';
    s.yol.push(i);
    return 'eklendi';
  }

  root.GEMILER = { BOLUMLER, yeni, dokun, enIyi, harcanan, toplanan, vardi, kazandi, yildiz };
  if (typeof module !== 'undefined') module.exports = root.GEMILER;
})(typeof window !== 'undefined' ? window : globalThis);
