/* FormPanel from Okkernoot, https://okkernoot.dev/lib/#/c/FormPanel. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FormPanel.css");

const HTML = `
  <div class="cf-fpanel" id="fp">
    <div class="cf-fpanel__bg">
      <div class="cf-scr__h">
        <h2 style="margin: 0 auto 0 0; font: 400 26px/32px var(--font-sans); letter-spacing: -0.04em">Companies</h2>
        <button data-part="add-company" class="cf-btn cf-btn--primary" type="button" data-o>Add a company</button>
      </div>
      <div class="cf-rows" id="fpl"></div>
    </div>
    <form data-part="add-company" class="cf-fpanel__p" aria-label="Add a company">
      <div style="display: flex; align-items: center">
        <div class="cf-h2" style="margin-right: auto">New company</div>
        <button data-part="close" class="cf-ib" type="button" aria-label="Close" data-x>
          <svg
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
            <path d="m7 7 10 10M17 7 7 17"></path>
          </svg>
        </button>
      </div>
      <label>Website<input data-part="url" class="cf-input" name="url" value="figma.com" autocomplete="off"></label>
      <div class="cf-fpanel__hit"></div>
      <div class="cf-fpanel__2">
        <label>Name<input data-part="name" class="cf-input" name="name" value="Figma"></label>
        <label>People<button
            data-part="more-than"
            class="cf-select"
            type="button"
            data-do="menu:1 to 10|11 to 50|51 to 200|More than 200"
            data-set
          >More than 200 <svg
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
              <path d="m7 10 5 5 5-5"></path>
          </svg></button></label>
      </div>
      <label>Who looks after them<button
          data-part="person"
          class="cf-select"
          type="button"
          data-do="menu:Emma Jansen|David Smith|Lina Baker"
          data-set
        >Emma Jansen <svg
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
            <path d="m7 10 5 5 5-5"></path>
        </svg></button></label>
      <label>Note<textarea data-part="note" class="cf-textarea" rows="3" placeholder="How did you meet them?"></textarea></label>
      <div style="display: flex; gap: 8px; margin-top: auto; justify-content: flex-end">
        <button data-part="cancel" class="cf-btn" type="button" data-x>Cancel</button>
        <button data-part="add" class="cf-btn cf-btn--primary" type="submit">Add</button>
      </div>
    </form>
  </div>
`;

customElements.define("okk-form-panel", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FormPanel";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var K = {
          "figma.com": ["Figma", "Design software, San Francisco", "figma"],
          "notion.so": ["Notion", "Notes and documents, San Francisco", "notion"],
          "stripe.com": ["Stripe", "Payments, Dublin", "stripe"],
          "linear.app": ["Linear", "Planning for software teams", "linear"],
          "slack.com": ["Slack", "Chat for teams", "slack"],
        },
        L = [
          ["Notion", "notion"],
          ["Linear", "linear"],
          ["Slack", "slack"],
          ["GitHub", "github"],
          ["Stripe", "stripe"],
          ["Zoom", "zoom"],
        ],
        w = query("#fp"),
        f = w.querySelector("form"),
        h = w.querySelector(".cf-fpanel__hit"),
        l = query("#fpl");
      function row() {
        l.innerHTML = L.map(function (c) {
          return (
            '<div class="cf-item">' +
            (c[1]
              ? '<img src="https://okkernoot.dev/lib/media/brands-color/' + c[1] + '.svg" width="22" height="22" alt="">'
              : '<span class="cf-av cf-av--sm">' + c[0][0] + "</span>") +
            '<div><div class="cf-item__t"></div></div></div>'
          );
        }).join("");
        l.querySelectorAll(".cf-item__t").forEach(function (t, i) {
          t.textContent = L[i][0];
        });
      }
      function look() {
        var u = f.url.value
            .trim()
            .toLowerCase()
            .replace(/^https?:\/\//, "")
            .replace(/^www\./, "")
            .replace(/\/.*$/, ""),
          k = K[u];
        if (k) {
          h.innerHTML =
            '<img src="https://okkernoot.dev/lib/media/brands-color/' +
            k[2] +
            '.svg" width="26" height="26" alt=""><span>' +
            k[0] +
            "<small>" +
            k[1] +
            "</small></span>";
          f.name.value = k[0];
        } else
          h.innerHTML =
            "<span>" +
            (u.indexOf(".") > 0 ? "We do not know this one yet" : "Type a web address") +
            "<small>" +
            (u.indexOf(".") > 0 ? "Fill in the name yourself" : "For example notion.so") +
            "</small></span>";
        h.dataset.b = k ? k[2] : "";
      }
      function open(o) {
        w.classList.toggle("is-shut", !o);
        f.inert = !o;
        if (o) f.url.focus({ preventScroll: true });
        else w.querySelector("[data-o]").focus({ preventScroll: true });
      }
      f.url.addEventListener("input", look);
      w.addEventListener("click", function (e) {
        if (e.target.closest("[data-o]")) open(true);
        if (e.target.closest("[data-x]")) open(false);
      });
      w.addEventListener("keydown", function (e) {
        if (e.key === "Escape") open(false);
      });
      f.onsubmit = function (e) {
        e.preventDefault();
        if (!f.name.value.trim()) {
          f.name.focus();
          return;
        }
        L.unshift([f.name.value.trim(), h.dataset.b]);
        row();
        open(false);
        ContentFirst.toast("Company added");
      };
      row();
      look();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
