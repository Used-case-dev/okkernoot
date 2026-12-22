/* ContactSection from Okkernoot, https://okkernoot.dev/lib/#/c/ContactSection. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ContactSection.css");

const HTML = `
  <div class="cf-sec">
    <div class="cf-contact">
      <div>
        <div class="cf-title" style="font-size: 34px; line-height: 40px">Talk to us</div>
        <div class="cf-contact__ways">
          <a href="#"><svg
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
              <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
              <path d="m4 7 8 6 8-6"></path>
            </svg><span>hello@lightroom.com<small>Answer within one working day</small></span></a>
          <a href="#"><svg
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
              <path
                d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
              ></path>
            </svg><span>030 123 45 67<small>Mon to Fri, 09:00 to 17:00</small></span></a>
          <a href="#"><svg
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
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path>
              <circle cx="12" cy="9.5" r="2.5"></circle>
            </svg><span>Oudegracht 112, Utrecht<small>Five minutes from Utrecht Central</small></span></a>
        </div>
      </div>
      <div id="cs">
        <form>
          <div class="cf-field"><label for="csn">Name</label><input class="cf-input" id="csn" autocomplete="name"></div>
          <div class="cf-field">
            <label for="cse">Mail</label>
            <input class="cf-input" id="cse" type="email" autocomplete="email">
          </div>
          <div class="cf-field">
            <label for="csm">Message</label>
            <textarea class="cf-textarea" id="csm" rows="4"></textarea>
          </div>
          <div><button class="cf-btn cf-btn--primary" type="submit">Send message</button></div>
          <small class="cf-item__s" id="csx" style="min-height: 18px"></small>
        </form>
      </div>
    </div>
  </div>
`;

customElements.define("okk-contact-section", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      queryAll(".cf-contact__ways a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
      var w = query("#cs"),
        f = w.querySelector("form");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var n = query("#csn").value.trim(),
          m = query("#cse").value.trim(),
          x = query("#csx");
        if (!n || !/^\S+@\S+\.\S+$/.test(m)) {
          x.textContent = !n ? "Enter your name." : "Enter a mail address, like name@example.com.";
          return;
        }
        w.innerHTML =
          '<div class="cf-contact__ok"><div class="cf-h2">Thank you, ' +
          n.split(" ")[0].replace(/</g, "") +
          '.</div><p class="cf-sub" style="font-size:14px;margin:6px 0 0">Sanne reads your message and mails you back before 17:00 tomorrow at ' +
          m.replace(/</g, "") +
          ".</p></div>";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
