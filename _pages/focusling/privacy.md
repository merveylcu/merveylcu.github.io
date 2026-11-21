---
layout: page
title: Privacy Policy
title_tr: Gizlilik Politikası
permalink: /focusling/privacy
comments: false
app: focusling
app_name: Focusling
icon: shield
icon_color: "#7C66D9"
subtitle: How Focusling handles your data.
subtitle_tr: Focusling verilerinizi nasıl işler?
---

<p data-i18n="privacy.intro">Focusling is built to work without collecting your personal data. This Privacy Policy explains what stays on your device, what the app stores, and which platform services are involved.</p>

<h2 data-i18n="privacy.section1">1. Who we are</h2>

<p data-i18n="privacy.who">Focusling is a pomodoro focus timer developed by Merve Pekyürek.</p>
<p data-i18n-html="privacy.contact">If you have any questions about this Privacy Policy, contact: <a href="mailto:focuslingapp@gmail.com">focuslingapp@gmail.com</a>.</p>

<h2 data-i18n="privacy.section2">2. Data we collect</h2>

<p data-i18n="privacy.none">We do not collect any personal data. Focusling has no account, no advertising and no analytics. We cannot see how you use the app. Something leaves your device only when you focus with friends (section 6), on iPhone to end the Live Activity on time (section 7), and when the app crashes (section 8), and then only what that needs.</p>

<h2 data-i18n="privacy.section3">3. Data stored on your device</h2>

<p data-i18n="privacy.localIntro">To work, Focusling stores the following only on your device:</p>

<ul>
  <li data-i18n="privacy.local1">Your focus sessions (start time, length, whether they were finished and whether they were with friends), which are used for your statistics and your ling's growth.</li>
  <li data-i18n="privacy.local2">Your tasks and their pomodoro estimates.</li>
  <li data-i18n="privacy.local3">Your settings, such as timer lengths, strict mode and app blocking.</li>
  <li data-i18n="privacy.local4">Your ling's wardrobe: the items you bought with seeds and the ones it wears.</li>
  <li data-i18n="privacy.local5">Whether Focusling Pro is active, so the app knows it right away when it starts.</li>
</ul>

<p data-i18n="privacy.localBody">This data is removed when you delete the app. It may be included in your device's own backups (iCloud, Google or Huawei) depending on your device settings.</p>

<h2 data-i18n="privacy.section4">4. Permissions</h2>

<ul>
  <li data-i18n="privacy.perm1">Notifications: to show the live countdown and to tell you when a session ends.</li>
  <li data-i18n="privacy.perm2">Exact alarms (Android): so the end-of-session alert arrives on time.</li>
  <li data-i18n="privacy.perm3">App blocking (optional; one app free, more with Pro): Screen Time on iPhone, and usage access plus "display over other apps" on Android. These are used only on your device to keep the apps you picked closed while you focus. The list of apps you pick is never sent anywhere.</li>
  <li data-i18n="privacy.perm4">Widgets and the Live Activity read the timer state from a storage area shared only with Focusling's own widgets.</li>
</ul>

<h2 data-i18n="privacy.sectionHealth">5. Apple Health and Health Connect</h2>

<p data-i18n="privacy.health1">If you turn on "Save to Apple Health" or "Save to Health Connect" in Settings, Focusling writes each focus session you complete as a mindfulness session (its start and end time) to Apple Health on iPhone or Health Connect on Android. It is off by default and asks for your permission first.</p>
<ul>
  <li data-i18n="privacy.health2">Focusling only writes mindful minutes. It does not read any health or fitness data.</li>
  <li data-i18n="privacy.health3">This data goes from Focusling to the health app on your device and is never sent to us or to anyone else. It is not used for advertising, sold or shared.</li>
  <li data-i18n="privacy.health4">Focusling's use of information from Health Connect follows the Health Connect Permissions policy, including its Limited Use requirements. Data from HealthKit is handled following Apple's HealthKit guidelines.</li>
  <li data-i18n="privacy.health5">You can turn this off in Focusling's Settings, take back the permission in the Health app (Sharing → Apps) or in Health Connect, and delete the saved minutes there.</li>
</ul>

<h2 data-i18n="privacy.sectionCoFocus">6. Focus with friends</h2>

<p data-i18n="privacy.cofocus1">If you open or join a room in "Focus with friends", the app connects to our room server, which runs on Cloudflare. The server receives only what the room needs:</p>
<ul>
  <li data-i18n="privacy.cofocus2">The room code and a random member ID that the app makes anew for every room. It does not identify you or your device.</li>
  <li data-i18n="privacy.cofocus3">Your ling's look (growth stage, color and accessory), the focus length, when the round starts and when someone leaves it.</li>
  <li data-i18n="privacy.cofocus4">A push notification token from Apple, Google or Huawei, so the room can tell you when a friend joins, the round starts, someone leaves or the round ends.</li>
</ul>
<p data-i18n="privacy.cofocus5">There are no names, accounts or messages. The others in the room see only the lings and their status, never your push token. A room and everything in it, including the push tokens, is deleted at most 2 hours after its last activity.</p>
<p data-i18n="privacy.cofocus6">Cloudflare processes your IP address to run the connection, and Apple (Apple Push Notification service), Google (Firebase Cloud Messaging) or, on Huawei phones without Google services, Huawei (HMS Push Kit) deliver the notifications, each under its own privacy policy. On Android, Firebase Cloud Messaging or HMS Push Kit starts only when you use a room, and Firebase Analytics is turned off. Nothing is used for advertising, sold or shared.</p>

<h2 data-i18n="privacy.sectionLiveActivity">7. Live Activity on iPhone</h2>

<p data-i18n="privacy.live1">On iPhone, the countdown on the Lock Screen and in the Dynamic Island is a Live Activity. iOS doesn't let a suspended app close it when a focus or break ends, so the app tells the same server (on Cloudflare) when the current session ends, and the server asks Apple to close the Live Activity at that moment. It receives only the Live Activity's push token from Apple, the session's end time and the card's final text without your task name.</p>
<p data-i18n="privacy.live2">Pausing, skipping or stopping cancels it. Nothing is kept after the session ends, and it isn't linked to you, used for advertising, sold or shared. You can turn off Live Activities for Focusling in the iPhone's Settings; the app then sends nothing.</p>

<h2 data-i18n="privacy.sectionCrash">8. Crash reports</h2>

<p data-i18n="privacy.crash1">If the app crashes, Focusling sends a crash report to Firebase Crashlytics (Google) so we can fix the bug. A report contains the technical details of the crash (where in the code it happened), the app version, the device model and operating system version, and a random installation identifier that Firebase creates for the app. It contains no name, account, task names or focus history.</p>
<p data-i18n="privacy.crash2">Crash reports are used only to fix crashes. They aren't linked to you, used for advertising, sold or shared, and Firebase keeps them for 90 days. Firebase Analytics is turned off.</p>

<h2 data-i18n="privacy.sectionWatch">9. Smartwatch</h2>

<p data-i18n="privacy.watch1">If you use the Focusling app on an Apple Watch or a Wear OS watch, your phone sends it the timer's state, your ling's picture and your session lengths, and the watch sends back the buttons you press and the lengths you set. This goes between your own devices through Apple's or Google's watch connection (the system services that link a watch to its phone); it is never sent to us.</p>
<p data-i18n="privacy.watch2">The watch keeps only the latest state, to show it in the app and on the watch face. Nothing is used for advertising, sold or shared, and removing the app from the watch deletes it.</p>

<h2 data-i18n="privacy.section5">10. Purchases</h2>

<p data-i18n="privacy.purchases1">Focusling Pro is sold through the App Store, Google Play and, on Huawei phones, AppGallery (Huawei In-App Purchases). Payment, billing and your purchase history are handled entirely by Apple, Google or Huawei under their own privacy policies; we never receive your payment details.</p>
<p data-i18n="privacy.purchases2">The app checks with the store on your device whether Pro is active. Google Play's and Huawei's billing services may process purchase and device information as described in their privacy policies.</p>

<h2 data-i18n="privacy.section6">11. Children</h2>

<p data-i18n="privacy.children">Focusling does not collect personal data from anyone, including children. In-app purchases are subject to the parental controls of the App Store, Google Play and AppGallery.</p>

<h2 data-i18n="privacy.section7">12. Your choices</h2>

<ul>
  <li data-i18n="privacy.choice1">You can turn off notifications, app blocking and saving to Apple Health or Health Connect in the app or in your device settings.</li>
  <li data-i18n="privacy.choice2">You can manage or cancel a Pro subscription in the App Store, Google Play or AppGallery.</li>
  <li data-i18n="privacy.choice4">You can leave a room at any time; turning off notifications for Focusling stops room alerts.</li>
  <li data-i18n="privacy.choice5">On iPhone, you can turn off Live Activities for Focusling in Settings.</li>
  <li data-i18n="privacy.choice3">You can delete all your Focusling data by deleting the app.</li>
</ul>

<h2 data-i18n="privacy.section8">13. Changes to this policy</h2>

<p data-i18n="privacy.changes">If Focusling's handling of data changes, we will update this page with a new effective date.</p>

<p><strong data-i18n="privacy.effectiveLabel">Effective date:</strong> <span data-i18n="privacy.effectiveDate">November 21, 2026</span></p>
