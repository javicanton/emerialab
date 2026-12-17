/* ─────────────────────────────────────────────────────────────────────
   Hoja de presentación Emeria LAB × UNIR (briefing.html)
   Lo que cambia con el tiempo está en BRIEFING: edita solo este bloque.
   ───────────────────────────────────────────────────────────────────── */

const BRIEFING = {
  /* Web de Emeria LAB: enlace y QR del pie. */
  web: "https://javicanton.github.io/emerialab/",

  /* Ejemplo de video-abstract.
     embed: URL de inserción para verlo en pantalla (por ejemplo
            https://www.youtube-nocookie.com/embed/ID o https://player.vimeo.com/video/ID).
            Vacío: se muestra el hueco reservado.
     qr:    adónde lleva el QR del PDF. Mientras no haya ejemplo, apunta al
            showroom de la web y se marca como provisional.
     qrIsTemporary: pon false cuando el QR ya lleve al vídeo definitivo. */
  video: {
    embed: "",
    qr: "https://javicanton.github.io/emerialab/#showroom",
    qrIsTemporary: true
  },

  /* Correo de contacto. Vacío: «Escríbenos a cualquiera del equipo». */
  email: ""
};

(function () {
  "use strict";

  /* QR en SVG, nítido a cualquier tamaño de impresión. */
  function drawQr(el, text) {
    if (!el || typeof qrcode !== "function") return;
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    el.title = text;
  }

  drawQr(document.getElementById("webQr"), BRIEFING.web);
  drawQr(document.getElementById("videoQr"), BRIEFING.video.qr);

  const note = document.getElementById("videoQrNote");
  if (note) {
    note.textContent = BRIEFING.video.qrIsTemporary ? "QR provisional" : "";
    note.hidden = !BRIEFING.video.qrIsTemporary;
  }

  /* Vídeo de ejemplo en pantalla, si ya existe. */
  if (BRIEFING.video.embed) {
    const screen = document.getElementById("videoScreen");
    const frame = document.createElement("iframe");
    frame.src = BRIEFING.video.embed;
    frame.title = "Ejemplo de video-abstract";
    frame.loading = "lazy";
    frame.allow = "accelerometer; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    screen.replaceChildren(frame);
  }

  /* Contacto. */
  if (BRIEFING.email) {
    const line = document.getElementById("contactLine");
    const a = document.createElement("a");
    a.href = "mailto:" + BRIEFING.email;
    a.textContent = BRIEFING.email;
    line.replaceChildren("Escríbenos a ", a);
  }

  /* Web del pie. */
  const webLink = document.getElementById("webLink");
  if (webLink) {
    webLink.href = BRIEFING.web;
    webLink.textContent = BRIEFING.web.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }

  /* Escala las visualizaciones insertadas al ancho de su caja. */
  document.querySelectorAll(".media-scaled").forEach(function (box) {
    const frame = box.querySelector("iframe");
    const baseW = Number(frame.getAttribute("width")) || 1100;
    const fit = function () {
      frame.style.transform = "scale(" + box.clientWidth / baseW + ")";
    };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(box);
  });

  /* Selector de variante de color (solo pantalla; el PDF sale en la elegida). */
  const root = document.documentElement;
  const choices = document.querySelectorAll("[data-theme-choice]");
  function setTheme(t) {
    root.dataset.theme = t;
    choices.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === t));
    });
    try { localStorage.setItem("briefing-color", t); } catch (e) { /* sin almacenamiento */ }
    try {
      const url = new URL(location.href);
      if (t === "campus") url.searchParams.delete("color");
      else url.searchParams.set("color", t);
      history.replaceState(null, "", url);
    } catch (e) { /* sin history */ }
  }
  choices.forEach(function (btn) {
    btn.addEventListener("click", function () { setTheme(btn.dataset.themeChoice); });
  });
  setTheme(root.dataset.theme || "campus");

  document.getElementById("printBtn").addEventListener("click", function () {
    window.print();
  });
})();
