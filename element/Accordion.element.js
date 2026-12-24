/* Accordion from Okkernoot, https://okkernoot.dev/lib/#/c/Accordion. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Accordion.css");

const HTML = `
  <div style="padding: 16px 28px; width: 100%; max-width: 679px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-accordion" id="acc">
      <details open>
        <summary data-part="question">
          <span>What do I bring to class?</span>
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
          <div>Easy clothes and a bottle of water. Mats, blocks and blankets are ready in the room.</div>
        </div>
      </details>
      <details>
        <summary data-part="question">
          <span>Can I cancel a class?</span>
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
          <div>Up to 12 hours before, then the class goes back on your card. After that it counts.</div>
        </div>
      </details>
      <details>
        <summary data-part="question">
          <span>Can I get in with a wheelchair?</span>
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
          <div>Yes. The entrance is at street level and there is an adapted toilet next to the changing room.</div>
        </div>
      </details>
      <details>
        <summary data-part="question">
          <span>Where can I park?</span>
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
          <div>In the garage on Mariaplaats, five minutes on foot. Bikes can go in the rack at the door.</div>
        </div>
      </details>
    </div>
  </div>
`;

customElements.define("okk-accordion", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Accordion";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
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
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
