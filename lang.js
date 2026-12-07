/* Chausima's words in English, Hindi, Gujarati and Bhojpuri. The language follows the person's choice
   (kept in this browser), else their device's language, else English. Elements with data-t="key" get
   their text; data-tp="key" sets a placeholder; data-ta="key" sets an aria-label. */
(function () {
  "use strict";
  var S = {
    en: {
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
