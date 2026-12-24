/* Dialog from Okkernoot, https://okkernoot.dev/lib/#/c/Dialog. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Dialog.css");

const HTML = `
  <div style="position: relative; min-height: max(300px, 100vh); display: grid; place-items: center">
    <div class="cf-scrim"></div>
    <div class="cf-dialog">
      <div class="cf-h2">Delete project?</div>
      <p class="cf-sub" style="font-size: 14px">Project framework and its 11 tasks will be deleted. You cannot undo this.</p>
      <div class="cf-dialog__actions">
        <button data-part="cancel" class="cf-btn">Cancel</button>
        <button data-part="delete" class="cf-btn cf-btn--danger">Delete</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-dialog", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Dialog";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var d = query(".cf-dialog"),
        s = query(".cf-scrim"),
        w = d.parentNode,
        b = d.querySelectorAll("button"),
        o = document.createElement("button"); o.dataset.part = "delete-project";
      o.className = "cf-btn cf-btn--soft";
      o.type = "button";
      o.textContent = "Delete project";
      o.style.position = "absolute";
      o.hidden = true;
      w.appendChild(o);
      d.setAttribute("role", "alertdialog");
      d.setAttribute("aria-modal", "true");
      function set(v) {
        d.hidden = s.hidden = !v;
        d.style.display = s.style.display = v ? "" : "none";
        o.hidden = v;
        (v ? b[0] : o).focus({ preventScroll: true });
      }
      b[0].onclick = function () {
        ContentFirst.smooth(function () {
          set(false);
        });
      };
      b[1].onclick = function () {
        ContentFirst.smooth(function () {
          set(false);
        });
        ContentFirst.toast("Project deleted");
      };
      o.onclick = function () {
        set(true);
      };
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape" && o.hidden) set(false);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
