/* Separator from Okkernoot, https://okkernoot.dev/lib/#/c/Separator. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Separator.css");

const HTML = `
  <div class="x-se">
    <section>
      <h3>Space</h3>
      <div class="x-se__g">
        <span>Emma Jansen</span>
        <p>Lives above the shop, so ring twice</p>
      </div>
      <div class="x-se__g">
        <span>Arjun Mehta</span>
        <p>Leaves the key under the plant</p>
      </div>
    </section>
    <section>
      <h3>A word</h3>
      <button class="is-main" data-part="with-passkey" data-do="toast:You're signed in" type="button">Sign in with a passkey</button>
      <div class="x-se__w" role="separator">or</div>
      <button data-part="with-mail" data-do="toast:The code is in your inbox" type="button">Get a code by email</button>
    </section>
    <section>
      <h3>A dot</h3>
      <ul class="x-se__d">
        <li>Utrecht</li>
        <li>3 rooms</li>
        <li>84 m²</li>
        <li>From 1 March</li>
      </ul>
    </section>
    <section>
      <h3>A line</h3>
      <dl class="x-se__s">
        <div>
          <dt>Two loaves</dt>
          <dd>€9.00</dd>
        </div>
        <div>
          <dt>Apple pie</dt>
          <dd>€24.50</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>€33.50</dd>
        </div>
      </dl>
    </section>
  </div>
`;

customElements.define("okk-separator", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Separator";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
