/* EmojiWidgets from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiWidgets. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "EmojiWidgets.css");

const HTML = `
  <div style="padding: 24px">
    <div class="cf-eg">
      <article class="cf-ec cf-ec--rain cf-ec--mid s4">
        <span class="cf-ec__num">14°</span>
        <h3>Rain from 15:00</h3>
        <img
          class="cf-em cf-em--br"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/umbrella.webp"
          width="180"
          height="180"
          alt=""
          loading="lazy"
          draggable="false"
        >
      </article>
      <article class="cf-ec cf-ec--ember cf-ec--mid s4">
        <img
          class="cf-em cf-em--tr"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/medal.webp"
          width="130"
          height="130"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <span class="cf-ec__num">12</span>
        <h3>days in a row</h3>
        <div class="cf-ec__week" aria-hidden="true">
          <span class="on"><i>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
              </svg>
            </i>m</span>
          <span class="on"><i>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
              </svg>
            </i>t</span>
          <span class="on"><i>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
              </svg>
            </i>w</span>
          <span class="on"><i>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
              </svg>
            </i>t</span>
          <span class="on"><i>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
              </svg>
            </i>f</span>
          <span><i></i>s</span>
          <span><i></i>s</span>
        </div>
      </article>
      <article class="cf-ec cf-ec--sky cf-ec--mid s4">
        <img
          class="cf-em cf-em--tr"
          src="https://okkernoot.dev/lib/media/emoji3d/glass/money-box.webp"
          width="150"
          height="150"
          alt=""
          loading="lazy"
          draggable="false"
        >
        <span class="cf-ec__num">$640</span>
        <h3>saved of $900</h3>
        <div
          class="cf-ec__bar"
          role="meter"
          aria-label="Savings goal"
          aria-valuenow="71"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <i style="width: 71%"></i>
        </div>
      </article>
      <article class="cf-ec cf-ec--plain s7">
        <h3>Today between 14:00 and 15:00</h3>
        <ol class="cf-et">
          <li class="on">
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/cardboard-box.webp"
              width="92"
              height="92"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Packed</span>
          </li>
          <li class="on is-now">
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/delivery-van.webp"
              width="112"
              height="112"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>On its way</span>
          </li>
          <li>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/front-door.webp"
              width="92"
              height="92"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Delivered</span>
          </li>
        </ol>
      </article>
      <article class="cf-ec cf-ec--sea cf-ec--side s5" data-em-play>
        <div>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/microphone.webp"
            width="128"
            height="128"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <div>
            <h3>Episode 12</h3>
            <div class="cf-ec__wave" aria-hidden="true">
              <i style="height: 9px; animation-delay: 0ms"></i>
              <i style="height: 16px; animation-delay: -90ms"></i>
              <i style="height: 24px; animation-delay: -180ms"></i>
              <i style="height: 14px; animation-delay: -270ms"></i>
              <i style="height: 28px; animation-delay: -360ms"></i>
              <i style="height: 20px; animation-delay: -450ms"></i>
              <i style="height: 11px; animation-delay: -540ms"></i>
              <i style="height: 25px; animation-delay: -630ms"></i>
              <i style="height: 17px; animation-delay: -720ms"></i>
              <i style="height: 30px; animation-delay: -810ms"></i>
              <i style="height: 13px; animation-delay: -900ms"></i>
              <i style="height: 22px; animation-delay: -990ms"></i>
              <i style="height: 10px; animation-delay: -1080ms"></i>
              <i style="height: 18px; animation-delay: -1170ms"></i>
            </div>
            <button
              data-part="play"
              class="cf-ec__go cf-ec__go--in"
              type="button"
              aria-pressed="false"
              aria-label="Play"
              data-tip="Play"
              data-em-toggle
            >
              <span>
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
                  <path d="M8 5.5v13l10.5-6.5z"></path>
                </svg>
              </span>
              <span>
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
                  <path d="M9 6v12M15 6v12"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </article>
      <article class="cf-ec cf-ec--plain cf-ec--side s5" data-em-state="ask">
        <div data-when="ask">
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
            width="128"
            height="128"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <div>
            <h3>One cookie to count visits</h3>
            <div class="cf-ec__acts">
              <button data-part="fine" class="cf-btn" type="button" data-em-to="yes">Fine</button>
              <button data-part="rather-not" class="cf-ec__link" type="button" data-em-to="no">Rather not</button>
            </div>
          </div>
        </div>
        <div data-when="yes" hidden>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-cutter.webp"
            width="128"
            height="128"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <div>
            <h3>Kept for a year</h3>
            <div class="cf-ec__acts"><button data-part="change" class="cf-ec__link" type="button" data-em-to="ask">Change</button></div>
          </div>
        </div>
        <div data-when="no" hidden>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
            width="128"
            height="128"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <div>
            <h3>The tin stays closed</h3>
            <div class="cf-ec__acts"><button data-part="change" class="cf-ec__link" type="button" data-em-to="ask">Change</button></div>
          </div>
        </div>
      </article>
      <article class="cf-ec cf-ec--rose cf-ec--side s7">
        <div>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/price-tag.webp"
            width="150"
            height="150"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <div>
            <h3>20% off your first order</h3>
            <div class="cf-ec__acts">
              <button data-part="season" class="cf-btn cf-ec__code" type="button" data-em-copy="WINTER20">
                <span>WINTER20</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
`;

customElements.define("okk-emoji-widgets", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "EmojiWidgets";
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
