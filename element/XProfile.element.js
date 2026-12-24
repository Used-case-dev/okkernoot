/* XProfile from Okkernoot, https://okkernoot.dev/lib/#/c/XProfile. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "XProfile.css");

const HTML = `
  <section class="cf-k cf-kd x-xf">
    <div class="x-xf__p">The clay comes from <span style="white-space: nowrap"><button data-part="profile" class="x-xf__l" type="button" aria-expanded="true" aria-controls="x-xf">@noordklei</button>,</span> twenty minutes by bike from the studio. <div class="x-xf__c is-open" id="x-xf" role="group" aria-label="Noordklei on X">
        <img class="x-xf__b" src="https://okkernoot.dev/lib/media/photos/ceramics.jpg" alt="">
        <div class="x-xf__i">
          <div class="x-xf__h">
            <img
              src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
              alt="Lina Baker"
              width="72"
              height="72"
            >
            <button data-part="follow" type="button" aria-pressed="false">Follow</button>
          </div>
          <div class="x-xf__n">Noordklei <svg viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="Verified">
              <path
                fill="#1d9bf0"
                d="M12 1.6l2.6 2 3.300-.2 1 3.100 2.700 1.900-1 3.100 1 3.200-2.700 1.900-1 3.100-3.300-.2-2.600 2-2.600-2-3.300.2-1-3.100-2.700-1.900 1-3.200-1-3.100 2.700-1.900 1-3.100 3.300.2z"
              ></path>
              <path
                d="M8 11.700l2.700 2.700 5.300-5.500"
                fill="none"
                stroke="#fff"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></path>
            </svg></div>
          <small>@noordklei</small>
          <p>Lina digs, sieves and bakes. River clay from the north of Holland, sold by the bag.</p>
          <div class="x-xf__s">
            <span><b>214</b> Following</span>
            <span><b data-n="6120">6,120</b> Followers</span>
          </div>
          <div class="x-xf__k"><span><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt=""></span>Followed by Emma, Arjun and 11 others you follow</div>
        </div>
      </div></div>
  </section>
`;

customElements.define("okk-x-profile", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "XProfile";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query(".x-xf"),
        link = w.querySelector(".x-xf__l"),
        card = w.querySelector(".x-xf__c"),
        wait;
      function show(on) {
        card.classList.toggle("is-open", on);
        link.setAttribute("aria-expanded", on);
      }
      /* A short wait on both sides: the card does not flash when the pointer passes, and you can move from the name to the card. */
      function soon(on) {
        clearTimeout(wait);
        wait = setTimeout(show, on ? 180 : 260, on);
      }
      [link, card].forEach(function (e) {
        e.addEventListener("pointerenter", function (p) {
          if (p.pointerType === "mouse") soon(true);
        });
        e.addEventListener("pointerleave", function (p) {
          if (p.pointerType === "mouse") soon(false);
        });
      });
      link.onclick = function (e) {
        if (e.detail === 0 || !matchMedia("(hover: hover)").matches) show(!card.classList.contains("is-open"));
      };
      w.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          show(false);
          link.focus();
        }
      });
      var b = w.querySelector(".x-xf__h button"),
        n = w.querySelector("[data-n]");
      function word(hover) {
        var on = b.getAttribute("aria-pressed") === "true";
        b.textContent = on ? (hover ? "Unfollow" : "Following") : "Follow";
      }
      b.onclick = function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on);
        n.textContent = (+n.dataset.n + on).toLocaleString("en-US");
        word();
      };
      b.onpointerenter = function () {
        word(true);
      };
      b.onpointerleave = function () {
        word();
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
