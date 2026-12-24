// @ts-nocheck
"use client";
/* CartDrawer from Okkernoot, https://okkernoot.dev/lib/#/c/CartDrawer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CartDrawer.css";

export function CartDrawer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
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
  }), []);
  return (
    <div className="okk" data-okk="CartDrawer" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(600px, 100vh)", overflow: "hidden", background: "var(--surface-sunk)" }}
      >
        <div style={{ padding: "28px", maxWidth: "520px" }}>
          <div className="cf-title" style={{ fontSize: "32px", lineHeight: "38px" }}>Oak chair</div>
          <p className="cf-sub" style={{ marginTop: "6px" }}>$289</p>
          <button
            data-part="open-bag"
            className="cf-btn cf-btn--primary"
            type="button"
            id="cdo"
            style={{ marginTop: "16px" }}
          >
            Open bag
          </button>
        </div>
        <div className="cf-cart__scrim" id="cdm" />
        <aside className="cf-cart" aria-label="Bag">
          <div className="cf-cart__h">
            <div className="cf-h2">Bag</div>
            <button
              data-part="close"
              className="cf-ib"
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
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="cf-cart__ship" id="cds" />
          <div className="cf-cart__list" id="cdl" />
          <div className="cf-cart__foot">
            <div className="cf-cart__sum">Total<b id="cdt" /></div>
            <button
              data-part="check-out"
              className="cf-btn cf-btn--primary"
              type="button"
              data-do="busy:To payment"
            >
              Check out
            </button>
            <small>Shipping $4.95, free from $400. Return within 30 days.</small>
          </div>
        </aside>
      </div>
    </div>
  );
}
