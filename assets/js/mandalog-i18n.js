(function () {
  var body = document.body;

  if (!body) return;

  var pageUrl = body.dataset.pageUrl || "";
  if (!pageUrl.startsWith("/mandalog")) return;

  // Mandalog itself ships in English and Turkish.
  var locale = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
  var language = locale.split("-")[0] === "tr" ? "tr" : "en";

  var translations = {
    tr: {
      "nav.home": "Ana Sayfa",
      "footer.privacy": "Gizlilik",
      "footer.terms": "Koşullar",
      "footer.support": "Destek",
      "privacy.intro": "Mandalog özel bir günlüktür. Bu Gizlilik Politikası, cihazınızda nelerin kaldığını, siz karar verdiğinizde nelerin cihazdan çıkabildiğini ve hangi platform hizmetlerinin devreye girdiğini açıklar.",
      "privacy.section1": "1. Biz kimiz",
      "privacy.who": "Mandalog, Merve Pekyürek tarafından geliştirilen bir mandala günlüğüdür.",
      "privacy.contact": "Bu Gizlilik Politikası hakkında sorularınız için:",
      "privacy.section2": "2. Topladığımız veriler",
      "privacy.none": "Çizimlerinizi, notlarınızı, hislerinizi ve etiketlerinizi toplamayız ve göremeyiz. Mandalog'un hesabı ve kendi sunucusu yoktur; analitik hizmeti kullanmayız. Yaptığınız hiçbir şey bir yapay zekâ hizmetine gönderilmez. Google'ın iki hizmeti uygulamadan teknik veri alır: ücretsiz sürümdeki reklamlar için AdMob ve çökme raporları için Firebase Crashlytics. Huawei AppGallery sürümünde reklamlar AdMob yerine Huawei'nin Petal Ads hizmetinden gelir. Bunları 6. ve 7. bölümler açıklar.",
      "privacy.section3": "3. Cihazınızda saklanan veriler",
      "privacy.localIntro": "Mandalog çalışmak için aşağıdakileri yalnızca cihazınızda saklar:",
      "privacy.local1": "Mandalalarınız ve atölye projeleriniz: çizgiler, renkler, tarih ve saat.",
      "privacy.local2": "Bunlara eklediğiniz başlıklar, notlar, hisler ve etiketler.",
      "privacy.local3": "Yolculuklardaki ilerlemeniz, rozetleriniz, haftalık hedefiniz ve kendi paletiniz.",
      "privacy.local4": "Hatırlatıcı saati, tema ve uygulama kilidi gibi ayarlarınız.",
      "privacy.local5": "Mandalog Plus'ın açık olup olmadığı; uygulama açılır açılmaz bilinsin diye.",
      "privacy.localBody": "Uygulama bu verileri iCloud ve Google bulut yedeklerinin dışında tutar. Android 12 ve üzerinde, iki cihaz arasında doğrudan aktarımı siz başlattığınızda yeni telefona taşınabilir.",
      "privacy.section4": "4. Siz karar verdiğinizde cihazınızdan çıkanlar",
      "privacy.leave1": "Şifreli yedek dosyası: günlüğünüzü, seçtiğiniz bir parolayla şifrelenmiş bir dosya olarak kaydedebilirsiniz. Nereye kaydedileceğini siz seçersiniz. Dosya da parola da bize ulaşmaz; parola olmadan dosyayı biz dahil kimse açamaz.",
      "privacy.leave2": "Dışa aktarılan resimler ve PDF'ler: bunlar şifresiz, sıradan dosyalardır. Yalnızca seçtiğiniz yere, uygulamaya ya da kişiye gider; resimlerde çiziminiz görünür. PDF sayfalarında tarih her zaman yer alır; yazdıklarınızı eklemeyi seçerseniz başlık, not, his ve etiketler de yer alır.",
      "privacy.leave3": "Dosyaya bundan sonra ne olacağı, seçtiğiniz hizmete ve onun kendi gizlilik politikasına bağlıdır.",
      "privacy.section5": "5. İzinler",
      "privacy.perm1": "Bildirimler: seçtiğiniz saatte günde bir hatırlatma için. Cihazınızda kurulur ve metni günlüğünüzden hiçbir şey içermez.",
      "privacy.perm2": "Yüz, parmak izi ya da cihaz şifresi (isteğe bağlı): uygulama kilidi için. Kontrolü cihazınız yapar; uygulama yalnızca siz olup olmadığınızı öğrenir.",
      "privacy.perm3": "Fotoğraflara ekleme (iPhone ve iPad, isteğe bağlı): yalnızca dışa aktardığınız bir resmi kaydetmek için. Uygulama fotoğraflarınızı göremez.",
      "privacy.sectionAds": "6. Reklamlar",
      "privacy.ads1": "Ücretsiz sürümde Google AdMob'dan az sayıda reklam gösterilir. Mandalog Plus'ta reklam yoktur. İlk mandalanız kaydedilene kadar uygulama reklam hizmetine hiç bağlanmaz.",
      "privacy.ads2": "Yalnızca kişiselleştirilmemiş reklam isteriz; uygulama sizi başka uygulamalarda izlemek için izin istemez. Android'de reklam kimliğinizi kullanmaz. Google, reklamları sunmak, ölçmek ve kötüye kullanımı önlemek için IP adresiniz ve bundan çıkarılan yaklaşık konum, cihazınız ve uygulama sürümü, bir reklamla etkileşiminiz gibi teknik verileri işleyebilir. Google bunu, <a href=\"https://policies.google.com/technologies/partner-sites\">hizmetlerini kullanan uygulamalar için hazırladığı sayfada</a> açıklar.",
      "privacy.ads3": "Çizimleriniz, notlarınız, hisleriniz ve etiketleriniz reklam hizmetine hiçbir zaman verilmez. Yasanın gerektirdiği yerlerde, örneğin Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de, uygulama önce onayınızı ister; yanıtınızı Ayarlar'daki \"Reklam tercihleri\"nden değiştirebilirsiniz.",
      "privacy.ads4": "Huawei AppGallery'den indirilen sürümde Google AdMob yoktur. Reklamlar Huawei'nin Petal Ads hizmetinden gelir ve yine kişiselleştirilmemiş olarak istenir. Huawei aynı amaçlarla cihazınızın reklam kimliği (OAID), IP adresiniz ve ondan çıkarılan yaklaşık konumunuz, cihazınız, işletim sistemi ve uygulama sürümü ile bir reklamla nasıl etkileşimde bulunduğunuz gibi teknik verileri <a href=\"https://consumer.huawei.com/en/privacy/privacy-policy/\">kendi gizlilik politikasına</a> göre işleyebilir. Bu sürüm, cihaz Avrupa Ekonomik Alanı, Birleşik Krallık veya İsviçre'de görünüyorsa reklam göstermez; bunu mobil ağın ve SIM kartın ülkesinden, cihazın dil ve saat dilimi ayarlarından anlar.",
      "privacy.sectionCrash": "7. Çökme raporları",
      "privacy.crash1": "Uygulama çökerse hatayı düzeltebilmemiz için Firebase Crashlytics'e (Google) bir rapor gönderir. Raporda çökmenin kodun neresinde olduğu, uygulama sürümü, cihaz modeli ve işletim sistemi sürümü ile Firebase'in uygulama için oluşturduğu rastgele bir kurulum kimliği bulunur. Günlüğünüzden hiçbir şey içermez.",
      "privacy.crash2": "Çökme raporları reklam için değil, yalnızca çökmeleri düzeltmek için kullanılır. Firebase bunları 90 gün saklar. Firebase Analytics kapalıdır.",
      "privacy.section6": "8. Satın almalar",
      "privacy.purchases1": "Mandalog Plus, App Store, Google Play ve Huawei AppGallery üzerinden satılır. Ödeme, faturalama ve satın alma geçmişiniz Apple, Google veya Huawei tarafından kendi gizlilik politikalarına göre yürütülür; ödeme bilgileriniz bize hiç ulaşmaz. Uygulama mağazaya Plus'ın açık olup olmadığını sorar ve günlüğünüzden hiçbir şey göndermez.",
      "privacy.purchases3": "Android'de satın alma için gereken Google faturalama kitaplığı, hiç satın alma yapmasanız bile kendi çalışmasıyla ilgili teknik bilgileri Google'a gönderebilir. Günlüğünüzden hiçbir şey almaz.",
      "privacy.purchases2": "Apple ve Google, geliştiricilere indirme ve satış gibi özet sayılar ve cihaz ayarlarınızda izin verdiyseniz teknik çökme verileri sunar. Bunlar günlüğünüzden hiçbir şey içermez.",
      "privacy.section7": "9. Çocuklar",
      "privacy.children": "Mandalog 13 yaşından küçük çocuklara yönelik değildir ve kimseden kişisel veri istemeyiz. Reklamlar her yaşa uygun içerikle sınırlıdır. Uygulama içi satın almalar App Store, Google Play ve AppGallery'nin ebeveyn denetimlerine tabidir.",
      "privacy.section8": "10. Seçimleriniz",
      "privacy.choice1": "Mandalaları tek tek ya da Ayarlar'daki \"Tümünü sil\" ile hepsini birden silebilirsiniz. Haftalık hedef dahil ayarlarınız, uygulamayı silene kadar kalır. Uygulamayı sildiğinizde verileri de cihazdan silinir.",
      "privacy.choice2": "Uygulamanın dışına kaydettiğiniz ya da paylaştığınız dosyaları saklamak ya da silmek size aittir; uygulama onlara ulaşamaz.",
      "privacy.choice3": "Hatırlatıcıyı ve uygulama kilidini istediğiniz zaman kapatabilirsiniz.",
      "privacy.choice4": "Sizinle ilişkilendirebileceğimiz bir veri tutmayız: çökme raporlarında yalnızca rastgele bir kimlik vardır. Verilerinizle ilgili her soru ve talebiniz için bize yazabilirsiniz.",
      "privacy.section9": "11. Bu politikadaki değişiklikler",
      "privacy.changes": "Mandalog'un verileri işleme biçimi değişirse bu sayfayı yeni bir yürürlük tarihiyle güncelleriz.",
      "privacy.effectiveLabel": "Yürürlük tarihi:",
      "privacy.effectiveDate": "29 Aralık 2026",
      "terms.intro": "Bu Kullanım Koşulları, Mandalog mobil uygulamasını kullanımınızı düzenler.",
      "terms.section1": "1. Kabul",
      "terms.acceptance": "Mandalog'u kullanarak bu Kullanım Koşullarını ve <a href=\"/mandalog/privacy\">Gizlilik Politikasını</a> kabul etmiş olursunuz. Kabul etmiyorsanız uygulamayı kullanmayın.",
      "terms.section2": "2. Lisans",
      "terms.license": "Size, uygulamayı kişisel ve ticari olmayan amaçlarla kullanmanız için sınırlı, münhasır olmayan, devredilemez ve geri alınabilir bir lisans verilir. Uygulamayı App Store'dan indirdiyseniz Apple'ın <a href=\"https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\">Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi</a> de geçerlidir.",
      "terms.section3": "3. Sizin çalışmalarınız ve bizimkiler",
      "terms.work1": "Çizdiğiniz mandalalar ve yazdığınız notlar sizindir. Kendi çizdiğiniz mandalaları ticari amaçla da olmak üzere istediğiniz gibi bastırabilir, paylaşabilir, satabilir ve kullanabilirsiniz.",
      "terms.work2": "Uygulamadaki desenler, örnek mandalalar, kavram kartları, yazılar ve yolculuklar Mandalog'a aittir. Desenleri boyayabilir, sonucu kişisel amaçla paylaşabilir ve bastırabilirsiniz; ancak desenlerin ya da metinlerin kendisini satamaz veya yeniden yayımlayamazsınız.",
      "terms.section4": "4. Kabul edilebilir kullanım",
      "terms.use1": "Uygulamayı kötüye kullanmayın, tersine mühendislik yapmayın, işleyişini bozmayın ve satın alma denetimlerini aşmaya çalışmayın.",
      "terms.use2": "Mandalog'u yürürlükteki yasaları ya da üçüncü kişilerin haklarını ihlal edecek biçimde kullanmayın.",
      "terms.section5": "5. Mandalog Plus",
      "terms.plus1": "Mandalog Plus isteğe bağlıdır. Aylık abonelik, uygun yeni abonelere ücretsiz denemeli yıllık abonelik ve tek seferlik ömür boyu satın alma olarak sunulur. Fiyatlar satın almadan önce uygulamada ve mağazada gösterilir.",
      "terms.plus2": "Abonelikler, dönem bitiminden en az 24 saat önce iptal edilmezse kendiliğinden yenilenir. Yenileme ücreti, dönem bitmeden önceki 24 saat içinde hesabınızdan alınır. Ücretsiz deneme bitmeden en az 24 saat önce iptal ederseniz ücret alınmaz. Abonelikleri App Store, Google Play veya AppGallery hesap ayarlarınızdan yönetebilir ya da iptal edebilirsiniz.",
      "terms.plus3": "Ömür boyu satın alma, süren bir aboneliği bitirmez; onu mağaza hesabınızdan iptal etmeniz gerekir. Bir mağazada yapılan satın alma, diğer platformda Plus'ı açmaz.",
      "terms.plus4": "Ödemeler, yenilemeler, iptaller ve iadeler Apple, Google veya Huawei tarafından yürütülür ve onların politikalarına tabidir. Önceki satın almalarınızı Mandalog Plus sayfasındaki \"Satın alımları geri yükle\" ile geri yükleyebilirsiniz.",
      "terms.section6": "6. Verileriniz",
      "terms.data": "Günlüğünüz yalnızca cihazınızda saklanır. Uygulamayı siler, cihazınızı kaybeder ya da bir yedek dosyasının parolasını unutursanız onu geri getiremeyiz.",
      "terms.section7": "7. Terapinin yerine geçmez",
      "terms.therapy": "Mandalog bir öz-yansıtma ve yaratıcılık pratiğidir. Tıbbi ya da psikolojik tavsiye değildir; terapinin, teşhisin ya da tedavinin yerine geçmez. Zor bir dönemden geçiyorsanız lütfen bir uzmana başvurun; acil durumda bulunduğunuz yerin acil numarasını arayın.",
      "terms.section8": "8. Kullanılabilirlik ve değişiklikler",
      "terms.availability": "Özellikler ve Plus seçenekleri dahil, Mandalog'un bölümlerini değiştirebilir, askıya alabilir ya da sonlandırabiliriz. Uygulamanın her zaman ya da her cihazda kullanılabilir olacağını garanti etmeyiz.",
      "terms.section9": "9. Sorumluluk reddi ve sınırı",
      "terms.disclaimer": "Mandalog, yasanın izin verdiği en geniş ölçüde, hiçbir garanti verilmeksizin \"olduğu gibi\" ve \"mevcut olduğu ölçüde\" sunulur. Aynı ölçüde, Mandalog ve geliştiricisi uygulamayı kullanımınızdan doğan dolaylı, arızi, özel, sonuç olarak ortaya çıkan ya da cezai zararlardan sorumlu değildir. Tüketici olarak yasanın size tanıdığı haklar bundan etkilenmez.",
      "terms.section10": "10. İletişim",
      "terms.contact": "Yasal sorular ve destek için:",
      "terms.developerLabel": "Geliştirici:",
      "terms.effectiveLabel": "Yürürlük tarihi:",
      "terms.effectiveDate": "25 Aralık 2026",
      "support.intro": "Çizim, arşiviniz, yedek dosyaları, Mandalog Plus ya da gizlilikle ilgili sorularınız için aşağıdaki adrese yazın.",
      "support.contactTitle": "İletişim",
      "support.emailLabel": "E-posta:",
      "support.privacyNote": "Lütfen yedek parolanızı ya da günlüğünüzden kendinize saklamak istediğiniz şeyleri göndermeyin.",
      "support.includeTitle": "Mesajınızda bulunması gerekenler",
      "support.include1": "Cihaz modeliniz ve sistem sürümünüz.",
      "support.include2": "Ne olduğunun kısa bir açıklaması.",
      "support.include3": "Sorun görselse ya da satın almayla ilgiliyse bir ekran görüntüsü.",
      "support.commonTitle": "Sık sorulan konular",
      "support.common1": "<strong>Mandalog Plus:</strong> Uygulamayı yeniden yüklediyseniz ya da cihaz değiştirdiyseniz Mandalog Plus sayfasını açıp <strong>Satın alımları geri yükle</strong>'ye dokunun; satın aldığınız Apple, Google ya da Huawei hesabını kullanın. İptal ve iadeleri App Store, Google Play veya AppGallery yürütür.",
      "support.common2": "<strong>Yeni cihaz:</strong> Günlüğünüz yalnızca cihazınızdadır. Cihaz değiştirmeden önce şifreli bir yedek dosyası kaydedin (Ayarlar, Verilerin; oluşturmak Plus'a dahildir) ve yeni cihazda geri yükleyin. Geri yükleme ücretsizdir. Android 12 ve üzeri iki cihaz arasında, kurulumdaki doğrudan aktarım da günlüğü Plus gerekmeden taşıyabilir.",
      "support.common3": "<strong>Unutulan yedek parolası:</strong> Parola olmadan dosyayı biz dahil kimse açamaz. Günlük hâlâ cihazınızdaysa yeni bir parolayla yeni bir yedek dosyası oluşturun.",
      "support.common4": "<strong>Hatırlatıcı gelmiyor:</strong> Cihaz ayarlarınızda Mandalog için bildirimlere izin verildiğinden emin olun. Android'de birkaç dakika geç gelebilir.",
      "support.common5": "<strong>Kalem ve parmak:</strong> Kalem kullandıktan sonra parmaklar yalnızca yakınlaştırır ve kaydırır. Parmakla çizmeyi tuvaldeki araçlardan yeniden açabilirsiniz.",
      "support.updatedLabel": "Son güncelleme:",
      "support.updatedDate": "25 Aralık 2026",
      "hero.eyebrow": "Mandala Günlüğü",
      "hero.title": "Her sabah<br>sessiz bir daire.",
      "hero.lead": "Mandalog, çizerek tuttuğun bir günlük. Her gün küçük bir mandala çiz, boya, ona bir ad ve birkaç cümle ver; aylar geçtikçe dairelerini yan yana gör. Günlüğün cihazında kalır.",
      "hero.soon": "Yakında App Store ve Google Play’de",
      "feature.draw.title": "Kendi mandalan",
      "feature.draw.body": "Bir çizgi çiz, dairenin çevresinde 4 ila 16 dilimde tekrarlansın. Sonra kapalı alanlara dokunarak boya.",
      "feature.look.title": "Geriye bakış",
      "feature.look.body": "Küçük mandalalardan bir takvim, yan yana bir hafta ya da bir ay ve yalın gözlemler. Ne anlama geldiğini yalnız sen söylersin.",
      "feature.private.title": "Gizlilik önce gelir",
      "feature.private.body": "Hesap gerekmez. Çizimlerin ve notların cihazında kalır; reklamlar onları görmez, Plus’ta reklam yoktur. Uygulamayı kilitleyebilir, kendi şifreli yedek dosyanı saklayabilirsin.",
      "offers.title": "Mandalog neler sunar",
      "offers.item1": "Parmak ve kalem için simetrili, aynalı, yakınlaştırmalı ve basınca duyarlı bir tuval.",
      "offers.item2": "Çizmek istemediğin günlerde boyamak için 200 özgün desen.",
      "offers.item3": "Katmanlı, birkaç güne yayılan büyük mandalalar için bir atölye.",
      "offers.item4": "Rehberli yolculuklar, Carl Jung'un kavramları üzerine 80 kısa kart ve dünyanın daireleri hakkında yazılar.",
      "offers.item5": "Rozetler ve kendi seçtiğin haftalık hedef. Boş geçen günler hiç sayılmaz.",
      "offers.item6": "Arşivin tamamını, yan yana bir ayı, içgörüleri, kart kütüphanesini, bütün yolculuk ve yazıları, ayrıntılı desenleri, baskıya hazır posterleri ve şifreli yedek dosyasını açan isteğe bağlı Mandalog Plus (aylık, ücretsiz denemeli yıllık ya da ömür boyu).",
      "offers.note": "Mandalog bir öz-yansıtma pratiğidir, terapinin yerine geçmez.",
      "legal.title": "Yasal",
      "hero.support": "Destek Al",
      "hero.privacy": "Gizlilik Politikası",
      "hero.terms": "Kullanım Koşulları"
    }
  };

  function translate(key) {
    if (language === "en") return null;
    return translations[language][key] || null;
  }

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    var value = translate(element.getAttribute("data-i18n"));
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
    var value = translate(element.getAttribute("data-i18n-html"));
    if (value) element.innerHTML = value;
  });

  var pageTitle = language === "tr" ? body.dataset.pageTitleTr : body.dataset.pageTitle;
  document.querySelectorAll("[data-i18n-page-title]").forEach(function (element) {
    if (pageTitle) element.textContent = pageTitle;
  });

  document.querySelectorAll("[data-i18n-page-subtitle]").forEach(function (element) {
    var value = element.getAttribute(language === "tr" ? "data-i18n-page-subtitle-tr" : "data-i18n-page-subtitle");
    if (value) element.textContent = value;
  });

  var siteName = body.dataset.siteName || "";
  if (pageTitle && siteName) {
    document.title = pageTitle + " | " + siteName;
  }
})();
