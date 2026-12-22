/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Faq.css");

const HTML = `
  <div class="cf-sec">
    <div class="cf-faqsec">
      <div>
        <div class="cf-title" style="font-size: 34px; line-height: 40px">Questions</div>
        <p class="cf-sub" style="margin-top: 10px">Is your question not here? Mail <a class="cf-link" href="#">hello@lightroom.com</a>, we answer within one working day.</p>
      </div>
      <div class="cf-accordion" id="fq">
        <details open>
          <summary>
            <span>Can I cancel every month?</span>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </summary>
          <div class="cf-accordion__body">
            <div>Yes, in your settings. You pay until the end of the month and keep everything until then.</div>
          </div>
        </details>
        <details>
          <summary>
            <span>Do I get my money back if it does not fit?</span>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </summary>
          <div class="cf-accordion__body">
            <div>Within 14 days of your first payment you get everything back, no questions asked.</div>
          </div>
        </details>
        <details>
          <summary>
            <span>What happens with the data of my members?</span>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </summary>
          <div class="cf-accordion__body">
            <div>It is on servers in the EU and it is yours. You can always export it or have it deleted.</div>
          </div>
        </details>
        <details>
          <summary>
            <span>Can I move over from my current system?</span>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14"></path>
            </svg>
          </summary>
          <div class="cf-accordion__body">
            <div>Yes. You import members and class cards with a CSV file. With Team we do it for you.</div>
          </div>
        </details>
      </div>
    </div>
  </div>
`;

customElements.define("okk-faq", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      queryAll(".cf-accordion details").forEach(function (d) {
        var s = d.querySelector("summary"),
          b = d.querySelector(".cf-accordion__body");
        s.addEventListener("click", function (e) {
          e.preventDefault();
          if (d.open) {
            b.style.height = b.scrollHeight + "px";
            requestAnimationFrame(function () {
              b.style.height = "0px";
            });
            setTimeout(function () {
              d.open = false;
              b.style.height = "";
            }, 320);
          } else {
            d.open = true;
            var h = b.scrollHeight;
            b.style.height = "0px";
            requestAnimationFrame(function () {
              b.style.height = h + "px";
            });
            setTimeout(function () {
              b.style.height = "";
            }, 320);
          }
        });
      });
      query(".cf-link").addEventListener("click", function (e) {
        e.preventDefault();
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
