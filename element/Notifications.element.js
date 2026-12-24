/* Notifications from Okkernoot, https://okkernoot.dev/lib/#/c/Notifications. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Notifications.css");

const HTML = `
  <div class="cf-col" style="gap: 0; width: 100%; max-width: 460px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; align-items: center; margin-bottom: 8px">
      <span class="cf-h2" style="margin-right: auto">Notifications</span>
      <button data-part="mark-all-read" class="cf-btn" style="height: 30px; font-size: 13px">Mark all read</button>
    </div>
    <div data-part="message" class="cf-note">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
      <div><b>Mila</b> commented on <b>Opening in March</b><time>2 hours ago</time></div>
      <span class="cf-unread"></span>
    </div>
    <div data-part="message" class="cf-note">
      <img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/github.svg"
        alt=""
        width="20"
        height="20"
      >
      <div><b>GitHub</b>: pull request #42 was merged<time>4 hours ago</time></div>
      <span class="cf-unread"></span>
    </div>
    <div data-part="message" class="cf-note">
      <img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
        alt=""
        width="20"
        height="20"
      >
      <div><b>Stripe</b>: new payment of $29<time>yesterday</time></div>
    </div>
    <div data-part="message" class="cf-note">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
      <div><b>Studio</b> invited you to <b>Harbor Bikes</b><time>Nov 28</time></div>
    </div>
  </div>
`;

customElements.define("okk-notifications", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Notifications";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      query(".cf-col .cf-btn").addEventListener("click", function () {
        queryAll(".cf-unread").forEach(function (u) {
          u.remove();
        });
        this.disabled = true;
        ContentFirst.toast("Mark all read");
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
