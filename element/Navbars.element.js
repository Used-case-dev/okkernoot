/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Navbars.css");

const HTML = `
  <div class="cf-nvs">
    <div>
      <b>Studio North</b>
      <a href="#" aria-current="page" data-do="toast:Work">Work</a>
      <a href="#" data-do="toast:Prices">Prices</a>
      <a href="#" data-do="toast:About">About</a>
      <span class="g"></span>
      <button class="cf-b cf-b--text" type="button" data-do="toast:Opens sign in">Sign in</button>
      <button class="cf-b cf-b--main" type="button" data-do="toast:Your free studio is ready">Start for free</button>
    </div>
    <div class="mid">
      <span><a href="#" data-do="toast:Lamps">Lamps</a><a href="#" data-do="toast:Chairs">Chairs</a><a href="#" data-do="toast:Journal">Journal</a></span>
      <b>GLOBE</b>
      <span>
        <button class="cf-b cf-b--i" type="button" aria-label="Search" data-do="toast:Opens search">
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m20 20-4-4"></path>
          </svg>
        </button>
        <button
          class="cf-b cf-b--soft cf-b--i"
          type="button"
          aria-label="Bag"
          data-do="toast:Your bag is empty"
        >
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 8h12l1 12H5z"></path>
            <path d="M9 10V7a3 3 0 0 1 6 0v3"></path>
          </svg>
        </button>
      </span>
    </div>
    <div>
      <b>Harbor</b>
      <label class="srch"><svg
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
          <circle cx="11" cy="11" r="6.5"></circle>
          <path d="m20 20-4-4"></path>
        </svg><input type="search" placeholder="Bikes, parts and repairs" aria-label="Search"></label>
      <button class="cf-b cf-b--i" type="button" aria-label="Messages" data-do="toast:Nothing new">
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"></path>
          <path d="M10 20.500h4"></path>
        </svg>
      </button>
      <span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="Joris"></span>
    </div>
    <div class="k">
      <b>north</b>
      <a href="#" data-do="toast:Trips">Trips</a>
      <a href="#" data-do="toast:Boats">Boats</a>
      <a href="#" data-do="toast:Stories">Stories</a>
      <span class="g"></span>
      <button class="cf-b cf-b--main" type="button" data-do="toast:Opens the calendar">Book</button>
    </div>
  </div>
`;

customElements.define("okk-navbars", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
