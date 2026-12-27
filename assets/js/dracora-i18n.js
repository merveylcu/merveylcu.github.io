(function () {
  var body = document.body;

  if (!body) return;

  var pageUrl = body.dataset.pageUrl || "";
  if (!pageUrl.startsWith("/dracora")) return;

  // The app itself is English only; only this website is translated into Turkish.
  var locale = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
  var language = locale.split("-")[0] === "tr" ? "tr" : "en";

  var translations = {
    tr: {
      "nav.home": "Ana Sayfa",
      "nav.flipwordy": "FlipWordy",
      "nav.focusling": "Focusling",
      "nav.dracora": "Dracora",
      "footer.privacy": "Gizlilik",
      "footer.support": "Destek",
      "hero.eyebrow": "Ejderha Mantık Bulmacası",
      "hero.title": "Ejderhalı mantık bulmacaları,<br>her seferinde bir ejderha.",
      "hero.lead": "Dracora, nazik ve özgün çizimli ejderhalarla anlatılan bir Star Battle tarzı mantık bulmacasıdır. Her satır, sütun ve renkli bölgede tam olması gereken sayıda ejderha olacak, hiçbir ejderha bir diğerine değmeyecek şekilde ejderhaları yerleştirin. Hesap gerekmez: ilerlemeniz cihazınızda kalır.",
      "hero.appstore": "App Store’dan İndir",
      "hero.googleplay": "Google Play’den İndir",
      "hero.support": "Destek Al",
      "hero.privacy": "Gizlilik Politikası",
      "feature.rules.title": "Akılda tutulacak tek kural",
      "feature.rules.body": "Ejderhalar köşeler dahil asla birbirine değmemeli. Her bulmacanın tam olarak tek bir çözümü vardır ve ona hep mantık yürüterek ulaşabilirsiniz. Tahmin yok, şans yok.",
      "feature.hints.title": "Öğreten ipuçları",
      "feature.hints.body": "İpucu isteyin; Dracora bir sonraki adımın ardındaki fikri sade bir dille anlatır. Böylece yalnızca cevabı görmek yerine tekniği öğrenirsiniz.",
      "feature.private.title": "Adil ve gizliliğe saygılı",
      "feature.private.body": "Ücretsiz oynanır; birkaç reklam vardır, ama siz düşünürken tahtada asla görünmez. Dracora Pro tüm reklamları kaldırır. Hesap yok, ilerlemeniz cihazınızda kalır.",
      "offers.title": "Dracora neler sunar",
      "offers.item1": "Her biri kendi ejderhasına ve yeni bir kıvrıma sahip on bölüm: hücreleri kapatan kayalar, at gibi sıçrayan kıvılcımlar, tahtanın kenarlarını birleştiren rüzgâr, her satır, sütun ve bölgede iki ejderha isteyen ikizler, sayan taşlar, yarım tur ayna ve bunları karıştıran bölümler.",
      "offers.item2": "Her seviye, ne kadar temiz çözdüğünüze göre bir ila üç pul kazandırır.",
      "offers.item3": "Gerektirdikleri tekniklere göre derecelendirilen bulmacalar; zorluk hissedebileceğiniz şekilde artar.",
      "offers.item4": "Her gün yeni bir bulmaca. Çözerek yuva serinizi sıcak tutun; ücretsiz bir yuva battaniyesi serinizi ara sıra koruyabilir.",
      "offers.item5": "Yuvanız: oynadıkça yumurta toplayın ve yuvanızı kendi hızınızda dost canlısı ejderhalarla doldurun.",
      "offers.item6": "Açık ve koyu görünüm, hafif titreşimler ve hareketi azaltma seçeneği.",
      "legal.title": "Yasal",

      "privacy.updatedLabel": "Son güncelleme:",
      "privacy.updatedDate": "27 Aralık 2026",
      "privacy.intro": "Dracora (\"uygulama\") bir mantık bulmacası oyunudur. Bu politika, bilgilerinize ne olduğunu açıklar.",
      "privacy.summaryTitle": "Özet",
      "privacy.summary": "Dracora'da hesap yoktur ve onun için sunucu çalıştırmıyoruz. Google'ın Firebase Crashlytics hizmeti üzerinden çökme raporları alırız (\"Çökme raporları\" bölümüne bakın); bu raporlarda adınız, e-posta adresiniz veya bir hesap bulunmaz. Ücretsiz sürüm reklam gösterir. Google Play ve App Store sürümlerinde reklamları Google, Huawei AppGallery sürümünde ise Huawei (Petal Ads) sağlar. Reklam sağlayıcısı, reklamları göstermek ve ölçmek için bazı cihaz bilgilerini toplar. Reklamların kişiselleştirilip kişiselleştirilmeyeceğine siz karar verirsiniz. Tüm reklamları kaldırmak için Dracora Pro satın alabilirsiniz. Oyun ilerlemeniz cihazınızda kalır.",
      "privacy.deviceTitle": "Cihazınızda kalanlar",
      "privacy.device": "Kaldığınız yerden devam edebilmeniz için uygulama aşağıdakileri yalnızca sizin cihazınızda saklar: seviye ilerlemeniz ve pullarınız, ayarlarınız, başarılarınız, günlük bulmaca sonuçlarınız, yuvanızdaki ejderhalar, bitmemiş tahtalarınız ve satın alma ile onay tercihlerinizin kaydı (Huawei AppGallery sürümünde bu politikayı kabul ettiğiniz bilgisi de). Bu verileri biz asla almayız ve çökme raporlarına koymayız.",
      "privacy.crashTitle": "Çökme raporları",
      "privacy.crash1": "Uygulama çökerse veya bir şeyler ters giderse, sorunu düzeltebilmemiz için cihaz ve uygulama ayrıntılarını içeren bir çökme raporu Google'a (Firebase Crashlytics) gönderilir. Bu, 1.4'ten yeni Google Play, App Store ve Huawei AppGallery sürümleri için geçerlidir; 1.4 ve önceki sürümler çökme raporu göndermez.",
      "privacy.crash2": "\"Bir şeylerin ters gitmesi\", uygulamanın kapanmadığı ama size bir şey kaybettirebilecek hatalardır: kayıtlı bir dosyanın okunamaması, bir satın almanın, ilerlemenizin veya bitmemiş bir tahtanın kaydedilememesi, bir bulmacanın açılamaması veya ipucu aramasının başarısız olması.",
      "privacy.crash3": "Bir rapor şunları içerebilir:",
      "privacy.crashItem1": "hatanın türü, teknik mesajı, uygulama kodunun neresinde olduğu ve zamanı;",
      "privacy.crashItem2": "uygulamanın kimliği ve sürümü;",
      "privacy.crashItem3": "cihazınızın modeli, işletim sistemi ve sürümü, işlemci türü, bellek ve depolama miktarları, ekran yönü, uygulamanın arka planda olup olmadığı ve cihazın root'lu veya jailbreak'li olup olmadığı;",
      "privacy.crashItem4": "bir kurulumu veya uygulama oturumunu diğerinden ayıran rastgele kimlikler (Crashlytics kurulum kimliği, Firebase kurulum kimliği ve oturum kimliği).",
      "privacy.crash4": "Firebase, hiçbir hata olmasa bile uygulama kullanılırken Google'a temel oturum bilgileri de gönderir: uygulama ve cihaz ayrıntıları, ağ bağlantısının türü ve uygulamanın ne zaman açıldığı veya öne getirildiği. Bu bilgiler bir hatanın ne kadar yaygın olduğunu gösterir.",
      "privacy.crash5": "Rapora adınızı, e-posta adresinizi, satın alma belirteçlerini veya kayıtlı oyununuzu koymayız. Bizim bildirdiğimiz bir hatanın mesajı kayıtlı verilerden alıntı içerebilecekse mesajı çıkarır, yalnızca hatanın türünü göndeririz.",
      "privacy.crash6": "Bunları yalnızca hataları bulup düzeltmek için kullanırız, asla reklam için kullanmayız. Google Analytics kullanmıyoruz. Google raporları bizim adımıza işler ve başka bir ülkede saklayabilir. Google, çökme raporlarını ve içlerindeki kimlikleri 90 gün saklar, ardından bunları canlı ve yedek sistemlerinden kaldırmaya başlar. Ayrıntılar: <a href=\"https://firebase.google.com/support/privacy\">firebase.google.com/support/privacy</a>.",
      "privacy.crash7": "Uygulamada çökme raporları için bir ayar yoktur. Uygulamayı sildiğinizde gönderim durur.",
      "privacy.adsTitle": "Reklamlar ve Google (Google Play ve App Store sürümleri)",
      "privacy.ads1": "Ücretsiz sürüm, Google Mobile Ads aracılığıyla reklam gösterir. Reklamlar yalnızca bulmaca tahtasının dışında görünür: ek bir ipucu için isteğe bağlı izleyebileceğiniz bir video ve bitmiş bir seviyeden çıkarken zaman zaman tam ekran bir reklam. Asla banner yoktur ve bulmaca çözerken asla reklam gösterilmez.",
      "privacy.ads2": "Reklamları göstermek ve ölçmek için Google, kendi sorumluluğunda, cihazınızın reklam kimliği (veya diğer cihaz tanımlayıcıları), IP adresinizden çıkarılan yaklaşık konumunuz, reklamlarla ve uygulamayla nasıl etkileşimde bulunduğunuz ile tanılama ve performans verileri gibi bilgileri toplayıp işleyebilir. Bu verileri biz almayız ve satmayız. Google'ın uygulamaları <a href=\"https://policies.google.com/technologies/partner-sites\">policies.google.com/technologies/partner-sites</a> adresinde ve Google Ads gizlilik bilgilerinde açıklanmıştır.",
      "privacy.hwAdsTitle": "Reklamlar ve Huawei (AppGallery sürümü)",
      "privacy.hwAds1": "Huawei AppGallery sürümünde ücretsiz sürüm, Huawei Petal Ads aracılığıyla aynı yerlerde reklam gösterir: ek bir ipucu için isteğe bağlı izleyebileceğiniz bir video ve bitmiş bir seviyeden çıkarken zaman zaman tam ekran bir reklam. Asla banner yoktur ve bulmaca çözerken asla reklam gösterilmez. Bu sürüm Google Mobile Ads kullanmaz.",
      "privacy.hwAds2": "Reklamları göstermek ve ölçmek için Huawei ve reklam ortakları, kendi sorumluluklarında, şu gibi bilgileri toplayıp işleyebilir: cihazınızın reklam kimliği (Open Anonymous Device Identifier, OAID) veya diğer cihaz tanımlayıcıları, ağ bağlantınızdan çıkarılan yaklaşık konumunuz, cihaz ayrıntıları (model, işletim sistemi sürümü, dil, ekran, depolama ve pil durumu gibi), ağ ayrıntıları (IP adresi, ağ türü, Wi-Fi durumu ve operatör gibi), reklam sahteciliğine karşı kullanılan hareket sensörü ve dokunma verileri, reklamlarla ve uygulamayla nasıl etkileşimde bulunduğunuz ve tanılama verileri. Huawei'nin açıklamasına göre bu veriler, Çin ana karası dışındaki kullanıcılar için en fazla bir yıl saklanır ve ülkenize bağlı olarak başka bir ülkede (örneğin Almanya'da) depolanabilir. Kullanılan reklam ortakları, politikalarının bağlantılarıyla birlikte aşağıda anlatılan onay penceresinde listelenir. Bu verileri biz almayız ve satmayız. Huawei'nin uygulamaları, Huawei'nin kendi gizlilik bildiriminde ve <a href=\"https://developer.huawei.com/consumer/en/doc/monetize/policy4-0000001146675575\">Petal Ads Privacy and Data Security Policies</a> sayfasında açıklanmıştır.",
      "privacy.choicesTitle": "Seçimleriniz",
      "privacy.choices1": "<strong>Onay (Google Play ve App Store sürümleri).</strong> İlk reklamdan önce Google'ın bir onay mesajı reklamlar hakkında soru sorar ve yasanın gerektirdiği yerlerde (örneğin Avrupa Ekonomik Alanı, Birleşik Krallık ve bazı ABD eyaletlerinde) kişiselleştirme tercihlerinizi alır. Reklamlar yalnızca kabul ederseniz kişiselleştirilir. Aksi halde, reklam kimliğinizi kişiselleştirme için kullanmayan kişiselleştirilmemiş reklamlar görürsünüz.",
      "privacy.choices2": "<strong>iOS takip izni.</strong> iPhone ve iPad'de sistem ayrıca uygulamanın sizi diğer uygulama ve web sitelerinde takip edip edemeyeceğini sorar. Hayır derseniz reklamlar kişiselleştirilmemiş kalır. Bunu Ayarlar &gt; Gizlilik ve Güvenlik &gt; Takip bölümünden değiştirebilirsiniz.",
      "privacy.choicesHw": "<strong>Huawei AppGallery sürümü.</strong> Uygulamayı ilk açtığınızda bu politika gösterilir ve devam etmeden önce kabul etmeniz istenir; kabul etmezseniz uygulama kapanır ve bir sonraki açılışta yeniden sorar. Siz kabul etmeden Huawei hizmetleriyle iletişim kurulmaz ve Google'a çökme raporu gönderimi başlamaz. Bu politikanın önceki bir sürümünü kabul ettiyseniz uygulama, güncellemeden sonra bir kez daha sorar. İlk reklamdan önce ayrı bir pencere neyin, kim tarafından toplandığını açıklar ve reklamların kişiselleştirilip kişiselleştirilemeyeceğini sorar (yalnızca yasanın gerektirdiği yerlerde değil, her bölgede). İki yanıt aynı görünür ve seçmesi eşit derecede kolaydır. Yanıt vermezseniz kişiselleştirilmemiş reklamlar görürsünüz. Dracora Pro sahiplerine sorulmaz.",
      "privacy.choices3": "<strong>Fikrinizi değiştirin.</strong> Onayınızı gözden geçirmek veya geri çekmek için uygulamada \"Settings\" bölümünü açıp \"Privacy choices\" seçeneğini seçin. Reklam kimliğinizi cihaz ayarlarınızdan da sıfırlayabilir veya silebilirsiniz (Android'de: Ayarlar &gt; Gizlilik &gt; Reklamlar; Huawei cihazlarda reklam veya gizlilik ayarlarından).",
      "privacy.choices4": "<strong>Hiç reklam olmasın.</strong> Dracora Pro tüm reklamları kaldırır.",
      "privacy.purchasesTitle": "Satın almalar",
      "privacy.purchases": "Dracora Pro (reklamları kaldırır, 10 ipucu ekler) ve 10'luk ipucu paketleri satın alabilirsiniz. Ödemeler tamamen Google Play, Apple App Store veya AppGallery sürümünde Huawei In-App Purchases tarafından yürütülür (fiyatları görmek ve satın almak için HUAWEI ID ile oturum açarsınız; uygulama bu oturum açma ekranını yalnızca \"Sign in\" veya \"Restore purchases\" seçeneğine dokunduğunuzda açar). Ödeme bilgilerinizi asla görmeyiz. Uygulama hangi satın almalara sahip olduğunuzu cihazınızda kontrol eder; \"Settings\" içindeki \"Restore purchases\" seçeneği bunları yeni bir cihazda yeniden kontrol eder. Sunucumuz yoktur ve kendimize ait hiçbir satın alma kaydı tutmayız.",
      "privacy.hwServicesTitle": "Huawei hizmetleri (AppGallery sürümü)",
      "privacy.hwServices": "AppGallery sürümü, satın almalar ve reklamlar için Huawei Mobile Services (HMS Core) kullanır. HMS Core cihazın bir parçasıdır veya Huawei'den yüklenir. Uygulama bu hizmetleri yalnızca siz bu politikayı kabul ettikten sonra başlatır. İşledikleri veriler Huawei'nin kendi koşullarına ve gizlilik bildirimine tabidir. Bu sürüm, yukarıda anlatılan çökme raporlarını da Google'a gönderir; Google'ın reklam veya faturalandırma hizmetlerini kullanmaz.",
      "privacy.backupsTitle": "Yedekler",
      "privacy.backups": "İşletim sisteminiz, uygulamanın kayıtlı verilerini kendi hesabınız ve ayarlarınız kapsamında kendi cihaz yedeğine ya da cihaz aktarımına (örneğin Android yedeği veya iCloud yedeği) dahil edebilir. Bu yedekleri biz almayız ve bunlara erişemeyiz.",
      "privacy.sharingTitle": "Paylaşım",
      "privacy.sharing": "Bir sonucu paylaşmayı seçerseniz uygulama bir görseli ya da metni sisteminizin paylaşım sayfasına iletir. Paylaşıp paylaşmayacağınıza ve nereye gideceğine siz karar verirsiniz. Uygulama oyun verilerini kendiliğinden göndermez.",
      "privacy.permissionsTitle": "İzinler",
      "privacy.permissions": "Uygulama konumunuza, kişilerinize, kameranıza, mikrofonunuza, fotoğraflarınıza veya dosyalarınıza erişim istemez. Android'de reklamlar ve satın almalar için internet erişimi, ağ durumu, reklam kimliği ve faturalandırma izinlerini kullanır. AppGallery sürümü internet erişimini, ağ ve Wi-Fi durumunu ve hafif dokunsal geri bildirim için titreşimi kullanır; Google reklam kimliği veya faturalandırma izni yoktur.",
      "privacy.childrenTitle": "Çocuklar",
      "privacy.children": "Dracora 13 yaşın altındaki çocuklar için tasarlanmamıştır ve onlardan bilerek kişisel bilgi toplamayız. Reklam içerikleri genel kitleye uygun olacak şekilde filtrelenir.",
      "privacy.deletingTitle": "Verilerinizi silme",
      "privacy.deleting": "İlerlemeyi, günlük sonuçları, yuvayı, rozetleri ve bitmemiş tahtaları temizlemek için uygulamada \"Settings\" bölümünü açıp \"Reset progress\" seçeneğini seçin ya da tüm verilerini cihazınızdan kaldırmak için uygulamayı silin. \"Reset progress\" daha önce gönderilmiş çökme raporlarını silmez. Bu raporlar adınıza veya bir hesaba bağlı olmadığından hangilerinin size ait olduğunu genellikle bilemeyiz; \"Çökme raporları\" bölümünde anlatılan 90 günün sonunda silinirler. Raporlarla ilgili bize yazabilirsiniz. Google'ın tuttuğu reklam verileri için Google hesabınızın reklam ayarlarını, Huawei'nin tuttuğu veriler için HUAWEI ID'nizi ve cihazınızın gizlilik ayarlarını kullanın.",
      "privacy.changesTitle": "Değişiklikler",
      "privacy.changes": "Uygulama bu politikayı etkileyecek şekilde değişirse, o sürüm yayımlanmadan önce bu sayfayı ve yukarıdaki tarihi güncelleriz.",
      "privacy.contactTitle": "İletişim",
      "privacy.contact": "Dracora'nın geliştiricisi Merve Pekyürek'tir. Bu politika hakkındaki sorularınız için: <a href=\"mailto:merveylcu@gmail.com\">merveylcu@gmail.com</a>",

      "support.intro": "Dracora veya gizlilik politikası hakkındaki sorularınız için aşağıdaki destek adresine yazın.",
      "support.contactTitle": "İletişim",
      "support.emailLabel": "E-posta:",
      "support.includeTitle": "Mesajınızda neler olmalı",
      "support.include1": "Cihaz modeliniz ve işletim sistemi sürümü.",
      "support.include2": "Sorunun kısa bir açıklaması.",
      "support.include3": "Sorun görselse ekran görüntüleri.",
      "support.commonTitle": "Yaygın konular",
      "support.common1": "<strong>Verileriniz:</strong> Dracora'da hesap olmadığı için ilerlemeniz yalnızca cihazınızda durur. Temizlemek için uygulamada \"Settings\" bölümünü açıp \"Reset progress\" seçeneğini seçin ya da tüm verilerini kaldırmak için uygulamayı silin.",
      "support.common2": "<strong>Yedekler:</strong> İşletim sisteminiz, uygulamanın kayıtlı verilerini kendi hesabınız ve ayarlarınız kapsamında kendi yedeğine ya da cihaz aktarımına (örneğin Android yedeği veya iCloud yedeği) dahil edebilir.",
      "support.common3": "<strong>Reklamlar ve satın almalar:</strong> Reklam tercihlerinizi gözden geçirmek veya değiştirmek için uygulamada \"Settings\" bölümünü açıp \"Privacy choices\" seçeneğini seçin. Dracora Pro'yu veya ipuçlarını başka bir cihazda mı aldınız? \"Settings\" içinde \"Restore purchases\" seçeneğini seçin.",
      "support.common4": "<strong>Paylaşım:</strong> Bir sonucu paylaştığınızda uygulama bir görseli ya da metni sisteminizin paylaşım sayfasına iletir. Nereye gideceğine siz karar verirsiniz.",
      "support.updatedLabel": "Son güncelleme:",
      "support.updatedDate": "22 Kasım 2026"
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
