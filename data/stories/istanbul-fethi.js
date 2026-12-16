/* ===== Hikaye verisi: İstanbul'un Fethi (1453) =====
   Gerçek tarihî olaylara dayanır. Sen orduda hayalî bir genç çıraksın; olaylara tanık olursun.
   Gerçek kişilere uydurma söz söyletilmez. Tarih değişmez: seçimlerin farkı, hangi niteliğinin öne çıktığıdır. */
window.STORIES = window.STORIES || {};

window.STORIES['istanbul-fethi'] = {
  id: 'istanbul-fethi',
  baslik: 'İstanbul\'un Fethi: Bir Çırağın Gözünden',
  emoji: '🏰',
  rozet: { id: 'fetih-taniklari', ad: '🏰 Fetih Tanığı' },
  ustaRozet: { id: 'cag-ustasi', ad: '🗝️ Çağ Açan' },
  ilkBitisXP: 50,
  yeniBitisXP: 15,
  tumSonlarXP: 100,

  istatistikler: [
    { key: 'cesaret', ad: 'Cesaret', ikon: '🔥', renk: '#ff6b35' },
    { key: 'akil',    ad: 'Akıl',    ikon: '🧠', renk: '#38bdf8' },
    { key: 'hosgoru', ad: 'Hoşgörü', ikon: '🕊️', renk: '#34d399' },
  ],
  baslangic: { cesaret: 3, akil: 3, hosgoru: 3 },
  baslangicSahne: 'giris',

  sahneler: {
    giris: {
      baslik: 'Edirne\'de Hazırlık',
      emoji: '🗺️',
      metin:
        'Sultan II. Mehmed henüz çok genç ve aklında büyük bir hedef var: İstanbul. Sen orduda bir ustanın yanında çalışan genç bir çıraksın. Hazırlıklar başlıyor. Ne yaparsın?',
      bilgi: 'II. Mehmed 1451\'de ikinci kez tahta çıktığında 19 yaşındaydı. O sırada Bizans\'ın başkenti İstanbul güçlü surlarla korunuyordu.',
      secenekler: [
        { yazi: '📐 Haritaları ve surların çizimlerini incele', git: 'hisar', etki: { akil: 2 } },
        { yazi: '🗣️ Rumca bilen bir arkadaştan şehri ve insanlarını dinle', git: 'hisar', etki: { hosgoru: 2 } },
        { yazi: '🏇 Ön birliklerde görev iste', git: 'hisar', etki: { cesaret: 2 } },
      ],
    },

    hisar: {
      baslik: 'Rumeli Hisarı',
      emoji: '🧱',
      metin:
        '1452 yılı. Boğaz\'ın en dar yerine, Anadolu Hisarı\'nın karşısına yeni bir kale yapılıyor. Binlerce kişi çalışıyor. Sana da görev düşüyor.',
      bilgi: 'Rumeli Hisarı yaklaşık dört ayda tamamlandı ve Boğaz\'dan geçişin denetlenmesini sağladı.',
      secenekler: [
        { yazi: '💪 En ağır taşları taşımaya yardım et', git: 'toplar', etki: { cesaret: 2 } },
        { yazi: '🧮 Malzeme hesabını tutarak işleri düzenle', git: 'toplar', etki: { akil: 2 } },
        { yazi: '🤝 Yorulanlarla suyunu ve ekmeğini paylaş', git: 'toplar', etki: { hosgoru: 2 } },
      ],
    },

    toplar: {
      baslik: 'Büyük Toplar',
      emoji: '💣',
      metin:
        '1453 kışı. Edirne\'de dev toplar dökülüyor. Onları İstanbul önlerine götürmek de ayrı bir iş: onlarca öküz ve yüzlerce insan gerekiyor. 6 Nisan\'da kuşatma başlıyor.',
      bilgi: 'En büyük toplardan birini Urban adlı bir döküm ustası yaptı. Bu toplar, yüzyıllardır aşılamayan surlarda gedikler açtı.',
      secenekler: [
        { yazi: '⚙️ Topun soğutulmasını ve bakımını öğren', git: 'zincir', etki: { akil: 2 } },
        { yazi: '🔥 En öndeki siperlere malzeme götür', git: 'zincir', etki: { cesaret: 2 } },
        { yazi: '🩹 Yaralılara yardım et', git: 'zincir', etki: { hosgoru: 2 } },
      ],
    },

    zincir: {
      baslik: 'Haliç\'teki Zincir',
      emoji: '⛓️',
      metin:
        'Haliç\'in girişi kalın bir zincirle kapatılmış; gemileriniz içeri giremiyor. Surların o tarafı hâlâ güvende. Herkes bir çözüm arıyor. Sen olsan ne düşünürsün?',
      bilgi: '20 Nisan\'da birkaç yardım gemisi Osmanlı donanmasını aşarak Haliç\'e girmişti. Bu olaydan sonra yeni bir plan uygulandı.',
      secenekler: [
        { yazi: '🌲 "Deniz kapalıysa karadan yol açalım" diye düşün', git: 'gemiler', etki: { akil: 2 } },
        { yazi: '🚣 Zinciri yakından gözlemek için kayığa bin', git: 'gemiler', etki: { cesaret: 2 } },
        { yazi: '👂 Herkesin fikrini dinle, küçükleri de konuştur', git: 'gemiler', etki: { hosgoru: 2 } },
      ],
    },

    gemiler: {
      baslik: 'Karadan Yürüyen Gemiler',
      emoji: '⛵',
      metin:
        '22 Nisan. Tepelerin üzerine yağlanmış kızaklardan bir yol döşeniyor. Gemiler karadan çekilerek Haliç\'e indiriliyor! Sabah şehirdekiler gözlerine inanamıyor.',
      bilgi: 'Onlarca gemi, Galata\'nın arkasındaki tepelerden aşırılarak Haliç\'e indirildi. Bu, tarihin en ünlü askerî manevralarından biridir.',
      secenekler: [
        { yazi: '💪 Halatlara asıl', git: 'son', etki: { cesaret: 2 } },
        { yazi: '🛢️ Kızakları yağlayıp yolu kontrol et', git: 'son', etki: { akil: 2 } },
        { yazi: '🥖 Gece boyu çalışanlara yiyecek dağıt', git: 'son', etki: { hosgoru: 2 } },
      ],
    },

    son: {
      baslik: '29 Mayıs 1453',
      emoji: '🌅',
      metin:
        'Sabaha karşı son büyük hücum başlıyor. Gün doğarken surlar aşılıyor ve şehir fethediliyor. Bizans İmparatoru XI. Konstantin savaşta hayatını kaybediyor. Şehre girdiğinde ne yaparsın?',
      bilgi: 'Anlatıya göre surlara bayrağı diken ilk yiğitlerden biri Ulubatlı Hasan\'dır. II. Mehmed fetihten sonra "Fatih" unvanıyla anıldı.',
      secenekler: [
        { yazi: '🕊️ Korkmuş bir aileye güvende olduklarını anlat', git: 'sonuc', etki: { hosgoru: 2 } },
        { yazi: '📚 Gördüklerini ve şehrin yapılarını not et', git: 'sonuc', etki: { akil: 2 } },
        { yazi: '🚩 Bayrağın dalgalandığı surlarda nöbet tut', git: 'sonuc', etki: { cesaret: 2 } },
      ],
    },

    sonuc: { bitis: true },
  },

  bitisSec(s) {
    if (s.cesaret >= 7 && s.akil >= 7 && s.hosgoru >= 7) return 'cag';
    return Object.entries(s).sort((a, c) => c[1] - a[1])[0][0];
  },

  bitisler: {
    cag: {
      baslik: 'Yeni Bir Çağ', emoji: '🗝️',
      metin: 'Cesaretin, aklın ve hoşgörün bir araya geldi. Yıllar sonra büyük bir usta oluyor ve yeniden canlanan İstanbul\'un yapılarında çalışıyorsun.',
      bilgi: 'İstanbul\'un Fethi, birçok tarihçiye göre Orta Çağ\'ın sonu ve Yeni Çağ\'ın başlangıcı sayılır.',
    },
    cesaret: {
      baslik: 'Yiğit Çırak', emoji: '🔥',
      metin: 'En zor işlerde öne atıldın. Arkadaşların seni görünce güç buldu.',
      bilgi: 'Kuşatma yaklaşık iki ay sürdü.',
    },
    akil: {
      baslik: 'Mühendis Kafası', emoji: '🧠',
      metin: 'Sorunlara yeni yollar aradın. Artık ustaların senden fikir istiyor.',
      bilgi: 'Fatih Sultan Mehmet matematik, coğrafya ve dillere meraklı bir hükümdardı.',
    },
    hosgoru: {
      baslik: 'Gönüller Fethi', emoji: '🕊️',
      metin: 'Zor günlerde insanlara iyi davranmayı unutmadın. En kalıcı fethin gönüllerde olduğunu anladın.',
      bilgi: 'Fetihten sonra Fatih, Rum Ortodoks Patrikhanesi\'nin görevine devam etmesine izin verdi ve şehre farklı inançlardan insanlar yerleşti.',
    },
  },
};
