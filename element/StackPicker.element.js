/* StackPicker from Okkernoot, https://okkernoot.dev/lib/#/c/StackPicker. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StackPicker.css");

const HTML = `
  <section class="cf-fan">
    <h2>Design partner for<span>people who build</span></h2>
    <div class="cf-fan__r">
      <a data-part="work" href="#" data-do="toast:Opens the work"><img src="https://okkernoot.dev/lib/media/work/wallet.jpg" alt=""><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt=""><img src="https://okkernoot.dev/lib/media/work/pass.jpg" alt="">Work</a>
      <a data-part="prints" href="#" data-do="toast:Opens the prints"><img src="https://okkernoot.dev/lib/media/art/moire.jpg" alt=""><img src="https://okkernoot.dev/lib/media/art/field.jpg" alt=""><img src="https://okkernoot.dev/lib/media/art/halftone.jpg" alt="">Prints</a>
      <a data-part="people" href="#" data-do="toast:Opens about us"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="">People</a>
      <a data-part="clients" href="#" data-do="toast:Opens the clients"><img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/barber.jpg" alt=""><img src="https://okkernoot.dev/lib/media/photos/bike-shop.jpg" alt="">Clients</a>
    </div>
    <div class="cf-row2">
      <button data-part="plan-call" class="cf-lbtn" type="button" data-do="toast:Opens the calendar">Plan a call</button>
      <button
        data-part="copy-mail-address"
        class="cf-lbtn cf-lbtn--soft"
        type="button"
        data-do="copy:hello@studionorth.com"
      >Copy mail address</button>
    </div>
  </section>
`;

customElements.define("okk-stack-picker", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StackPicker";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
