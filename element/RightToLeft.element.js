/* RightToLeft from Okkernoot, https://okkernoot.dev/lib/#/c/RightToLeft. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "RightToLeft.css");

const HTML = `
  <section class="x-rl" id="x-rl">
    <div class="cf-seg" role="group" aria-label="Language"></div>
    <div class="x-rl__c">
      <h2></h2>
      <p style="margin:0" data-k="when"></p>
      <div class="x-rl__p" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68"><i></i></div>
      <div class="x-rl__t"><span data-k="from"></span><span data-k="to"></span></div>
      <div class="x-rl__r">
        <img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="">
        <div><b data-k="who"></b><bdi dir="ltr">+31 6 555 01 27</bdi></div>
        <a data-part="call" href="tel:+3165550127">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1.500 1.500 0 0 1-1.500 1.500A15.500 15.500 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4Z"
            ></path>
          </svg>
        </a>
      </div>
      <button class="x-rl__m" data-part="follow" type="button">
        <span data-k="go"></span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6"></path>
        </svg>
      </button>
    </div>
  </section>
`;

customElements.define("okk-right-to-left", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "RightToLeft";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-rl"), c = w.querySelector(".x-rl__c"), s = w.querySelector(".cf-seg");
      /* Things that point the way turn around: arrows, bars, steps. A phone number, a clock and a logo stay as they are. */
      var L = [["ar", "العربية", "rtl", { h: "طلبك في الطريق", when: "يصل غدًا بين 9 و11", from: "المخبز", to: "بيتك", who: "ديفيد", go: "تتبع الطلب", call: "اتصل بديفيد", bar: "التقدم" }], ["he", "עברית", "rtl", { h: "ההזמנה שלך בדרך", when: "מגיעה מחר בין 9 ל־11", from: "המאפייה", to: "הבית שלך", who: "דוד", go: "מעקב אחר ההזמנה", call: "להתקשר לדוד", bar: "התקדמות" }], ["en", "English", "ltr", { h: "Your order is on its way", when: "Arrives tomorrow between 9 and 11", from: "The bakery", to: "Your home", who: "David", go: "Follow the order", call: "Call David", bar: "How far it is" }]];
      function show(i) { var x = L[i], t = x[3]; c.lang = x[0]; c.dir = x[2]; c.querySelector("h2").textContent = t.h; c.querySelectorAll("[data-k]").forEach(function (e) { e.textContent = t[e.dataset.k]; }); c.querySelector("[data-part=call]").setAttribute("aria-label", t.call); c.querySelector("[role=progressbar]").setAttribute("aria-label", t.bar); [].forEach.call(s.children, function (b, k) { b.setAttribute("aria-pressed", k === i); }); }
      L.forEach(function (x, i) { var b = document.createElement("button"); b.type = "button"; b.lang = x[0]; b.dataset.part = "language"; b.textContent = x[1]; b.onclick = function () { ContentFirst.smooth(function () { show(i); }); }; s.append(b); }); show(0);
      c.querySelector("[data-part=follow]").onclick = function () { ContentFirst.toast(c.querySelector("[data-k=when]").textContent); };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
