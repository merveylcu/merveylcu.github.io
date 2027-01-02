(function () {
  var body = document.body;

  if (!body) return;

  var pageUrl = body.dataset.pageUrl || "";
  if (!pageUrl.startsWith("/dayling")) return;

  // Dayling itself ships in English and Turkish.
  var locale = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
  var language = locale.split("-")[0] === "tr" ? "tr" : "en";

  var translations = {
    tr: {
      "privacy.intro": "Dayling hesap, reklam ve izleme içermeyen bir alışkanlık uygulamasıdır. Bu Gizlilik Politikası cihazınızda nelerin kaldığını, partner özelliğini kullandığınızda sunucumuza nelerin ulaştığını ve Google, Apple ve Cloudflare'in hangi hizmetlerinin devreye girdiğini açıklar. Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki aydınlatma metni de bu sayfadadır.",
      "privacy.s1": "1. Biz kimiz",
      "privacy.who": "Dayling, Merve Pekyürek tarafından geliştirilir. Burada anlatılan veriler için veri sorumlusu da Merve Pekyürek'tir.",
      "privacy.contact": "Verilerinizle ilgili her soru ve talep için:",
      "privacy.s2": "2. Cihazınızda kalan veriler",
      "privacy.local0": "Hesap, e-posta adresi veya telefon numarası gerekmez. Dayling aşağıdakileri cihazınızda saklar:",
      "privacy.local1": "Alışkanlıklarınız, kimlikleriniz, günlük kayıtlarınız, izin günleriniz ve aralarınız.",
      "privacy.local2": "Sözleşmelere, haftalık değerlendirmelere ve puan kartına yazdıklarınız.",
      "privacy.local3": "Ayarlarınız ve Dayling Pro'nun açık olup olmadığı.",
      "privacy.local4": "Bu verileri göremeyiz. Cihazdan yalnızca bir partnerle paylaşmayı seçtiğiniz alışkanlık çıkar; bunu 3. bölüm açıklar.",
      "privacy.backup": "Cihaz yedeklemesi açıksa bu veriler, Apple veya Google'ın sizin için sakladığı kendi iCloud ya da Google yedeğinizde yer alır. İsterseniz yedek dosyasını kendiniz de kaydedebilirsiniz (Ayarlar, Yedek). Bu dosya şifreli değildir; güvendiğiniz bir yerde saklayın. Bunların hiçbiri bize ulaşmaz.",
      "privacy.s3": "3. Partner özelliği",
      "privacy.partner0": "Bu özellik isteğe bağlıdır. Bir partner davet ettiğinizde ya da kodla katıldığınızda, Cloudflare üzerinde çalışan sunucumuz şunları saklar:",
      "privacy.partner1": "Yazdığınız ad, saat diliminiz ve rastgele bir kimlik numarası.",
      "privacy.partner2": "Paylaştığınız alışkanlığın adı, kimliği, sözleşme metni, günlük durumları, toplam tekrar sayısı ve serisi.",
      "privacy.partner3": "Varsa cihazınızın bildirim adresi (push jetonu).",
      "privacy.partner4": "Kötüye kullanımı önlemek için, IP adresinizden üretilen tek yönlü bir kod; bir iki gün saklanır. Adresin kendisini saklamayız.",
      "privacy.partner5": "Partneriniz adınızı, yalnızca o alışkanlığı, kimliğini, son 30 günü, toplamları ve iki kez kaçırırsanız ne yapacağınıza dair sözünüzü görür. Kilometre taşlarında ve günlük bir alışkanlığı art arda iki kez kaçırdığınızda bildirim de alır. Diğer alışkanlıklarınızla ilgili hiçbir şey gönderilmez.",
      "privacy.partner6": "Bildirimler Google'ın Firebase Cloud Messaging hizmetinden, iPhone'da ayrıca Apple'ın bildirim hizmetinden geçer. İçlerinde ad ve alışkanlık yer alır.",
      "privacy.s4": "4. Kullanım istatistikleri ve çökme raporları",
      "privacy.stats1": "Dayling, hangi özelliklerin işe yaradığını anlamak ve çökmeleri düzeltmek için Google'ın Firebase Analytics ve Firebase Crashlytics hizmetlerini kullanır.",
      "privacy.stats2": "İstatistikler \"alışkanlık tamamlandı\" veya \"Pro sayfası gösterildi\" gibi olaylardır. Yanlarında odak alanı, alışkanlık türü, izin günü için seçilen neden (seyahat, hastalık, yoğunluk, diğer) ya da satın alınan ürün gibi basit seçimler bulunur. Alışkanlık adı veya yazdığınız bir metin hiçbir zaman yer almaz.",
      "privacy.stats3": "Google bunlara teknik veriler ekler: rastgele bir uygulama kimliği, cihaz modeli, sistem ve uygulama sürümü, dil ve IP adresinden çıkarılan yaklaşık konum.",
      "privacy.stats4": "Çökme raporu, çökmenin kodun neresinde olduğunu, cihaz modelini, sürümleri ve rastgele bir kimliği içerir.",
      "privacy.stats5": "Reklam kimliğinizi kullanmayız ve bu verileri reklam için kullanmayız.",
      "privacy.s5": "5. Satın almalar",
      "privacy.buy1": "Dayling Pro, App Store ve Google Play üzerinden satılır. Ödemeyi Apple veya Google kendi gizlilik politikasına göre yürütür; ödeme bilgileriniz bize ulaşmaz. Uygulama, Pro'nun açık olup olmadığını cihazınızdaki mağazaya sorar.",
      "privacy.s6": "6. Veriler ne kadar saklanır",
      "privacy.keep1": "Cihazınızda: siz silene ya da uygulamayı silene kadar.",
      "privacy.keep2": "Paylaşılan alışkanlığın günlük durumları: 90 gün; yalnızca en yeni kayıt daha uzun kalabilir. Kullanılmayan davet birkaç gün içinde silinir.",
      "privacy.keep3": "Partnerliğin diğer kayıtları: biriniz bitirene kadar. Adınız, saat diliminiz ve bildirim adresiniz: siz silene kadar.",
      "privacy.keep4": "Çökme raporları: 90 gün. Rastgele uygulama kimliğine bağlı istatistikler: en fazla 14 ay.",
      "privacy.s7": "7. Verilerinizi silme",
      "privacy.del1": "<strong>Ayarlar, Sunucudaki verimi sil</strong> seçeneği, tüm partnerlikleriniz dahil sunucumuzun sizinle ilgili bildiği her şeyi siler. Bunu uygulamayı silmeden önce yapın: yalnızca uygulamayı silmek sunucudaki verileri kaldırmaz.",
      "privacy.del2": "<strong>Partnerliği bitir</strong> seçeneği, paylaşılan o alışkanlığı sunucudan siler.",
      "privacy.del3": "Uygulamayı zaten sildiyseniz kaydı bulabilmemiz için kullandığınız adı ve paylaştığınız alışkanlığı bize yazın.",
      "privacy.s8": "8. Veriler neden işlenir ve kimlere aktarılır",
      "privacy.basis1": "Partner verilerini, istediğiniz özelliği sunabilmek için (sözleşmenin ifası); istatistikleri, çökme raporlarını ve kötüye kullanım korumasını uygulamayı çalışır tutmak ve geliştirmek için (meşru menfaat) işleriz. Veriler uygulama üzerinden elektronik ortamda toplanır.",
      "privacy.basis2": "Verileri satmayız. Verileri yalnızca bu sayfada adı geçen sağlayıcılar (Cloudflare, Google ve Apple) ve sizin seçtiğiniz partner alır. Bu sağlayıcılar verileri başka ülkelerde işleyebilir.",
      "privacy.s9": "9. Haklarınız",
      "privacy.rights": "KVKK'nın 11. maddesine ve yaşadığınız yere göre GDPR'a dayanarak verilerinizin işlenip işlenmediğini öğrenebilir, bilgi ve kopya isteyebilir, aktarıldığı kişileri öğrenebilir, düzeltilmesini veya silinmesini isteyebilir, işlenmesine itiraz edebilir, zarara uğrarsanız giderilmesini talep edebilir ve Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz. 1. bölümdeki adrese yazın; 30 gün içinde yanıtlarız.",
      "privacy.s10": "10. Çocuklar",
      "privacy.children": "Dayling 13 yaşından küçük çocuklara yönelik değildir. Bir çocuğun partner özelliğiyle veri paylaştığını düşünüyorsanız bize yazın, sileriz.",
      "privacy.s11": "11. Bu politikadaki değişiklikler",
      "privacy.changes": "Dayling'in verileri işleme biçimi değişirse bu sayfayı ve tarihini güncelleriz.",
      "privacy.effectiveLabel": "Yürürlük tarihi:",
      "privacy.effectiveDate": "2 Ocak 2027",
      "terms.intro": "Bu Kullanım Koşulları, widget'ları ve saat uygulamaları dahil Dayling mobil uygulamasını kullanımınızı düzenler.",
      "terms.s1": "1. Kabul",
      "terms.accept": "Dayling'i kullanarak bu Kullanım Koşulları'nı kabul edersiniz. Verilerin nasıl işlendiğini <a href=\"/dayling/privacy\">Gizlilik Politikası</a> açıklar. Kabul etmiyorsanız uygulamayı kullanmayın.",
      "terms.s2": "2. Lisans",
      "terms.license": "Uygulamayı kişisel ve ticari olmayan amaçla kullanmanız için size sınırlı, münhasır olmayan, devredilemez ve geri alınabilir bir lisans verilir. App Store'dan indirdiyseniz Apple'ın <a href=\"https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\">Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi</a> de geçerlidir.",
      "terms.s3": "3. Uygun kullanım",
      "terms.use1": "Uygulamayı ve sunucusunu aksatmayın; satın alma kontrollerini veya sınırları aşmaya çalışmayın.",
      "terms.use2": "Alışkanlık paylaşırken başkalarını aşağılayan, tehdit eden, onlara zarar veren ya da yasaya aykırı ad ve metinler kullanmayın.",
      "terms.use3": "Davet kodunu yalnızca o alışkanlığı görmesini istediğiniz kişilerle paylaşın.",
      "terms.s4": "4. Dayling Pro",
      "terms.pro1": "Dayling en fazla 5 etkin alışkanlıkla ücretsizdir. İsteğe bağlı Dayling Pro; sınırsız alışkanlık, tüm geçmiş, öneri sunan alışkanlık teşhisi ile tüm widget'ları ve renk temalarını ekler.",
      "terms.pro2": "Pro; aylık abonelik, uygun yeni aboneler için 7 gün ücretsiz denemeli yıllık abonelik ve tek seferlik ömür boyu satın alma olarak satılır. Fiyat, satın almadan önce uygulamada ve mağazada gösterilir.",
      "terms.pro3": "Abonelikler, içinde bulunulan dönem bitmeden en az 24 saat önce iptal edilmezse kendiliğinden yenilenir. Yenileme ücreti, dönem bitmeden önceki 24 saat içinde mağaza hesabınızdan alınır. Ücretsiz deneme bitmeden en az 24 saat önce iptal ederseniz ücret alınmaz. Aboneliği App Store veya Google Play hesabınızdan yönetebilir ya da iptal edebilirsiniz.",
      "terms.pro4": "Ömür boyu satın alma, süren bir aboneliği sonlandırmaz; onu mağaza hesabınızdan iptal edin. Bir mağazadan yapılan satın alma diğer platformda Pro'yu açmaz.",
      "terms.pro5": "Pro sona ererse alışkanlıklarınız silinmez ve onları takip etmeye devam edebilirsiniz; 5 veya daha fazla etkin alışkanlığınız varsa yenisini ekleyemezsiniz. Ödeme, iptal ve iadeleri Apple veya Google kendi kurallarına göre yürütür. Pro sayfasındaki \"Satın alımları geri yükle\" önceki satın alımlarınızı geri getirir.",
      "terms.s5": "5. Verileriniz",
      "terms.data": "Alışkanlıklarınız cihazınızda saklanır. Bizde bir kopyası yoktur; cihazınızı kaybeder ya da yedek almadan uygulamayı silerseniz onları geri getiremeyiz.",
      "terms.s6": "6. Tıbbi tavsiye değildir",
      "terms.health": "Dayling günlük alışkanlıklara yardımcı olur; tıbbi veya psikolojik tavsiye vermez. Sağlık sorunları, bağımlılık ya da zor bir dönem için lütfen bir uzmana başvurun.",
      "terms.s7": "7. Erişilebilirlik ve değişiklikler",
      "terms.avail": "Uygulamanın bazı bölümlerini değiştirebilir veya sonlandırabiliriz. Partner özelliği internet bağlantısı ve sunucumuzu gerektirir, zaman zaman kullanılamayabilir; bildirimler gecikebilir veya ulaşmayabilir. Bu koşullar değişirse bu sayfayı ve tarihini güncelleriz.",
      "terms.s8": "8. Sorumluluk reddi",
      "terms.liability": "Dayling, yasaların izin verdiği en geniş ölçüde, hiçbir garanti verilmeden \"olduğu gibi\" ve \"mevcut olduğu sürece\" sunulur. Geliştiricisi aynı ölçüde, uygulamanın kullanımından doğan dolaylı, arızi, özel veya sonuç olarak ortaya çıkan zararlardan sorumlu değildir. Yasaların size tüketici olarak tanıdığı haklar etkilenmez.",
      "terms.s9": "9. İletişim",
      "terms.contact": "Hukuki sorular ve destek için:",
      "terms.developerLabel": "Geliştirici:",
      "terms.effectiveLabel": "Yürürlük tarihi:",
      "terms.effectiveDate": "2 Ocak 2027",
      "support.intro": "Alışkanlıklar, hatırlatmalar, widget'lar, partner özelliği, Dayling Pro veya gizlilik hakkındaki sorularınız için aşağıdaki adrese yazın.",
      "support.contactTitle": "İletişim",
      "support.email": "E-posta:",
      "support.includeTitle": "Mesajınızda neler olmalı",
      "support.include1": "Cihaz modeliniz ve sistem sürümü.",
      "support.include2": "Ne olduğunun kısa bir açıklaması.",
      "support.include3": "Sorun görünümle ya da bir satın almayla ilgiliyse ekran görüntüsü. Paylaşmak istemediğiniz kısımları kapatın.",
      "support.commonTitle": "Sık sorulanlar",
      "support.q1": "<strong>Hatırlatma gelmiyor:</strong> Cihaz ayarlarında Dayling için bildirimlere izin verildiğinden emin olun ve uygulamanın ayarlarındaki sessiz saatlere bakın.",
      "support.q2": "<strong>Bir günü işaretlemeyi unuttum:</strong> Alışkanlığı açıp <strong>Son 7 günü düzelt</strong> seçeneğine dokunun.",
      "support.q3": "<strong>Yeni telefon:</strong> Alışkanlıklarınız kendi iCloud veya Google cihaz yedeğinizle gelir. Ayarlar, Yedek altındaki <strong>Verileri dışa aktar</strong> seçeneğini, yeni telefonda da <strong>Verileri içe aktar</strong> seçeneğini kullanabilirsiniz. Partnerlikler taşınmaz; yeni bir kodla yeniden başlatın.",
      "support.q4": "<strong>Dayling Pro:</strong> Uygulamayı yeniden yüklediyseniz ya da cihaz değiştirdiyseniz Pro sayfasını açıp <strong>Satın alımları geri yükle</strong> seçeneğine dokunun; satın aldığınız Apple veya Google hesabını kullanın. İptal ve iadeleri App Store veya Google Play yürütür.",
      "support.q5": "<strong>Partner kodu çalışmıyor:</strong> Kod 48 saat ve tek kişi için geçerlidir. Yeni bir kod isteyin.",
      "support.q6": "<strong>Verilerimi silmek:</strong> Uygulamayı silmeden önce Ayarlar'daki <strong>Sunucudaki verimi sil</strong> seçeneğini kullanın. Ayrıntılar <a href=\"/dayling/privacy\">Gizlilik Politikası</a>'nda.",
      "support.updatedLabel": "Son güncelleme:",
      "support.updatedDate": "2 Ocak 2027",
      "hero.support": "Destek Al",
      "hero.privacy": "Gizlilik Politikası",
      "hero.terms": "Kullanım Koşulları",
      "nav.home": "Ana Sayfa",
      "footer.privacy": "Gizlilik",
      "footer.terms": "Koşullar",
      "footer.support": "Destek",
      "hero.eyebrow": "Her gün küçük alışkanlıklar",
      "hero.title": "Kim olmak<br>istersiniz?",
      "hero.lead": "Dayling, olmak istediğiniz kişiye uyan küçük alışkanlıklar kurmanıza yardım eder. Her tekrar bir oydur; kaçan bir gün ise bırakmak için değil, yeniden başlamak için bir nedendir.",
      "hero.soon": "Yakında App Store ve Google Play'de",
      "feature.small.title": "Yapılabilecek kadar küçük",
      "feature.small.body": "Her alışkanlığın iki dakikalık bir sürümü, bir zamanı ve bir yeri vardır. Zor bir günde küçük sürüm de sayılır.",
      "feature.recover.title": "Yeniden yola",
      "feature.recover.body": "Bir gün mü kaçtı? Dayling, ikincisi olmadan dönmenize yardım eder. İzin günleri ve aralar planın parçasıdır.",
      "feature.private.title": "Hesap yok",
      "feature.private.body": "Alışkanlıklarınız cihazınızda kalır. Reklam yoktur; cihazdan yalnızca bir partnerle paylaştığınız alışkanlık çıkar.",
      "offers.title": "Dayling neler sunar",
      "offers.1": "Seçtiğiniz kimliklere bağlı, kurulacak ve bırakılacak alışkanlıklar.",
      "offers.2": "Sessiz saatli hatırlatmalar, ana ekran widget'ları ve saat uygulamaları.",
      "offers.3": "Isı haritası, iki dakikalık haftalık değerlendirme ve gününüz için puan kartı.",
      "offers.4": "Yalnızca paylaştığınız alışkanlığı gören bir arkadaşla sözleşme.",
      "offers.5": "En fazla 5 etkin alışkanlıkla ücretsiz. İsteğe bağlı Dayling Pro (aylık, ücretsiz denemeli yıllık veya ömür boyu) sınırsız alışkanlık, tüm geçmiş, alışkanlık teşhisi ve tüm widget'ları ekler.",
      "legal.title": "Yasal"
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
