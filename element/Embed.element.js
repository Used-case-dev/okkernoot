/* Embed from Okkernoot, https://okkernoot.dev/lib/#/c/Embed. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Embed.css");

const HTML = `
  <div class="x-em" id="x-em">
    <div class="x-em__i">
      <span class="l" style="display:grid"></span>
      <input data-part="paste-link" placeholder="Paste a link" aria-label="Paste a link" spellcheck="false">
      <div class="x-em__t" role="group" aria-label="Try one"></div>
    </div>
    <div class="o" aria-live="polite"></div>
  </div>
`;

customElements.define("okk-embed", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Embed";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#x-em"), i = w.querySelector("input"), l = w.querySelector(".l"), o = w.querySelector(".o"), t = w.querySelector(".x-em__t"), tm, cur = "", B = "https://okkernoot.dev/lib/media/brands-color/", link = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1"/><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/></svg>', open = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
        L = [["spotify", "https://open.spotify.com/album/dunes", /spotify\./], ["figma", "https://figma.com/design/front-page", /figma\./], ["googledrive", "https://drive.google.com/file/opening-night", /(drive|docs)\.google\./]];
      L.forEach(function (x) { var b = document.createElement("button"); b.dataset.part = "try-link"; b.type = "button"; b.setAttribute("aria-label", "Try a link from " + (x[0] === "googledrive" ? "Google Drive" : x[0][0].toUpperCase() + x[0].slice(1))); b.innerHTML = '<img src="' + B + x[0] + '.svg" alt="">'; b.onclick = function () { i.value = x[1]; look(); }; t.append(b); });
      /* The link says where it comes from, so the right card opens by itself. */
      function look() {
        var v = i.value.trim(), h = L.find(function (x) { return x[2].test(v); }), k = h ? h[0] : /^https?:\/\/\S+\.\S+/.test(v) ? "web" : ""; if (k === cur) return; cur = k; clearInterval(tm); l.innerHTML = h ? '<img src="' + B + k + '.svg" alt="">' : link; if (!k) { o.innerHTML = ""; return; }
        if (k === "spotify") { o.innerHTML = '<div class="x-em__c"><div class="x-em__s"><img src="https://okkernoot.dev/lib/media/covers/dunes.jpg" alt=""><span><b>Dunes</b>Marla Quist<i style="--p:0%"></i></span><button data-part=play type="button" aria-label="Play"></button></div></div>'; var p = 22, on = false, b = o.querySelector("button"), e = o.querySelector("i"); function put() { b.setAttribute("aria-label", on ? "Pause" : "Play"); b.innerHTML = on ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6.500" y="5" width="4" height="14" rx="1.300"/><rect x="13.500" y="5" width="4" height="14" rx="1.300"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8.500 5.600v12.800c0 .9 1 1.400 1.700.900l9.300-6.400c.6-.4.6-1.400 0-1.800l-9.300-6.400c-.7-.5-1.700 0-1.700.9Z"/></svg>'; e.style.setProperty("--p", p + "%"); } b.onclick = function () { on = !on; clearInterval(tm); if (on) tm = repeat(function () { p = (p + .12) % 100; e.style.setProperty("--p", p + "%"); }, 60); put(); }; put(); return; }
        var X = { figma: ["home-living", "Front page, spring", "Changed by Lina, an hour ago"], googledrive: ["table", "Opening night.jpg", "4 MB, shared with six people"], web: ["dune-house", v.replace(/^https?:\/\/(www\.)?/, "").split("/")[0].replace(/[<>&"]/g, ""), "A page on the web"] }[k]; o.innerHTML = '<div class="x-em__c"><img src="https://okkernoot.dev/lib/media/photos/' + X[0] + '.jpg" alt=""><div class="x-em__b"><span><b>' + X[1] + "</b>" + X[2] + '</span><button data-part=open type="button" aria-label="Open it" title="Open it">' + open + "</button></div></div>";
      }
      i.oninput = look; i.value = L[1][1]; look();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
