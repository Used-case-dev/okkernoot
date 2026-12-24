/* CookieConsent from Okkernoot, https://okkernoot.dev/lib/#/c/CookieConsent. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CookieConsent.css");

const HTML = `
  <div class="x-ck" id="x-ck">
    <img src="https://okkernoot.dev/lib/media/photos/home-living.jpg" alt="">
    <section class="x-ck__c" aria-label="Cookies">
      <p>May we count how people use this shop? It helps us see what is hard to find.</p>
      <div class="x-ck__m">
        <div><label>
            <span>Count visits<small>Without your name</small></span>
            <button data-part="switch" type="button" role="switch" aria-checked="false"></button>
          </label><label>
            <span>Remember what you looked at<small>To show it again next time</small></span>
            <button data-part="switch" type="button" role="switch" aria-checked="false"></button>
          </label><label>
            <span>Ads on other sites<small>Shared with Meta and Google</small></span>
            <button data-part="switch" type="button" role="switch" aria-checked="false"></button>
          </label></div>
      </div>
      <div class="x-ck__b">
        <button data-part="no" class="cf-b cf-b--soft" type="button" data-e>No</button>
        <button data-part="yes-all" class="cf-b cf-b--soft" type="button" data-e>Yes, all</button>
        <button data-part="choose" class="cf-b cf-b--text" type="button" data-c aria-expanded="false">Choose</button>
      </div>
    </section>
    <button data-part="cookies" class="x-ck__a" type="button">Cookies</button>
  </div>
`;

customElements.define("okk-cookie-consent", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CookieConsent";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-ck"), c = w.querySelector(".x-ck__c"), m = w.querySelector(".x-ck__m"), b = w.querySelector("[data-c]"), y = w.querySelectorAll("[data-e]")[1], S = m.querySelectorAll("button");
      [].forEach.call(S, function (s) { s.tabIndex = -1; s.onclick = function () { s.setAttribute("aria-checked", s.getAttribute("aria-checked") !== "true"); }; });
      b.onclick = function () { var o = m.classList.toggle("on"); b.setAttribute("aria-expanded", o); y.textContent = o ? "Save this" : "Yes, all"; b.textContent = o ? "Back" : "Choose"; [].forEach.call(S, function (s) { s.tabIndex = o ? 0 : -1; }); };
      [].forEach.call(w.querySelectorAll("[data-e]"), function (e) { e.onclick = function () { c.classList.add("bye"); c.inert = true; w.querySelector(".x-ck__a").focus({ preventScroll: true }); }; });
      w.querySelector(".x-ck__a").onclick = function () { c.inert = false; c.style.animation = "none"; c.classList.remove("bye"); };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
