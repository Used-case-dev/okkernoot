/* CookieConsent from Okkernoot, https://okkernoot.dev/lib/#/c/CookieConsent. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CookieConsent.css");

const HTML = `
  <div
    style="position: relative; min-height: max(440px, 100vh); background: var(--surface-sunk); overflow: hidden"
  >
    <div style="padding: 28px 32px; max-width: 560px">
      <div class="cf-title" style="font-size: 34px; line-height: 38px">Yoga on the Oudegracht</div>
      <p class="cf-sub" style="margin-top: 8px">Small classes, every day from 07:00 to 21:00.</p>
    </div>
    <div class="cf-cookie" id="ck" role="dialog" aria-label="Cookies"><b>Cookies</b>Necessary cookies make the site work. If you agree, we also measure how the site is used. <div class="cf-cookie__set" hidden>
        <div>
          <span>Necessary<small>Signing in and your bag</small></span>
          <span class="cf-item__s">Always on</span>
        </div>
        <div>
          <span>Statistics<small>Which pages are read</small></span>
          <button class="cf-toggle" type="button" role="switch" aria-checked="false" aria-label="Statistics"></button>
        </div>
        <div>
          <span>Marketing<small>Ads that fit</small></span>
          <button class="cf-toggle" type="button" role="switch" aria-checked="false" aria-label="Marketing"></button>
        </div>
      </div><div class="cf-cookie__acts">
        <button class="cf-btn cf-btn--soft" type="button" data-c="needed">Only necessary</button>
        <button class="cf-btn cf-btn--soft" type="button" data-c="all">Allow all</button>
        <button class="cf-btn cf-btn--text" type="button" data-c="choose">Choose</button>
      </div></div>
  </div>
`;

customElements.define("okk-cookie-consent", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var c = query("#ck"),
        set = c.querySelector(".cf-cookie__set"),
        acts = c.querySelector(".cf-cookie__acts");
      c.querySelectorAll(".cf-toggle").forEach(function (t) {
        t.onclick = function () {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
        };
      });
      acts.addEventListener("click", function (e) {
        var b = e.target.closest("[data-c]");
        if (!b) return;
        var k = b.dataset.c;
        if (k === "choose") {
          ContentFirst.smooth(function () {
            set.hidden = false;
            b.dataset.c = "save";
            b.textContent = "Save my choice";
            b.className = "cf-btn cf-btn--soft";
            acts.querySelector("[data-c=all]").remove();
          }, ".cf-cookie, .cf-cookie .cf-btn");
          return;
        }
        var choice = {
          statistics:
            k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[0].getAttribute("aria-checked") === "true"),
          marketing:
            k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[1].getAttribute("aria-checked") === "true"),
        };
        try {
          localStorage.setItem("cf-cookies", JSON.stringify(choice));
        } catch (x) {}
        c.classList.add("is-gone");
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
