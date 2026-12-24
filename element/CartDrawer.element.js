/* CartDrawer from Okkernoot, https://okkernoot.dev/lib/#/c/CartDrawer. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CartDrawer.css");

const HTML = `
  <div
    style="position: relative; min-height: max(600px, 100vh); overflow: hidden; background: var(--surface-sunk)"
  >
    <div style="padding: 28px; max-width: 520px">
      <div class="cf-title" style="font-size: 32px; line-height: 38px">Oak chair</div>
      <p class="cf-sub" style="margin-top: 6px">$289</p>
      <button
        data-part="open-bag"
        class="cf-btn cf-btn--primary"
        type="button"
        id="cdo"
        style="margin-top: 16px"
      >Open bag</button>
    </div>
    <div class="cf-cart__scrim" id="cdm"></div>
    <aside class="cf-cart" aria-label="Bag">
      <div class="cf-cart__h">
        <div class="cf-h2">Bag</div>
        <button
          data-part="close"
          class="cf-ib"
          type="button"
          data-tip="Close"
          data-tip-side="bottom"
          data-tip-align="end"
          aria-label="Close"
          id="cdc"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18"></path>
          </svg>
        </button>
      </div>
      <div class="cf-cart__ship" id="cds"></div>
      <div class="cf-cart__list" id="cdl"></div>
      <div class="cf-cart__foot">
        <div class="cf-cart__sum">Total<b id="cdt"></b></div>
        <button data-part="check-out" class="cf-btn cf-btn--primary" type="button" data-do="busy:To payment">Check out</button>
        <small>Shipping $4.95, free from $400. Return within 30 days.</small>
      </div>
    </aside>
  </div>
`;

customElements.define("okk-cart-drawer", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CartDrawer";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var I = [
          ["Oak chair", "Natural", "chair.jpg", 289, 1],
          ["Clay vase", "Sand", "vase.jpg", 64, 1],
          ["Potted plant", "Large", "plant.jpg", 38, 1],
        ],
        L = query("#cdl"),
        S = query("#cds"),
        T = query("#cdt"),
        FREE = 400;
      var M =
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
        P =
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>';
      function eur(n) {
        return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0 });
      }
      function draw() {
        L.innerHTML =
          I.map(function (x, i) {
            return (
              '<div class="cf-cartitem"><img src="https://okkernoot.dev/lib/media/products/' +
              x[2] +
              '" alt=""><div><b>' +
              x[0] +
              "<span>" +
              eur(x[3] * x[4]) +
              "</span></b><small>" +
              x[1] +
              '</small><div class="cf-cartitem__q"><div class="cf-stepper"><button data-part=less type="button" aria-label="Less" data-i="' +
              i +
              '" data-d="-1">' +
              M +
              "</button><span>" +
              x[4] +
              '</span><button data-part=more type="button" aria-label="More" data-i="' +
              i +
              '" data-d="1">' +
              P +
              '</button></div><button data-part=remove class="cf-btn cf-btn--text" type="button" style="font-weight:400;color:var(--ink-muted)" data-rm="' +
              i +
              '">Remove</button></div></div></div>'
            );
          }).join("") || '<p class="cf-item__s" style="padding:20px 0">Your bag is empty.</p>';
        var t = I.reduce(function (a, x) {
          return a + x[3] * x[4];
        }, 0);
        T.textContent = eur(t);
        var left = FREE - t;
        S.innerHTML =
          (left > 0 ? "Another " + eur(left) + " until free shipping" : "You get free shipping") +
          '<div class="cf-pbar__track"><i style="width:' +
          Math.min(100, (t / FREE) * 100) +
          '%"></i></div>';
      }
      L.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.rm) {
          I.splice(+b.dataset.rm, 1);
        } else if (b.dataset.d) {
          var x = I[+b.dataset.i];
          x[4] += +b.dataset.d;
          if (x[4] <= 0) I.splice(+b.dataset.i, 1);
        }
        draw();
      });
      draw();
      var c = query(".cf-cart"),
        m = query("#cdm"),
        o = query("#cdo"),
        x = query("#cdc");
      function set(v) {
        c.classList.toggle("is-shut", !v);
        m.classList.toggle("is-shut", !v);
        c.inert = !v;
        (v ? x : o).focus({ preventScroll: true });
      }
      x.onclick = m.onclick = function () {
        set(false);
      };
      o.onclick = function () {
        set(true);
      };
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape" && !c.inert) set(false);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
