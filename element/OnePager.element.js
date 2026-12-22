/* OnePager from Okkernoot, https://okkernoot.dev/lib/#/c/OnePager. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OnePager.css");

const HTML = `
  <div class="cf-1pg" id="op">
    <nav class="cf-hro__n">
      <b>Studio North</b>
      <a href="#" data-do="toast:Product">Product</a>
      <a href="#" data-do="toast:Price">Price</a>
      <button class="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
    </nav>
    <section class="cf-hro__t">
      <span class="cf-1pg__n">1. The promise, in eight words, and one button</span>
      <h1>Your whole team on one schedule</h1>
      <p style="--i: 1">Drag a visit to someone who has time. Their phone knows it before you let go.</p>
      <button class="cf-lbtn" style="--i: 2" type="button" data-do="toast:Your free studio is ready">Start for free</button>
    </section>
    <section style="padding-top: clamp(36px, 5vw, 60px)">
      <span class="cf-1pg__n">2. The product itself, large</span>
      <div
        class="cf-hro__s"
        style="
        margin-top: 0;
        border-radius: 24px;
        box-shadow:
          0 0 0 1px var(--line),
          0 40px 80px -50px rgba(10, 10, 11, 0.35);
      "
      >
        <img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="The schedule">
      </div>
    </section>
    <section class="cf-pg" style="padding-top: 70px">
      <span class="cf-1pg__n">3. Three reasons, each with a picture</span>
      <div class="cf-soc">
        <div class="p">
          <img src="https://okkernoot.dev/lib/media/photos/barber.jpg" alt="">
          <span></span>
          <strong>Nobody shows up twice</strong>
        </div>
        <div class="w">
          <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="">
          <strong>Clients choose their own time</strong>
          <span>At night as well</span>
        </div>
        <div class="n">
          <span>Missed visits</span>
          <div>
            <big>1</big>
            <p>a month. It was nine before the schedule moved to everyone's phone.</p>
          </div>
          <span>Home Care West</span>
        </div>
      </div>
    </section>
    <section>
      <span class="cf-1pg__n">4. One real voice with a face</span>
      <figure class="cf-1pg__q" style="margin: 0 auto">
        <blockquote>I used to spend Sunday evening on the schedule. Now I look at it on Monday, with coffee.</blockquote>
        <figcaption>
          <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">
          <span><b>Emma Jansen</b>Planner at Home Care West</span>
        </figcaption>
      </figure>
    </section>
    <section class="cf-pg" style="max-width: 760px">
      <span class="cf-1pg__n">5. The price, without a form</span>
      <div class="cf-prc" style="margin: 0">
        <div>
          <h3>Start</h3>
          <strong>$0</strong>
          <span>For as long as you want</span>
          <ul>
            <li><svg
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
                <path d="m5 12.5 4.5 4.500L19 7.5"></path>
              </svg>10 bookings a month</li>
            <li><svg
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
                <path d="m5 12.5 4.5 4.500L19 7.5"></path>
              </svg>Your own page</li>
          </ul>
          <button class="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
        </div>
        <div class="is-pick">
          <h3>Studio</h3>
          <strong>$39</strong>
          <span>per month</span>
          <ul>
            <li><svg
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
                <path d="m5 12.5 4.5 4.500L19 7.5"></path>
              </svg>Unlimited bookings</li>
            <li><svg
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
                <path d="m5 12.5 4.5 4.500L19 7.5"></path>
              </svg>Payments and invoices</li>
          </ul>
          <button class="cf-lbtn" type="button" data-do="toast:14 days for free">Try 14 days</button>
        </div>
      </div>
    </section>
    <section class="cf-1pg__e">
      <span class="cf-1pg__n">6. The promise again, and the same button</span>
      <h2>Take your Sunday evening back</h2>
      <button class="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
    </section>
    <div class="cf-1pg__t"><button class="cf-frost" type="button" aria-pressed="false">Show notes</button></div>
  </div>
`;

customElements.define("okk-one-pager", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#op"),
        b = w.querySelector(".cf-1pg__t button");
      b.onclick = function () {
        var o = w.classList.toggle("is-notes");
        b.setAttribute("aria-pressed", o);
        b.textContent = o ? "Hide notes" : "Show notes";
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
