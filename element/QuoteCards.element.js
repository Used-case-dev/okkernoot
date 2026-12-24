/* QuoteCards from Okkernoot, https://okkernoot.dev/lib/#/c/QuoteCards. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "QuoteCards.css");

const HTML = `
  <section class="cf-k cf-kd x-qc">
    <div class="x-qc__r">
      <button data-part="quote" aria-expanded="false">
        <img style="--b: 3px" src="https://okkernoot.dev/lib/media/scenes/haze-dune.jpg" alt="">
        <span>Northern Daily</span>
        <p>“A thermostat you forget after a week, and that is the point.”<small><i>From a test of twelve smart thermostats, 14 November.</i></small></p>
      </button>
      <button data-part="quote" aria-expanded="false">
        <img style="--b: 9px" src="https://okkernoot.dev/lib/media/scenes/haze-forest.jpg" alt="">
        <span>Home Guide</span>
        <p>“The only one that explains why it does something.”<small><i>Recommended buy in the winter issue, under 200 euros.</i></small></p>
      </button>
      <button data-part="quote" aria-expanded="false">
        <img style="--b: 4px" src="https://okkernoot.dev/lib/media/scenes/haze-flower.jpg" alt="">
        <span>Installer, Assen</span>
        <p>“I fit four a day and never get a call back.”<small><i>Jelle Postma has been fitting them in Drenthe since March.</i></small></p>
      </button>
    </div>
  </section>
`;

customElements.define("okk-quote-cards", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "QuoteCards";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      const B = [...queryAll(".x-qc button")];
      const zo = new IntersectionObserver(
        (e) => e.forEach((x) => x.target.classList.toggle("vol", x.intersectionRatio > 0.96)),
        { root: query(".x-qc__r"), threshold: [0, 0.5, 0.96, 1] },
      );
      B.forEach((x) => zo.observe(x));
      B.forEach(
        (b) =>
          (b.onclick = () => {
            const o = b.getAttribute("aria-expanded") !== "true";
            B.forEach((x) => x.setAttribute("aria-expanded", o && x === b));
          }),
      );
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
