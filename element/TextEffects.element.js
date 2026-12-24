/* TextEffects from Okkernoot, https://okkernoot.dev/lib/#/c/TextEffects. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TextEffects.css");

const HTML = `
  <div style="padding: 16px 28px; width: 100%; max-width: 680px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-fxrow">
      <span class="cf-meta">Shine</span>
      <span class="cf-shimmer" style="font: 400 15px/22px var(--font-sans)">Checking your schedule</span>
    </div>
    <div class="cf-fxrow">
      <span class="cf-meta">Switching</span>
      <span style="font: 400 22px/30px var(--font-sans); letter-spacing: -0.02em; color: var(--ink-strong)">A package for your <span class="cf-morphtext" id="fxm"><span class="on">yoga studio</span><span>online store</span><span>quote tool</span><span>calendar</span></span></span>
    </div>
    <div class="cf-fxrow">
      <span class="cf-meta">Typing</span>
      <span class="cf-typed" id="fxt" style="font: 400 15px/22px var(--font-sans); color: var(--ink-muted)"></span>
    </div>
    <div class="cf-fxrow">
      <span class="cf-meta">Wave</span>
      <span class="cf-wavetext" id="fxw" style="font: 400 15px/22px var(--font-sans); color: var(--ink-muted)">Connecting to your calendar</span>
    </div>
  </div>
`;

customElements.define("okk-text-effects", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TextEffects";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var m = query("#fxm").children,
        k = 0;
      repeat(function () {
        m[k].classList.remove("on");
        k = (k + 1) % m.length;
        m[k].classList.add("on");
      }, 2200);
      var t = query("#fxt"),
        S = ["Describe your app in one sentence", "A schedule for my yoga studio"],
        si = 0,
        ci = 0,
        del = false;
      (function type() {
        var s = S[si];
        t.textContent = s.slice(0, ci);
        if (!del && ci < s.length) {
          ci++;
          return setTimeout(type, 55);
        }
        if (!del) {
          del = true;
          return setTimeout(type, 1600);
        }
        if (ci > 0) {
          ci--;
          return setTimeout(type, 25);
        }
        del = false;
        si = (si + 1) % S.length;
        setTimeout(type, 400);
      })();
      var w = query("#fxw");
      w.innerHTML = w.textContent
        .split("")
        .map(function (c, i) {
          return c === " " ? " " : '<span style="animation-delay:' + i * 45 + 'ms">' + c + "</span>";
        })
        .join("");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
