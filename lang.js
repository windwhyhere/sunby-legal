(function () {
  const params = new URLSearchParams(location.search);
  const saved = params.get("lang") || localStorage.getItem("sunby_lang") || (navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  function apply(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem("sunby_lang", lang);
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.textContent = lang === "zh" ? "English" : "简体中文";
    });
  }
  apply(saved === "zh" ? "zh" : "en");
  window.toggleSunbyLang = function () {
    const cur = document.documentElement.getAttribute("data-lang") || "en";
    apply(cur === "zh" ? "en" : "zh");
  };
})();
