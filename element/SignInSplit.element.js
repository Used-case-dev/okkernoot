/* SignInSplit from Okkernoot, https://okkernoot.dev/lib/#/c/SignInSplit. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SignInSplit.css");

const HTML = `
  <div class="cf-auth2">
    <div
      class="cf-auth2__i"
      style="background-image: url(https://okkernoot.dev/lib/media/photos/cafe-latte.jpg)"
    >
      <span style="font: 500 16px/20px var(--font-sans)">Studio North</span>
      <p>The rent is paid, the class is full and it is only ten o'clock.</p>
    </div>
    <div class="cf-auth2__f">
      <form data-part="form" id="a2">
        <h1>Sign in</h1>
        <button
          data-part="continue-with-google"
          class="cf-btn cf-btn--soft"
          type="button"
          data-do="busy:Signed in"
        ><img src="https://okkernoot.dev/lib/media/brands/google-color.svg" width="18" height="18" alt="">Continue with Google</button>
        <button
          data-part="continue-with-github"
          class="cf-btn cf-btn--soft"
          type="button"
          data-do="busy:Signed in"
        ><img src="https://okkernoot.dev/lib/media/brands/github.svg" width="18" height="18" alt="">Continue with GitHub</button>
        <div class="cf-auth2__o">or with your mail</div>
        <input
          data-part="mail-address"
          class="cf-input"
          type="email"
          placeholder="you@studio.com"
          aria-label="Mail address"
          autocomplete="email"
          required
        >
        <button data-part="send-me-link" class="cf-btn cf-btn--primary" type="submit">Send me a link</button>
        <p class="cf-auth2__s">New here? You can use the same link to start.</p>
      </form>
    </div>
  </div>
`;

customElements.define("okk-sign-in-split", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SignInSplit";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      query("#a2").addEventListener("submit", function (e) {
        e.preventDefault();
        var m = e.target.querySelector("input").value;
        e.target.innerHTML = '<h1>Check your mail</h1><p class="cf-auth2__s" style="margin:0"></p>';
        e.target.querySelector("p").textContent = "We sent a link to " + m + ". It works for 15 minutes.";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
