/* ChatBubbles from Okkernoot, https://okkernoot.dev/lib/#/c/ChatBubbles. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ChatBubbles.css");

const HTML = `
  <div style="padding: 24px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-thread">
      <div class="cf-umsg">
        <div class="cf-umsg__b">Make a table of my campaigns this month</div>
        <div class="cf-acts2">
          <button data-part="copy" class="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:.cf-umsg__b">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>
          </button>
          <button data-part="edit" class="cf-ib" data-tip="Edit" aria-label="Edit">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="cf-amsg">
        <p>These are your three running campaigns, sorted by spend:</p>
        <table class="cf-clean" style="margin: 8px 0 6px">
          <tbody>
            <tr>
              <th>Campaign</th>
              <th>Platform</th>
              <th class="r">Spent</th>
              <th class="r">Leads</th>
            </tr>
            <tr>
              <td>Winter deal</td>
              <td style="white-space: nowrap"><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/meta.svg" alt="">Meta</td>
              <td class="r">$2,140</td>
              <td class="r">312</td>
            </tr>
            <tr>
              <td>Brand name</td>
              <td style="white-space: nowrap"><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/google.svg" alt="">Google</td>
              <td class="r">$980</td>
              <td class="r">140</td>
            </tr>
            <tr>
              <td>Decision makers</td>
              <td style="white-space: nowrap"><img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/linkedin.svg" alt="">LinkedIn</td>
              <td class="r">$1,320</td>
              <td class="r">58</td>
            </tr>
          </tbody>
        </table>
        <div class="cf-acts2">
          <button data-part="copy" class="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:p">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>
          </button>
          <button
            data-part="good-answer"
            class="cf-ib"
            data-tip="Good answer"
            aria-label="Good answer"
            data-toggle
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 10v11"></path>
              <path
                d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
              ></path>
            </svg>
          </button>
          <button
            data-part="bad-answer"
            class="cf-ib"
            data-tip="Bad answer"
            aria-label="Bad answer"
            data-toggle
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <g transform="rotate(180 12 12)">
                <path d="M7 10v11"></path>
                <path
                  d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                ></path>
              </g>
            </svg>
          </button>
          <button
            data-part="read-aloud"
            class="cf-ib"
            data-tip="Read aloud"
            aria-label="Read aloud"
            data-do="press"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H3v6h3l5 4z"></path>
              <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"></path>
            </svg>
          </button>
          <button
            data-part="share"
            class="cf-ib"
            data-tip="Share"
            aria-label="Share"
            data-do="copy:https://chat.example.com/g/winter-deal"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
            </svg>
          </button>
          <button data-part="again" class="cf-ib" data-tip="Again" aria-label="Again" data-again>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"></path>
              <path d="M21 3v5h-5"></path>
            </svg>
          </button>
          <button
            data-part="more"
            class="cf-ib"
            data-tip="More"
            aria-label="More"
            data-do="menu:Save as document|Send by mail|Report"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="1.2" fill="currentColor"></circle>
              <circle cx="12" cy="12" r="1.2" fill="currentColor"></circle>
              <circle cx="18" cy="12" r="1.2" fill="currentColor"></circle>
            </svg>
          </button>
        </div>
      </div>
      <div class="cf-umsg">
        <div class="cf-umsg__b">Which one should I scale up?</div>
        <div class="cf-acts2">
          <button data-part="copy" class="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:.cf-umsg__b">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>
          </button>
          <button data-part="edit" class="cf-ib" data-tip="Edit" aria-label="Edit">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="cf-amsg is-last">
        <p>Winter deal: it has the lowest cost per lead ($6.86) and conversion has gone up for three weeks. Raise the budget in steps of 20% and look again after four days.</p>
        <div class="cf-acts2">
          <button data-part="copy" class="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:p">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>
          </button>
          <button
            data-part="good-answer"
            class="cf-ib"
            data-tip="Good answer"
            aria-label="Good answer"
            data-toggle
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 10v11"></path>
              <path
                d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
              ></path>
            </svg>
          </button>
          <button
            data-part="bad-answer"
            class="cf-ib"
            data-tip="Bad answer"
            aria-label="Bad answer"
            data-toggle
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <g transform="rotate(180 12 12)">
                <path d="M7 10v11"></path>
                <path
                  d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                ></path>
              </g>
            </svg>
          </button>
          <button
            data-part="read-aloud"
            class="cf-ib"
            data-tip="Read aloud"
            aria-label="Read aloud"
            data-do="press"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H3v6h3l5 4z"></path>
              <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"></path>
            </svg>
          </button>
          <button
            data-part="share"
            class="cf-ib"
            data-tip="Share"
            aria-label="Share"
            data-do="copy:https://chat.example.com/g/winter-deal"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
            </svg>
          </button>
          <button data-part="again" class="cf-ib" data-tip="Again" aria-label="Again" data-again>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"></path>
              <path d="M21 3v5h-5"></path>
            </svg>
          </button>
          <button
            data-part="more"
            class="cf-ib"
            data-tip="More"
            aria-label="More"
            data-do="menu:Save as document|Send by mail|Report"
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="1.2" fill="currentColor"></circle>
              <circle cx="12" cy="12" r="1.2" fill="currentColor"></circle>
              <circle cx="18" cy="12" r="1.2" fill="currentColor"></circle>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-chat-bubbles", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ChatBubbles";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll, onPage }) => {
      queryAll("[data-toggle]").forEach(function (b) {
        b.addEventListener("click", function () {
          var on = b.getAttribute("aria-pressed") !== "true";
          b.parentNode.querySelectorAll("[data-toggle]").forEach(function (x) {
            x.setAttribute("aria-pressed", "false");
          });
          b.setAttribute("aria-pressed", on);
        });
      });
      onPage(document, "click", function (e) {
        var a = e.target.closest("[data-again]"),
          b = e.target.closest('[aria-label="Edit"]');
        if (a) {
          var m = a.closest(".cf-amsg");
          m.querySelectorAll("p,table").forEach(function (x) {
            x.animate(
              [
                { opacity: 0.15, filter: "blur(4px)" },
                { opacity: 1, filter: "none" },
              ],
              { duration: 900, easing: "ease-out" },
            );
          });
        }
        if (b) {
          var t = b.closest(".cf-umsg").querySelector(".cf-umsg__b"),
            on = t.contentEditable !== "true";
          t.contentEditable = on; t.dataset.part = "question";
          b.setAttribute("aria-pressed", on);
          if (on) {
            t.focus();
            getSelection().selectAllChildren(t);
          } else ContentFirst.toast("Saved");
        }
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
