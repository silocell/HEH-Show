/* Chausima's words in English, Hindi, Gujarati and Bhojpuri. The language follows the person's choice
   (kept in this browser), else their device's language, else English. Elements with data-t="key" get
   their text; data-tp="key" sets a placeholder; data-ta="key" sets an aria-label. */
(function () {
  "use strict";
  var S = {
    en: {
      openApp: "Open", calculator: "Calculator", timeNow: "The time now", dictionary: "Dictionary", wind: "wind {n} km/h", today2: "Today", cmdTitle: "Go anywhere", cmdPh: "Type an app or something to do…", cmdSearch: "Search the web", cmdLang: "Language", cmdClear: "Clear recent searches", cmdWeb: "Search for “{q}”", tabs: "Main", tabHome: "Home", tabApps: "Apps",
      morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening", h1a: "Find it, write it,", h1b: "share it.", sub: "Search our own index, videos and Wikipedia side by side. Mail, the Suite and Design open with the same Chausima Account.", today: "Today on Chausima", stamp: "New · Spire OS", osReady: "Spire OS is ready to download", osReadySub: "Free · {s} GB · runs Windows games and Android apps", osBuilding: "Spire OS is being built", osEta: "Ready around {t}", osAbout: "Our own free operating system", popularCtube: "Popular on CTube", mailNew: "Photos and files in Mail", mailNewSub: "Attach up to 40 MB to any email", open: "Open", safeH1a: "Search safely,", safeH1b: "learn anything.", appMail: "Your @chausima.com email", appSuite: "Write, Grid, Present", appDesign: "Make anything", appHWLAI: "Ask and learn", appSend: "Send big files", appBoard: "Draw together", appSKCode: "Make games", appCTube: "Watch and learn", appHWLBrowser: "Our web browser", appLaunchpad: "Homework Launchpad", appaccount: "Settings and safety",
      langName: "English", language: "Language", about: "About", signin: "Sign in", account: "Account",
      searchWeb: "Search the web", search: "Search", aiMode: "AI Mode",
      hint: "Results from Chausima Search, Wikipedia and videos.", safeLink: "Safe Search for children",
      explained: "Want an explained answer?", askAi: "Ask in AI Mode", searching: "Searching…",
      results: "Results for “{q}”", nothing: "Nothing found for “{q}”. Try different words, or ask in AI Mode.",
      fromWeb: "From the web", videos: "Videos", wikipedia: "Wikipedia",
      aboutChausima: "About Chausima", chausimaAccount: "Chausima Account", code: "Code",
      madeBy: "Chausima Systems, part of HWL Systems",
      safeTitle: "Safe Search", searchSafely: "Search safely",
      safeHint: "Results only come from websites we've checked for children: learning sites, museums and more.",
      goTo: "Go to {h}", addTitle: "Know a website about this?", addHint: "Add it, and Chausima Search will read it within a few hours.", addBtn: "Add website", addPh: "example.com", added: "Thanks! {h} will show up in Chausima Search within a few hours.", addFail: "That website couldn't be added: {e}",
      backOpen: "Back to Chausima Search", apps: "Chausima apps"
    },
    hi: {
      openApp: "खोलें", calculator: "कैलकुलेटर", timeNow: "अभी का समय", dictionary: "शब्दकोश", today2: "आज", cmdTitle: "कहीं भी जाएँ", cmdPh: "कोई ऐप या काम लिखें…", cmdSearch: "वेब पर खोजें", cmdLang: "भाषा", cmdClear: "हाल की खोजें मिटाएँ", tabHome: "होम", tabApps: "ऐप्स",
      morning: "सुप्रभात", afternoon: "नमस्कार", evening: "शुभ संध्या", h1a: "खोजिए, लिखिए,", h1b: "साझा कीजिए।", sub: "हमारी अपनी खोज, वीडियो और विकिपीडिया साथ-साथ। मेल, सुइट और डिज़ाइन एक ही चौसिमा खाते से खुलते हैं।", today: "आज चौसिमा पर", stamp: "नया · Spire OS", osReady: "Spire OS डाउनलोड के लिए तैयार है", osBuilding: "Spire OS बन रहा है", osEta: "लगभग {t} तक तैयार", popularCtube: "CTube पर लोकप्रिय", mailNew: "मेल में फ़ोटो और फ़ाइलें", mailNewSub: "किसी भी ईमेल में 40 MB तक जोड़ें", open: "खोलें", safeH1a: "सुरक्षित खोजिए,", safeH1b: "कुछ भी सीखिए।",
      langName: "हिन्दी", language: "भाषा", about: "परिचय", signin: "साइन इन करें", account: "खाता",
      searchWeb: "वेब पर खोजें", search: "खोजें", aiMode: "AI मोड",
      hint: "नतीजे चौसिमा सर्च, विकिपीडिया और वीडियो से आते हैं।", safeLink: "बच्चों के लिए सेफ़ सर्च",
      explained: "समझाकर जवाब चाहिए?", askAi: "AI मोड में पूछें", searching: "खोज रहे हैं…",
      results: "“{q}” के नतीजे", nothing: "“{q}” के लिए कुछ नहीं मिला। दूसरे शब्द आज़माएँ, या AI मोड में पूछें।",
      fromWeb: "वेब से", videos: "वीडियो", wikipedia: "विकिपीडिया",
      aboutChausima: "चौसिमा के बारे में", chausimaAccount: "चौसिमा खाता", code: "कोड",
      madeBy: "चौसिमा सिस्टम्स, एचडब्ल्यूएल सिस्टम्स का हिस्सा",
      safeTitle: "सेफ़ सर्च", searchSafely: "सुरक्षित रूप से खोजें",
      safeHint: "नतीजे सिर्फ़ उन वेबसाइटों से आते हैं जिन्हें हमने बच्चों के लिए जाँचा है: पढ़ाई की साइटें, संग्रहालय और भी बहुत कुछ।",
      goTo: "{h} पर जाएँ", addTitle: "इसके बारे में कोई वेबसाइट पता है?", addHint: "उसे जोड़ें, चौसिमा सर्च कुछ घंटों में उसे पढ़ लेगा।", addBtn: "वेबसाइट जोड़ें", addPh: "example.com", added: "धन्यवाद! {h} कुछ घंटों में चौसिमा सर्च में दिखने लगेगी।", addFail: "यह वेबसाइट नहीं जुड़ पाई: {e}",
      backOpen: "चौसिमा सर्च पर वापस", apps: "चौसिमा ऐप्स"
    },
    gu: {
      openApp: "ખોલો", calculator: "કેલ્ક્યુલેટર", timeNow: "હમણાંનો સમય", dictionary: "શબ્દકોશ", today2: "આજે", cmdTitle: "ક્યાંય પણ જાઓ", cmdPh: "કોઈ ઍપ અથવા કામ લખો…", cmdSearch: "વેબ પર શોધો", cmdLang: "ભાષા", cmdClear: "તાજેતરની શોધ ભૂંસો", tabHome: "હોમ", tabApps: "ઍપ્સ",
      morning: "સુપ્રભાત", afternoon: "નમસ્તે", evening: "શુભ સાંજ", h1a: "શોધો, લખો,", h1b: "શેર કરો.", sub: "અમારી પોતાની શોધ, વિડિયો અને વિકિપીડિયા સાથે-સાથે. મેઇલ, સ્યુટ અને ડિઝાઇન એક જ ચૌસિમા ખાતાથી ખૂલે છે.", today: "આજે ચૌસિમા પર", stamp: "નવું · Spire OS", osReady: "Spire OS ડાઉનલોડ માટે તૈયાર છે", osBuilding: "Spire OS બની રહ્યું છે", osEta: "લગભગ {t} સુધીમાં તૈયાર", popularCtube: "CTube પર લોકપ્રિય", mailNew: "મેઇલમાં ફોટા અને ફાઇલો", mailNewSub: "કોઈપણ ઇમેઇલમાં 40 MB સુધી જોડો", open: "ખોલો", safeH1a: "સુરક્ષિત રીતે શોધો,", safeH1b: "કંઈ પણ શીખો.",
      langName: "ગુજરાતી", language: "ભાષા", about: "અમારા વિશે", signin: "સાઇન ઇન કરો", account: "એકાઉન્ટ",
      searchWeb: "વેબ પર શોધો", search: "શોધો", aiMode: "AI મોડ",
      hint: "પરિણામો ચૌસિમા સર્ચ, વિકિપીડિયા અને વીડિયોમાંથી આવે છે.", safeLink: "બાળકો માટે સેફ સર્ચ",
      explained: "સમજાવેલો જવાબ જોઈએ છે?", askAi: "AI મોડમાં પૂછો", searching: "શોધી રહ્યા છીએ…",
      results: "“{q}” માટેનાં પરિણામો", nothing: "“{q}” માટે કંઈ મળ્યું નહીં. બીજા શબ્દો અજમાવો, અથવા AI મોડમાં પૂછો.",
      fromWeb: "વેબ પરથી", videos: "વીડિયો", wikipedia: "વિકિપીડિયા",
      aboutChausima: "ચૌસિમા વિશે", chausimaAccount: "ચૌસિમા એકાઉન્ટ", code: "કોડ",
      madeBy: "ચૌસિમા સિસ્ટમ્સ, એચડબલ્યુએલ સિસ્ટમ્સનો ભાગ",
      safeTitle: "સેફ સર્ચ", searchSafely: "સુરક્ષિત રીતે શોધો",
      safeHint: "પરિણામો ફક્ત એવી વેબસાઇટ્સમાંથી આવે છે જે અમે બાળકો માટે તપાસી છે: ભણતરની સાઇટ્સ, મ્યુઝિયમ અને ઘણું બધું.",
      goTo: "{h} પર જાઓ", addTitle: "આ વિશે કોઈ વેબસાઇટ ખબર છે?", addHint: "તેને ઉમેરો, ચૌસિમા સર્ચ થોડા કલાકોમાં તેને વાંચી લેશે.", addBtn: "વેબસાઇટ ઉમેરો", addPh: "example.com", added: "આભાર! {h} થોડા કલાકોમાં ચૌસિમા સર્ચમાં દેખાશે.", addFail: "આ વેબસાઇટ ઉમેરી શકાઈ નહીં: {e}",
      backOpen: "ચૌસિમા સર્ચ પર પાછા જાઓ", apps: "ચૌસિમા ઍપ્સ"
    },
    bho: {
      openApp: "खोलीं", calculator: "कैलकुलेटर", timeNow: "अभी के समय", dictionary: "शब्दकोश", today2: "आज", cmdTitle: "कहीं जाईं", cmdPh: "कवनो ऐप भा काम लिखीं…", cmdSearch: "वेब पर खोजीं", cmdLang: "भाषा", cmdClear: "हाल के खोज मिटाईं", tabHome: "होम", tabApps: "ऐप्स",
      morning: "सुप्रभात", afternoon: "प्रणाम", evening: "शुभ सांझ", h1a: "खोजीं, लिखीं,", h1b: "बाँटीं।", sub: "हमनी के आपन खोज, वीडियो आ विकिपीडिया एके साथे। मेल, सुइट आ डिज़ाइन एके चौसिमा खाता से खुलेला।", today: "आज चौसिमा पर", stamp: "नया · Spire OS", osReady: "Spire OS डाउनलोड खातिर तइयार बा", osBuilding: "Spire OS बन रहल बा", osEta: "करीब {t} ले तइयार", popularCtube: "CTube पर लोकप्रिय", mailNew: "मेल में फोटो आ फाइल", mailNewSub: "कवनो ईमेल में 40 MB ले जोड़ीं", open: "खोलीं", safeH1a: "सुरक्षित खोजीं,", safeH1b: "कुछुओ सीखीं।",
      langName: "भोजपुरी", language: "भाषा", about: "परिचय", signin: "साइन इन करीं", account: "खाता",
      searchWeb: "वेब पर खोजीं", search: "खोजीं", aiMode: "AI मोड",
      hint: "नतीजा चौसिमा सर्च, विकिपीडिया आ वीडियो से आवेला।", safeLink: "लइकन खातिर सेफ़ सर्च",
      explained: "समझा के जवाब चाहीं?", askAi: "AI मोड में पूछीं", searching: "खोजल जा रहल बा…",
      results: "“{q}” के नतीजा", nothing: "“{q}” खातिर कुछ ना मिलल। दोसर शब्द आजमाईं, भा AI मोड में पूछीं।",
      fromWeb: "वेब से", videos: "वीडियो", wikipedia: "विकिपीडिया",
      aboutChausima: "चौसिमा के बारे में", chausimaAccount: "चौसिमा खाता", code: "कोड",
      madeBy: "चौसिमा सिस्टम्स, एचडब्ल्यूएल सिस्टम्स के हिस्सा",
      safeTitle: "सेफ़ सर्च", searchSafely: "सुरक्षित तरीका से खोजीं",
      safeHint: "नतीजा खाली ओह वेबसाइटन से आवेला जेकरा के हमनी के लइकन खातिर जाँचले बानी: पढ़ाई के साइट, संग्रहालय आ बहुत कुछ।",
      goTo: "{h} पर जाईं", addTitle: "एकरा बारे में कवनो वेबसाइट मालूम बा?", addHint: "ओकरा के जोड़ीं, चौसिमा सर्च कुछ घंटा में ओकरा के पढ़ ली।", addBtn: "वेबसाइट जोड़ीं", addPh: "example.com", added: "धन्यवाद! {h} कुछ घंटा में चौसिमा सर्च में लउके लागी।", addFail: "ई वेबसाइट ना जुड़ पावल: {e}",
      backOpen: "चौसिमा सर्च पर लवटीं", apps: "चौसिमा ऐप्स"
    }
  };
  // The name in each script (the logo's wordmark and the page title)
  var NAME = { en: "chausima", hi: "चौसिमा", bho: "चौसिमा", gu: "ચૌસિમા" };
  // Which Wikipedia to search for each language (Bhojpuri Wikipedia's code is "bh")
  var WIKI = { en: "en", hi: "hi", gu: "gu", bho: "bh" };

  function pick() {
    var c = null;
    try { c = localStorage.getItem("chz.lang"); } catch (e) {}
    if (c && S[c]) return c;
    var nav = (navigator.languages || [navigator.language || "en"]).map(function (l) { return String(l).toLowerCase(); });
    for (var i = 0; i < nav.length; i++) {
      var base = nav[i].split("-")[0];
      if (S[base]) return base;
    }
    return "en";
  }
  var lang = pick();

  function t(key, vars) {
    var s = (S[lang] && S[lang][key]) || S.en[key] || key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang === "en" ? "en-GB" : lang;
    root.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    root.querySelectorAll("[data-tp]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-tp")); });
    root.querySelectorAll("[data-ta]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-ta"))); });
    // the wordmark: English keeps its letter-by-letter animation; Devanagari and Gujarati are one word
    // (their letters join, so they can't be split)
    root.querySelectorAll(".word").forEach(function (w) {
      if (!w.dataset.latin) w.dataset.latin = w.innerHTML;
      if (lang === "en") { w.innerHTML = w.dataset.latin; w.classList.remove("script"); }
      else { w.innerHTML = '<span class="whole">' + NAME[lang] + "</span>"; w.classList.add("script"); }
      w.setAttribute("aria-label", NAME[lang] || NAME.en);
    });
  }
  function set(l) {
    if (!S[l]) return;
    lang = l;
    try { localStorage.setItem("chz.lang", l); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent("chz-lang", { detail: l }));
  }
  /* a <select> for every element marked data-lang-picker */
  function pickers() {
    document.querySelectorAll("[data-lang-picker]").forEach(function (box) {
      var sel = document.createElement("select");
      sel.className = "langsel";
      sel.setAttribute("aria-label", t("language"));
      Object.keys(S).forEach(function (k) {
        var o = document.createElement("option"); o.value = k; o.textContent = S[k].langName; o.lang = k;
        if (k === lang) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () { set(sel.value); sel.setAttribute("aria-label", t("language")); });
      box.appendChild(sel);
    });
  }
  window.ChzLang = { name: function () { return NAME[lang] || NAME.en; }, t: t, apply: apply, set: set, get lang() { return lang; }, wiki: function () { return WIKI[lang] || "en"; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { pickers(); apply(); });
  else { pickers(); apply(); }
})();
