/* HoverCard from Okkernoot, https://okkernoot.dev/lib/#/c/HoverCard. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "HoverCard.css");

const HTML = `
  <div
    style="padding: 30px 28px; width: 100%; max-width: 600px; margin: 0 auto; box-sizing: border-box; min-height: 287px"
  >
    <p style="margin: 0; font: 400 15px/27px var(--font-sans); color: var(--ink)">The new intake was written by <span class="cf-hc is-open"><a data-part="person" tabindex="0">Sanne Visser</a><span class="cf-hc__card" role="tooltip"><span class="cf-hc__top"><span class="cf-av cf-av--lg"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span><span><b>Sanne Visser</b>Customer care, Studio North</span></span><span style="display: block">Usually answers within an hour.</span><span class="cf-hc__meta"><span><svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8.5"></circle>
                <path d="M12 7.5V12l3 2"></path>
            </svg>14:32 where she is</span><span><svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path>
                <circle cx="12" cy="9.5" r="2.5"></circle>
          </svg>Utrecht</span></span><span class="cf-hc__acts">
            <button data-part="send-message" class="cf-btn cf-btn--soft" type="button">Send a message</button>
      </span></span></span> and checked by Joris. Please send feedback before Friday.</p>
  </div>
`;

customElements.define("okk-hover-card", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "HoverCard";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll, onPage }) => {
      function fit(h) {
        var c = h.querySelector(".cf-hc__card");
        c.style.left = "-12px";
        var r = c.getBoundingClientRect(),
          W = document.documentElement.clientWidth;
        if (r.right > W - 12) c.style.left = -12 - (r.right - W + 12) + "px";
        r = c.getBoundingClientRect();
        if (r.left < 12) c.style.left = parseFloat(c.style.left) + 12 - r.left + "px";
      }
      onPage(window, "resize", function () {
        queryAll(".cf-hc").forEach(fit);
      });
      new ResizeObserver(function () {
        queryAll(".cf-hc").forEach(fit);
      }).observe(query(".cf-hc").parentNode);
      queryAll(".cf-hc").forEach(function (h) {
        fit(h);
        h.addEventListener("mouseenter", function () {
          fit(h);
          queryAll(".cf-hc.is-open").forEach(function (x) {
            if (x !== h) x.classList.remove("is-open");
          });
        });
        h.addEventListener("focusin", function () {
          fit(h);
          h.classList.add("is-open");
        });
        h.addEventListener("focusout", function (e) {
          if (!h.contains(e.relatedTarget)) h.classList.remove("is-open");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
