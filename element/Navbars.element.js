/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Navbars.css");

const HTML = `
  <div class="x-nb" id="x-nb">
    <header>
      <nav>
        <b>Studio North</b>
        <div class="x-nb__l"><i></i><a data-part="work" href="#">Work</a><a data-part="prices" href="#">Prices</a><a data-part="people" href="#">People</a><a data-part="journal" href="#">Journal</a></div>
        <div>
          <button data-part="plan-call" class="g" type="button">Plan a call</button>
          <button data-part="menu" class="k x-nb__m" type="button" aria-label="Menu">
            <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"></path></svg>
          </button>
        </div>
      </nav>
    </header>
    <header class="photo">
      <img src="https://okkernoot.dev/lib/media/photos/fjord.jpg" alt="">
      <nav>
        <div class="x-nb__l"><i></i><a data-part="cabins" href="#">Cabins</a><a data-part="getting-there" href="#">Getting there</a></div>
        <b class="mid">Norr</b>
        <div>
          <button data-part="see-the-dates" class="g" type="button">See the dates</button>
          <button data-part="menu" class="k x-nb__m" type="button" aria-label="Menu">
            <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"></path></svg>
          </button>
        </div>
      </nav>
    </header>
    <header>
      <nav>
        <b>Harbor</b>
        <div class="x-nb__l"><i></i><a data-part="bikes" href="#">Bikes</a><a data-part="parts" href="#">Parts</a><a data-part="repairs" href="#">Repairs</a></div>
        <div>
          <div class="x-nb__q">
            <input data-part="search" aria-label="Search" placeholder="Bell, tire, light" tabindex="-1">
            <button data-part="search" class="k" type="button" aria-label="Search" title="Search">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="6"></circle>
                <path d="m16 16 4 4"></path>
              </svg>
            </button>
          </div>
          <button data-part="bag" class="k" type="button" aria-label="Bag" title="Bag">
            <svg viewBox="0 0 24 24">
              <path d="M6 8.500h12l-.8 10a2 2 0 0 1-2 1.800H8.800a2 2 0 0 1-2-1.800Z"></path>
              <path d="M9 11V7.500a3 3 0 0 1 6 0V11"></path>
            </svg>
          </button>
          <img class="x-nb__f" src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="Your account">
        </div>
      </nav>
    </header>
    <header class="dark">
      <nav>
        <b>Half Light</b>
        <div class="x-nb__l"><i></i><a data-part="tonight" href="#">Tonight</a><a data-part="program" href="#">Program</a><a data-part="bar" href="#">Bar</a></div>
        <div>
          <button data-part="tickets" class="g" type="button">Tickets</button>
          <button data-part="menu" class="k x-nb__m" type="button" aria-label="Menu">
            <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"></path></svg>
          </button>
        </div>
      </nav>
    </header>
  </div>
`;

customElements.define("okk-navbars", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Navbars";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-nb"); /* One mark per bar slides along under the words. */
      [].forEach.call(w.querySelectorAll(".x-nb__l"), function (l) { var i = l.firstElementChild, first = true; [].forEach.call(l.querySelectorAll("a"), function (a) { a.onclick = function (e) { e.preventDefault(); }; a.onpointerenter = function () { if (first) { i.style.transition = "opacity .2s"; } i.style.width = a.offsetWidth + "px"; i.style.transform = "translateX(" + a.offsetLeft + "px)"; if (first) { void i.offsetWidth; i.style.transition = ""; first = false; } }; }); l.onpointerleave = function () { first = true; }; });
      var q = w.querySelector(".x-nb__q"), n = q.querySelector("input"); q.querySelector("button").onclick = function () { var o = q.classList.toggle("on"); n.tabIndex = o ? 0 : -1; if (o) n.focus({ preventScroll: true }); }; n.onkeydown = function (e) { if (e.key === "Escape") { q.classList.remove("on"); q.querySelector("button").focus(); } }; n.onblur = function () { setTimeout(function () { if (!n.value && !q.contains(document.activeElement)) { q.classList.remove("on"); n.tabIndex = -1; } }, 120); };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
