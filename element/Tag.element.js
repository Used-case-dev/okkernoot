/* Tag from Okkernoot, https://okkernoot.dev/lib/#/c/Tag. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Tag.css");

const HTML = `
  <div class="x-tg" id="x-tg">
    <span>State, tap it</span>
    <div>
      <button data-part="option" class="x-tg__t" type="button" data-state>
        <i></i>
        <span class="x-tg__w"></span>
      </button>
    </div>
    <span>Who</span>
    <div><span class="x-tg__t"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">Emma</span><span class="x-tg__t"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="">Arjun</span></div>
    <span>Filter</span>
    <div data-f>
      <button data-part="option" class="x-tg__t" type="button" aria-pressed="true">Design <em>12</em></button>
      <button data-part="option" class="x-tg__t" type="button" aria-pressed="false">Website <em>4</em></button>
      <button data-part="option" class="x-tg__t" type="button" aria-pressed="false">Photos <em>31</em></button>
    </div>
    <span>To take away</span>
    <div data-x></div>
  </div>
`;

customElements.define("okk-tag", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Tag";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-tg"), S = [["Not started", ""], ["Doing", "#2d6be0"], ["Waiting for Emma", "#d98a1c"], ["Done", "#2f8f5b"]], at = 0, b = w.querySelector("[data-state]"), h = b.querySelector(".x-tg__w"), d = b.querySelector("i"), X = ["Bread", "Coffee", "Outside", "Open day"], x = w.querySelector("[data-x]");
      function put() { h.innerHTML = '<span class="in">' + S[at][0] + "</span>"; d.style.setProperty("--c", S[at][1] || "var(--ink-faint)"); h.style.width = h.firstElementChild.offsetWidth + "px"; b.setAttribute("aria-label", "State: " + S[at][0] + ". Tap for the next one"); }
      b.onclick = function () { at = (at + 1) % S.length; put(); }; put(); if (document.fonts) document.fonts.ready.then(put);
      w.querySelector("[data-f]").onclick = function (e) { var t = e.target.closest("button"); if (t) t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") !== "true"); };
      function fill() { x.innerHTML = X.map(function (t) { return '<span class="x-tg__t">' + t + '<button data-part=take-away class="x" type="button" aria-label="Take away ' + t + '"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>'; }).join(""); }
      x.onclick = function (e) { var t = e.target.closest(".x"); if (!t) return; var p = t.parentElement; p.classList.add("off"); setTimeout(function () { p.remove(); if (!x.children.length) { x.innerHTML = '<button data-part=option class="x-tg__t" type="button">Put them back</button>'; x.firstElementChild.onclick = fill; } }, 260); }; fill();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
