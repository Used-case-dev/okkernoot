/* TextShimmer from Okkernoot, https://okkernoot.dev/lib/#/c/TextShimmer. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TextShimmer.css");

const HTML = `
  <div class="x-wp" id="x-wp">
    <p>A small <button data-part="photo" type="button" aria-expanded="false"><i><img src="https://okkernoot.dev/lib/media/photos/dune-house.jpg" alt=""></i>house in the dunes</button> with a <span style="white-space: nowrap"><button data-part="photo" type="button" aria-expanded="false"><i><img src="https://okkernoot.dev/lib/media/photos/table.jpg" alt=""></i>long table</button>,</span> <button data-part="photo" type="button" aria-expanded="false"><i><img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt=""></i>bread</button> at eight and a <button data-part="photo" type="button" aria-expanded="false"><i><img src="https://okkernoot.dev/lib/media/photos/bike-shop.jpg" alt=""></i>bike</button> by the door.</p>
  </div>
`;

customElements.define("okk-text-shimmer", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TextShimmer";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      /* The photo opens between the words and the sentence makes room for it. */
      var w = query("#x-wp"), p = w.firstElementChild, B = [].slice.call(w.querySelectorAll("button")), at = -1, t;
      function open(i) { at = i; p.classList.toggle("is-on", i >= 0); B.forEach(function (b, k) { b.setAttribute("aria-expanded", k === i); }); }
      function auto(ms) { clearTimeout(t); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; t = setTimeout(function () { open((at + 1) % B.length); auto(2600); }, ms); }
      B.forEach(function (b, i) { b.onpointerenter = function (e) { if (e.pointerType === "touch") return; clearTimeout(t); open(i); }; b.onfocus = function () { if (b.matches(":focus-visible")) { clearTimeout(t); open(i); } }; b.onclick = function () { clearTimeout(t); if (matchMedia("(pointer: coarse)").matches) open(at === i ? -1 : i); auto(6000); }; });
      p.onpointerleave = function (e) { if (e.pointerType !== "touch") auto(1800); }; auto(700);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
