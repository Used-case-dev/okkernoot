/* EmojiGradient from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiGradient. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "EmojiGradient.css");

const HTML = `
  <div style="padding: 24px">
    <div class="cf-eg">
      <article class="cf-ec cf-ec--ember cf-ec--tall s7">
        <h3>Order today, at your door tomorrow</h3>
        <button
          data-part="see-delivery-times"
          class="cf-ec__go"
          type="button"
          aria-label="See the delivery times"
          data-tip="Delivery times"
          aria-pressed="false"
          data-em-press
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        </button>
        <img
          class="cf-em cf-em--br"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/delivery-van.webp"
          width="340"
          height="340"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <img
          class="cf-em cf-em--drift cf-em--p1"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/cardboard-box.webp"
          width="104"
          height="104"
          alt=""
          loading="lazy"
          draggable="false"
        >
      </article>
      <article class="cf-ec cf-ec--sky cf-ec--tall s5">
        <h3>Your week is ready</h3>
        <img
          class="cf-em cf-em--br"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/calendar.webp"
          width="250"
          height="250"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <img
          class="cf-em cf-em--drift cf-em--p2"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/alarm-clock.webp"
          width="96"
          height="96"
          alt=""
          loading="lazy"
          draggable="false"
        >
      </article>
      <article class="cf-ec cf-ec--rose cf-ec--mid s4">
        <img
          class="cf-em cf-em--c"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/gift.webp"
          width="190"
          height="190"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <h3>A present for your team</h3>
      </article>
      <article class="cf-ec cf-ec--sea cf-ec--mid s4">
        <img
          class="cf-em cf-em--c"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/headphones.webp"
          width="190"
          height="190"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <h3>Keep listening</h3>
      </article>
      <article class="cf-ec cf-ec--lime cf-ec--mid s4">
        <img
          class="cf-em cf-em--c"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/light-bulb.webp"
          width="190"
          height="190"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <h3>Green power at home</h3>
      </article>
    </div>
  </div>
`;

customElements.define("okk-emoji-gradient", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "EmojiGradient";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, () => {
      function wireEmoji(root) {
        function busy(btn, then) {
          if (btn.dataset.busy) return;
          var html = btn.innerHTML,
            w = btn.offsetWidth;
          btn.dataset.busy = "1";
          btn.style.minWidth = w + "px";
          btn.innerHTML = '<span class="cf-spin"></span>';
          setTimeout(function () {
            btn.innerHTML = html;
            btn.style.minWidth = "";
            delete btn.dataset.busy;
            then();
          }, 700);
        }
        function soft(change, els) {
          if (window.ContentFirst && window.ContentFirst.smooth) window.ContentFirst.smooth(change, els);
          else change();
        }
        function go(btn) {
          var card = btn.closest("[data-em-state]");
          function swap() {
            card.setAttribute("data-em-state", btn.dataset.emTo);
            var next = null,
              back = btn.closest("[data-when]");
            card.querySelectorAll("[data-when]").forEach(function (x) {
              x.hidden = x.dataset.when !== btn.dataset.emTo;
              if (!x.hidden) next = x.querySelector("button");
            });
            if (next && back && back.hidden) next.focus({ preventScroll: true });
          }
          /* the card grows to its new size and the text fades, when the library's own script is there */
          soft(swap, [card]);
        }
        function nudge(el) {
          el.classList.remove("is-nudge");
          void el.offsetWidth;
          el.classList.add("is-nudge");
        }
        function flip(el, attr) {
          var on = el.getAttribute(attr) !== "true";
          el.setAttribute(attr, on);
          return on;
        }
        function onClick(e) {
          var t = e.target.closest("button");
          if (!t || !root.contains(t)) return;
          var d = t.dataset;
          if ("emTo" in d) {
            if ("emNudge" in d) return nudge(t.closest(".cf-ec"));
            if ("emBusy" in d)
              return busy(t, function () {
                go(t);
              });
            return go(t);
          }
          if ("emPress" in d) {
            t.setAttribute("aria-pressed", "true");
            nudge(t.closest(".cf-ec"));
            setTimeout(function () {
              t.setAttribute("aria-pressed", "false");
            }, 700);
            return;
          }
          if ("emToggle" in d) {
            var on = flip(t, "aria-pressed");
            t.closest("[data-em-play]").classList.toggle("is-on", on);
            t.setAttribute("data-tip", on ? "Pause" : "Play");
            t.setAttribute("aria-label", on ? "Pause" : "Play");
            return;
          }
          if ("emSwitch" in d) {
            flip(t, "aria-checked");
            return;
          }
          if ("emCheck" in d) {
            flip(t, "aria-checked");
            var list = t.closest("[data-em-list]"),
              all = list.querySelectorAll("[data-em-check]"),
              done = list.querySelectorAll('[data-em-check][aria-checked="true"]').length;
            list.querySelector("[data-em-count]").textContent =
              done === all.length ? "All done" : done + " of " + all.length;
            list.querySelector("[data-em-bar]").style.width = (done / all.length) * 100 + "%";
            return;
          }
          if ("emAdd" in d) {
            var shop = t.closest("[data-em-shop]"),
              row = shop.querySelector('[data-em-row="' + d.emAdd + '"]'),
              sum = 0;
            var added = flip(t, "aria-pressed");
            soft(
              function () {
                row.hidden = !added;
              },
              [shop].concat([].slice.call(shop.querySelectorAll("[data-em-row]"))),
            );
            shop.querySelectorAll("[data-em-row]").forEach(function (r) {
              if (r === row ? added : !r.hidden) sum += Number(r.dataset.price);
            });
            shop.querySelector("[data-em-total]").textContent = "$" + sum;
            return;
          }
          if ("emCopy" in d) {
            if (navigator.clipboard) navigator.clipboard.writeText(d.emCopy).catch(function () {});
            var label = t.querySelector("span");
            label.textContent = "Copied";
            t.classList.add("is-done");
            setTimeout(function () {
              label.textContent = d.emCopy;
              t.classList.remove("is-done");
            }, 1400);
            return;
          }
          if (t.getAttribute("role") === "radio" && t.closest("[data-em-group]")) {
            t.closest("[data-em-group]")
              .querySelectorAll("[role=radio]")
              .forEach(function (x) {
                x.setAttribute("aria-checked", x === t);
              });
            if ("emHue" in d) t.closest("[data-em-hue-card]").style.setProperty("--hue", d.emHue);
          }
        }
        root.addEventListener("click", onClick);
        return function () {
          root.removeEventListener("click", onClick);
        };
      }
      wireEmoji(document.body);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
