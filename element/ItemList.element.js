/* ItemList from Okkernoot, https://okkernoot.dev/lib/#/c/ItemList. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ItemList.css");

const HTML = `
  <div class="x-il">
    <ul>
      <li>
        <span class="lg"><img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt=""></span>
        <b>Slack</b>
        <button data-part="connect-slack" type="button" aria-pressed="false">Connect</button>
        <small>Tell the team when something sells</small>
      </li>
      <li>
        <span class="lg"><img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" alt=""></span>
        <b>Stripe</b>
        <button data-part="connect-stripe" type="button" aria-pressed="true">Connected</button>
        <small>Payments and refunds</small>
      </li>
      <li>
        <span class="lg"><img src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg" alt=""></span>
        <b>Google Calendar</b>
        <button data-part="connect-calendar" type="button" aria-pressed="false">Connect</button>
        <small>Bookings in your own week</small>
      </li>
      <li>
        <img src="https://okkernoot.dev/lib/media/people/faces/11.jpg" alt="">
        <b>Emma Jansen</b>
        <button data-part="invite-emma" type="button" aria-pressed="false">Invite</button>
        <small>Has worked with you before</small>
      </li>
    </ul>
  </div>
`;

customElements.define("okk-item-list", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ItemList";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, () => {
      (function () { var w = document.currentScript.previousElementSibling, T = { Connect: "Connected", Connected: "Connect", Invite: "Invited", Invited: "Invite" }; w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; b.textContent = T[b.textContent]; b.setAttribute("aria-pressed", /ed$/.test(b.textContent)); }); })();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
