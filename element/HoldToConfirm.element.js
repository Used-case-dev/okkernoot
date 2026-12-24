/* HoldToConfirm from Okkernoot, https://okkernoot.dev/lib/#/c/HoldToConfirm. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "HoldToConfirm.css");

const HTML = `
  <div class="cf-mid" style="min-height: 340px">
    <div style="display: grid; gap: 18px; justify-items: center">
      <div class="cf-holdc" data-ic="trash" data-l="Delete project" data-ok="Deleted"></div>
      <div class="cf-holdc" data-ic="globe" data-l="Hold to publish" data-ok="Live" style="--c: var(--action)"></div>
    </div>
  </div>
`;

customElements.define("okk-hold-to-confirm", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "HoldToConfirm";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      var I = {
          trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
          globe:
            '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.6 2.4 3.6 5 3.6 8s-1 5.600-3.600 8c-2.600-2.400-3.600-5-3.600-8s1-5.600 3.600-8z"/>',
          check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
        },
        S = function (k) {
          return (
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            I[k] +
            "</svg>"
          );
        };
      queryAll(".cf-holdc").forEach(function (w) {
        var d = w.dataset,
          tm;
        function rest(anim) {
          clearTimeout(tm);
          w.classList.remove("is-done");
          w.classList.toggle("is-in", !!anim);
          w.innerHTML =
            '<button data-part=hold class="cf-holdc__b" type="button" aria-label="' +
            d.l +
            ', hold to confirm">' +
            S(d.ic) +
            d.l +
            '<i aria-hidden="true">' +
            S(d.ic) +
            d.l +
            "</i></button>";
          var b = w.firstElementChild,
            p = 0,
            on = false,
            last = 0,
            raf = 0;
          function step(t) {
            var dt = Math.min(40, t - (last || t));
            last = t;
            p = Math.max(0, Math.min(1, p + (on ? dt / 1100 : -dt / 260)));
            b.style.setProperty("--p", p);
            if (p >= 1) return done();
            raf = on || p > 0 ? requestAnimationFrame(step) : 0;
            if (!raf) last = 0;
          }
          function go(v) {
            on = v;
            if (!raf) {
              last = 0;
              raf = requestAnimationFrame(step);
            }
          }
          b.addEventListener("pointerdown", function (e) {
            if (e.button) return;
            b.setPointerCapture(e.pointerId);
            go(true);
          });
          ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) {
            b.addEventListener(n, function () {
              go(false);
            });
          });
          b.addEventListener("contextmenu", function (e) {
            e.preventDefault();
          });
          b.addEventListener("keydown", function (e) {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              go(true);
            }
          });
          b.addEventListener("keyup", function () {
            go(false);
          });
        }
        function done() {
          w.classList.remove("is-in");
          w.classList.add("is-done");
          w.innerHTML =
            '<span class="cf-holdc__b" role="status">' +
            S("check") +
            d.ok +
            '</span><button data-part=undo class="cf-holdc__u" type="button"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7.500" pathLength="1"/><circle cx="10" cy="10" r="7.500" pathLength="1"/></svg>Undo</button>';
          w.lastElementChild.onclick = function () {
            rest(true);
            w.firstElementChild.focus();
          };
          tm = setTimeout(rest, 4000, true);
        }
        rest();
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
