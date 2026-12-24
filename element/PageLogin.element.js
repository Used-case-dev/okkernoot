/* PageLogin from Okkernoot, https://okkernoot.dev/lib/#/c/PageLogin. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "PageLogin.css");

const HTML = `
  <main class="cf-welc">
    <div class="cf-welc__f">
      <form data-part="form" id="lf" novalidate>
        <b style="font: 600 20px/24px var(--font-sans); letter-spacing: -0.04em; color: var(--ink-strong)">Studio North</b>
        <h1>Welcome back</h1>
        <button data-part="continue-with-google" class="cf-welc__o" type="button" data-do="toast:Opens Google"><img src="https://okkernoot.dev/lib/media/brands/google-color.svg" width="19" height="19" alt="">Continue with Google</button>
        <button data-part="continue-with-github" class="cf-welc__o" type="button" data-do="toast:Opens GitHub"><img src="https://okkernoot.dev/lib/media/brands/github.svg" width="19" height="19" alt="">Continue with GitHub</button>
        <small>or with your mail</small>
        <label>Mail<input data-part="mail" type="email" autocomplete="email" placeholder="you@studio.com"></label>
        <label>Password<input
            data-part="password"
            type="password"
            autocomplete="current-password"
            placeholder="At least 8 characters"
          ></label>
        <output aria-live="polite"></output>
        <button data-part="sign" class="cf-lbtn" type="submit">Sign in</button>
        <div class="cf-welc__l">
          <a data-part="forgot-password" href="#" data-do="toast:We mail you a link">Forgot password</a>
          <a data-part="go-without-account" href="#" data-do="toast:Goes on without an account">Go on without an account</a>
        </div>
      </form>
    </div>
    <div class="cf-welc__p"><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="The schedule of one day"></div>
  </main>
`;

customElements.define("okk-page-login", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "PageLogin";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var f = query("#lf"),
        i = f.querySelectorAll("input"),
        o = f.querySelector("output"),
        b = f.querySelector("[type=submit]");
      f.onsubmit = function (e) {
        e.preventDefault();
        if (!/.+@.+\..+/.test(i[0].value)) {
          o.textContent = "Fill in your mail address, like you@studio.com.";
          return i[0].focus();
        }
        if (i[1].value.length < 8) {
          o.textContent = "Your password has at least 8 characters.";
          return i[1].focus();
        }
        o.textContent = "";
        b.innerHTML = '<span class="cf-spin"></span>';
        setTimeout(function () {
          b.textContent = "Welcome back";
          setTimeout(function () {
            b.textContent = "Sign in";
          }, 1400);
        }, 800);
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
