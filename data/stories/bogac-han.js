/* ===== Hikaye verisi: Dede Korkut – Dirse Han Oğlu Boğaç Han =====
   Dede Korkut Kitabı'ndaki hikâyeden çocuklar için sadeleştirilmiştir. Sen Dirse Han'ın oğlusun.
   Olayların akışı hikâyedeki gibidir; seçimler hangi niteliğinin öne çıktığını belirler. */
window.STORIES = window.STORIES || {};

window.STORIES['bogac-han'] = {
  id: 'bogac-han',
  baslik: 'Dede Korkut: Boğaç Han',
  emoji: '🐂',
  rozet: { id: 'bogac-yigidi', ad: '🐂 Boğaç Yiğidi' },
  ustaRozet: { id: 'korkut-bilgesi', ad: '🪕 Dede Korkut\'un Dostu' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'yigitlik', ad: 'Yiğitlik', ikon: '🔥', renk: '#ff6b35' },
    { key: 'akil',     ad: 'Akıl',     ikon: '🧠', renk: '#38bdf8' },
    { key: 'merhamet', ad: 'Merhamet', ikon: '💚', renk: '#34d399' },
  ],
  baslangic: { yigitlik: 3, akil: 3, merhamet: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Beklenen Çocuk',
      emoji: '⛺',
      metin:
        'Bayındır Han her yıl büyük bir toy, yani şölen verir. Baban Dirse Han\'ın çocuğu olmadığı için bir yıl onu kara çadıra oturturlar. Baban çok üzülür. Annenin öğüdüyle açları doyurur, yoksulları giydirir ve dua ederler. Sonunda sen dünyaya gelirsin! Büyürken en çok neyi seversin?',
      bilgi: 'Dede Korkut Kitabı, Oğuz Türklerinin hikâyelerini anlatır. İçinde bir giriş ve on iki hikâye vardır.',
      secenekler: [
        { yazi: '🏹 At binmeyi ve ok atmayı', git: 'boga', etki: { yigitlik: 2 } },
        { yazi: '👂 Yaşlılardan destan dinlemeyi', git: 'boga', etki: { akil: 2 } },
        { yazi: '🤝 Arkadaşlarınla paylaşarak oynamayı', git: 'boga', etki: { merhamet: 2 } },
      ],
    },

    boga: {
      baslik: 'Meydandaki Boğa',
      emoji: '🐂',
      metin:
        'On beş yaşındasın. Meydanda arkadaşlarınla aşık oynarken Bayındır Han\'ın azgın boğası salınır. Arkadaşların kaçışır. Boğa üzerine geliyor!',
      bilgi: 'Aşık, koyun gibi hayvanların bilek kemiğiyle oynanan çok eski bir çocuk oyunudur.',
      secenekler: [
        { yazi: '💪 Alnına yumruğunu daya, bütün gücünle it', git: 'ad', etki: { yigitlik: 2 } },
        { yazi: '🧠 Boğanın gücünü tart, yumruğunu birden çekip dengesini boz', git: 'ad', etki: { akil: 2 } },
        { yazi: '🛡️ Önce küçükleri arkana al, sonra boğanın karşısına dikil', git: 'ad', etki: { merhamet: 2 } },
      ],
    },

    ad: {
      baslik: 'Dede Korkut Ad Veriyor',
      emoji: '🪕',
      metin:
        'Boğayı yendin! Hikâyede yiğit, önce yumruğuyla direnir, sonra yumruğunu çekerek boğayı yere düşürür. Dede Korkut gelir, sana "Boğaç" adını verir ve babandan sana beylik ve taht vermesini ister.',
      bilgi: 'Hikâyelere göre Oğuzlarda bir gence, gösterdiği bir yiğitlikten sonra ad verilirdi.',
      secenekler: [
        { yazi: '👑 Beyliği adaletle yönetmeye söz ver', git: 'iftira', etki: { akil: 2 } },
        { yazi: '🍲 Şölen kur, herkesle sevincini paylaş', git: 'iftira', etki: { merhamet: 2 } },
        { yazi: '⚔️ Obanı korumak için daha çok çalış', git: 'iftira', etki: { yigitlik: 2 } },
      ],
    },

    iftira: {
      baslik: 'Kırk Yiğidin Kıskançlığı',
      emoji: '🗣️',
      metin:
        'Babanın kırk yiğidi seni kıskanır. Babana senin hakkında yalanlar söylerler ve seni ona kötü bir evlat gibi gösterirler. Babanın sana karşı soğuduğunu hissediyorsun.',
      bilgi: 'İftira, birinin yapmadığı bir şeyi yapmış gibi anlatmaktır. Hikâye, duyduğumuz her söze hemen inanmamamız gerektiğini gösterir.',
      secenekler: [
        { yazi: '🗨️ Babanla açıkça konuşmayı dene', git: 'av', etki: { akil: 2 } },
        { yazi: '💚 Babana saygını ve sevgini göstermeyi sürdür', git: 'av', etki: { merhamet: 2 } },
        { yazi: '🏹 Başını dik tut, işine yiğitçe devam et', git: 'av', etki: { yigitlik: 2 } },
      ],
    },

    av: {
      baslik: 'Kara Gün',
      emoji: '🌘',
      metin:
        'Baban seni ava çağırır. Kırk yiğidin sözlerine inanan Dirse Han, av sırasında sana ok atar. Yaralanıp yere düşersin. Annen seni karşılamaya çıkar ama göremeyince kırk kızla birlikte dağa koşar.',
      bilgi: 'Hikâyede Boğaç\'ın annesi oğlunu bulmak için Kazılık Dağı\'na gider. Anne sevgisi bu destanın en güçlü yanlarından biridir.',
      secenekler: [
        { yazi: '🔥 Umudunu kaybetme, dayan', git: 'hizir', etki: { yigitlik: 2 } },
        { yazi: '🤫 Gücünü boşa harcama, sakince bekle', git: 'hizir', etki: { akil: 2 } },
        { yazi: '💚 "Babam aldatıldı" diyerek kalbini kine kapatma', git: 'hizir', etki: { merhamet: 2 } },
      ],
    },

    hizir: {
      baslik: 'Hızır\'ın Müjdesi',
      emoji: '🌼',
      metin:
        'Boz atlı Hızır yetişir ve yaranı sıvazlar. Sana, dağ çiçeği ile anne sütünün yarana ilaç olacağını, bu yaradan ölmeyeceğini söyler. Annen seni bulur ve kırk gün içinde iyileşirsin.',
      bilgi: 'Hızır, halk anlatılarında darda kalanların yardımına yetiştiğine inanılan bir kişidir. "Hızır gibi yetişmek" sözü buradan gelir.',
      secenekler: [
        { yazi: '🙏 Annene ve sana bakanlara teşekkür et', git: 'kurtarma', etki: { merhamet: 2 } },
        { yazi: '🐎 İyileşir iyileşmez talime başla', git: 'kurtarma', etki: { yigitlik: 2 } },
        { yazi: '🧠 Olanları düşün, kime güvenilebileceğini tart', git: 'kurtarma', etki: { akil: 2 } },
      ],
    },

    kurtarma: {
      baslik: 'Babanı Kurtar',
      emoji: '⛓️',
      metin:
        'Yalanları ortaya çıkacak diye korkan kırk yiğit, Dirse Han\'ın ellerini bağlayıp onu düşman iline götürmeye kalkar. Annen senden babanı kurtarmanı ister. Ne yaparsın?',
      bilgi: 'Boğaç, kendisine ok atan babasını yine de kurtarmaya gider. Hikâyenin sonunda aile yeniden kavuşur.',
      secenekler: [
        { yazi: '💚 Kırgınlığını bir yana bırak, hemen yola çık', git: 'sonuc', etki: { merhamet: 2 } },
        { yazi: '🧠 İzlerini sür, doğru anı kollayan bir plan yap', git: 'sonuc', etki: { akil: 2 } },
        { yazi: '🔥 Atına atla, kırk yiğidin karşısına çık', git: 'sonuc', etki: { yigitlik: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s) {
    if (s.yigitlik >= 7 && s.akil >= 7 && s.merhamet >= 7) return 'bey';
    return Object.entries(s).sort((a, c) => c[1] - a[1])[0][0];
  },

  bitisler: {
    bey: {
      baslik: 'Boğaç Han', emoji: '👑',
      metin: 'Yiğitliğin, aklın ve merhametin bir araya geldi. Babanı kurtardın, aileni kavuşturdun. Bayındır Han sana beylik verdi, Dede Korkut da senin hikâyeni söyledi.',
      bilgi: 'Dede Korkut hikâyeleri yüzyıllarca ozanların dilinde anlatıldıktan sonra yazıya geçirildi.',
    },
    yigitlik: {
      baslik: 'Yiğit Boğaç', emoji: '🔥',
      metin: 'Korkunun karşısında durdun. Obada herkes boğayı yenen ve babasını kurtaran yiğidi konuşuyor.',
      bilgi: '"Boğaç" adı, hikâyede boğayı yenmesinden gelir.',
    },
    akil: {
      baslik: 'Bilge Bey', emoji: '🧠',
      metin: 'Gücünü aklınla birleştirdin. Artık kimse obana yalan sözle ayrılık sokamıyor.',
      bilgi: 'Dede Korkut, hikâyelerde danışılan, öğüt veren ve ad koyan bilge ozandır.',
    },
    merhamet: {
      baslik: 'Büyük Yürek', emoji: '💚',
      metin: 'Kırgınlığın sevgine yenildi. Babanı kurtararak aileni yeniden bir araya getirdin.',
      bilgi: 'Affetmek, hatayı doğru saymak değil, kalbi kinden kurtarmaktır.',
    },
  },
};
