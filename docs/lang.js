// Troca de idioma (inglês / português): lembra a escolha; na 1ª visita segue o idioma do navegador.
(function () {
  var saved = localStorage.getItem("bp-lang");
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en");
  function apply(l) {
    document.body.classList.toggle("pt", l === "pt");
    document.documentElement.lang = l === "pt" ? "pt-BR" : "en";
    document.querySelectorAll(".langs button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); });
    document.querySelectorAll("video[data-en]").forEach(function (v) {
      var src = v.dataset[l];
      if (v.getAttribute("src") !== src) { v.setAttribute("src", src); v.load(); }
    });
    document.querySelectorAll("img[data-en]").forEach(function (i) { i.src = i.dataset[l]; });
  }
  window.setLang = function (l) { localStorage.setItem("bp-lang", l); apply(l); };
  document.addEventListener("DOMContentLoaded", function () { apply(lang); });
})();
