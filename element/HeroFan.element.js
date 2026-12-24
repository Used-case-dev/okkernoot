/* HeroFan from Okkernoot, https://okkernoot.dev/lib/#/c/HeroFan. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "HeroFan.css");

const HTML = `
  <header class="cf-k x-waai">
    <nav>
      <b>Atelier Roos</b>
      <a data-part="art" href="#art">Art</a>
      <a data-part="makers" href="#makers">Makers</a>
      <a data-part="sell" href="#sell">Sell</a>
      <a data-part="log" href="#log-in">Log in</a>
    </nav>
    <h1>A place for<br>your best work</h1>
    <div class="x-waai__w">
      <span class="x-waai__t" style="background: #3567e8; margin-left: -250px">Noor</span>
      <span
        class="x-waai__t"
        style="background: #2f7d55; margin-left: 210px; border-radius: 99px 99px 4px 99px"
      >Teun</span>
    </div>
    <p>Makers hang their work, buyers take it home. You keep 90 percent.</p>
    <div><a data-part="hang-your-work" class="cf-kbtn cf-kbtn--ink" href="#hang-your-work">Hang your work</a></div>
  </header>
`;

customElements.define("okk-hero-fan", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "HeroFan";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      const w = query(".x-waai__w");
      [
        "covers/circles",
        "art/paint",
        "covers/red-chair",
        "art/anemone",
        "covers/dunes",
        "art/lemons",
        "covers/cactus",
      ].forEach((s, i) => {
        const f = document.createElement("figure");
        f.style.cssText = `--n:${i - 3};--k:${Math.abs(i - 3)}`;
        f.innerHTML = `<img src="https://okkernoot.dev/lib/media/${s}.jpg" alt="Artwork ${i + 1}">`;
        w.append(f);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
