/* EmojiOnboarding from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiOnboarding. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "EmojiOnboarding.css");

const HTML = `
  <div style="padding: 24px">
    <div class="cf-eg">
      <article class="cf-ec cf-ec--dawn cf-ec--flow s7" data-em-state="1">
        <div class="cf-ec__prog" aria-hidden="true"><i></i><i></i><i></i></div>
        <div data-when="1">
          <h3>What do you want to do first?</h3>
          <div class="cf-ec__tiles" role="radiogroup" aria-label="First goal" data-em-group>
            <button data-part="goal" type="button" role="radio" aria-checked="true">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/shopping-bag.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Sell</span>
            </button>
            <button data-part="goal" type="button" role="radio" aria-checked="false">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/calendar.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Plan</span>
            </button>
            <button data-part="goal" type="button" role="radio" aria-checked="false">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/megaphone.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Promote</span>
            </button>
            <button data-part="goal" type="button" role="radio" aria-checked="false">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/graduation-cap.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Teach</span>
            </button>
          </div>
          <div class="cf-ec__acts">
            <button data-part="choose-your-team" class="cf-btn cf-btn--primary" type="button" data-em-to="2">Choose your team</button>
          </div>
        </div>
        <div data-when="2" hidden>
          <h3>Who do you work with?</h3>
          <div class="cf-ec__tiles cf-ec__tiles--3" role="radiogroup" aria-label="Team" data-em-group>
            <button data-part="team" type="button" role="radio" aria-checked="false">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/armchair.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>On my own</span>
            </button>
            <button data-part="team" type="button" role="radio" aria-checked="true">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/building-blocks.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Small team</span>
            </button>
            <button data-part="team" type="button" role="radio" aria-checked="false">
              <img
                class="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/storefront.webp"
                width="92"
                height="92"
                alt=""
                loading="lazy"
                draggable="false"
              >
              <span>Company</span>
            </button>
          </div>
          <div class="cf-ec__acts">
            <button
              data-part="make-workspace"
              class="cf-btn cf-btn--primary"
              type="button"
              data-em-to="3"
              data-em-busy
            >Make workspace</button>
            <button data-part="back" class="cf-ec__link" type="button" data-em-to="1">Back</button>
          </div>
        </div>
        <div data-when="3" hidden class="cf-ec__fin">
          <img
            class="cf-em cf-em--pop"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/rocket.webp"
            width="190"
            height="190"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <h3>Your workspace is ready</h3>
          <div class="cf-ec__acts">
            <button data-part="see-it-again" class="cf-ec__link" type="button" data-em-to="1">See it again</button>
          </div>
        </div>
      </article>
      <article class="cf-ec cf-ec--plain s5" data-em-list>
        <div class="cf-ec__head">
          <h3>Get started</h3>
          <span data-em-count>2 of 5</span>
        </div>
        <div class="cf-ec__bar"><i style="width: 40%" data-em-bar></i></div>
        <div class="cf-ek"><button data-part="option" type="button" role="checkbox" aria-checked="true" data-em-check>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/key.webp"
              width="40"
              height="40"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Account made</span>
            <i>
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
            </i>
          </button> <button data-part="option" type="button" role="checkbox" aria-checked="true" data-em-check>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/instant-photo.webp"
              width="40"
              height="40"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Photo chosen</span>
            <i>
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
            </i>
          </button> <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/envelope.webp"
              width="40"
              height="40"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Invite a colleague</span>
            <i>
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
            </i>
          </button> <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/paint-palette.webp"
              width="40"
              height="40"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Set your colors</span>
            <i>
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
            </i>
          </button> <button data-part="option" type="button" role="checkbox" aria-checked="false" data-em-check>
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/megaphone.webp"
              width="40"
              height="40"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Write a first post</span>
            <i>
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
            </i>
          </button></div>
      </article>
      <article class="cf-ec cf-ec--mint cf-ec--mid s5" data-em-state="1">
        <div data-when="1">
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/keyboard.webp"
            width="150"
            height="150"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <h3>Search with one key</h3>
          <p>Press <kbd>/</kbd> and type.</p>
        </div>
        <div data-when="2" hidden>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/sticky-notes.webp"
            width="150"
            height="150"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <h3>A note with every task</h3>
          <p>Press <kbd>N</kbd> and write.</p>
        </div>
        <div data-when="3" hidden>
          <img
            class="cf-em"
            src="https://okkernoot.dev/lib/media/emoji3d/glass/wand.webp"
            width="150"
            height="150"
            alt=""
            loading="lazy"
            draggable="false"
          >
          <h3>Tidy up in one go</h3>
          <p>Press <kbd>O</kbd> to sort.</p>
        </div>
        <div class="cf-ec__dots" role="group" aria-label="Tips">
          <button data-part="tip" type="button" aria-label="Tip 1" data-em-to="1"></button>
          <button data-part="tip" type="button" aria-label="Tip 2" data-em-to="2"></button>
          <button data-part="tip" type="button" aria-label="Tip 3" data-em-to="3"></button>
        </div>
      </article>
      <article class="cf-ec cf-ec--plain s7">
        <h3>Choose your pace</h3>
        <div
          class="cf-ec__tiles cf-ec__tiles--3 cf-ec__tiles--plan"
          role="radiogroup"
          aria-label="Plan"
          data-em-group
        >
          <button data-part="plan" type="button" role="radio" aria-checked="false">
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/bicycle.webp"
              width="104"
              height="104"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Solo</span>
            <b>$9</b>
          </button>
          <button data-part="plan" type="button" role="radio" aria-checked="true">
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/car.webp"
              width="104"
              height="104"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Team</span>
            <b>$29</b>
          </button>
          <button data-part="plan" type="button" role="radio" aria-checked="false">
            <img
              class="cf-em"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/rocket.webp"
              width="104"
              height="104"
              alt=""
              loading="lazy"
              draggable="false"
            >
            <span>Agency</span>
            <b>$79</b>
          </button>
        </div>
      </article>
    </div>
  </div>
`;

customElements.define("okk-emoji-onboarding", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "EmojiOnboarding";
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
