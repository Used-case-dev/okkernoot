/* Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Toggle.css");

const HTML = `
  <div class="x-to" id="x-to"><label>
      <span><b>Tell me about new bookings</b>On your phone, right away</span>
      <button
        data-part="option"
        class="x-to__k"
        type="button"
        role="switch"
        aria-checked="true"
        aria-label="Tell me about new bookings"
      ></button>
    </label> <label>
      <span><b>Sound</b><span data-l>Quiet until you turn it on</span></span>
      <button
        data-part="option"
        class="x-to__k"
        type="button"
        role="switch"
        aria-checked="false"
        aria-label="Sound"
      ></button>
    </label> <label>
      <span><b data-n>By day</b>Lights and colors go along</span>
      <button
        data-part="option"
        class="x-to__k x-to__s"
        type="button"
        role="switch"
        aria-checked="false"
        aria-label="Night"
      >
        <i></i>
      </button>
    </label> <label>
      <span><b>Backup</b>Comes with a plan</span>
      <button
        data-part="option"
        class="x-to__k"
        type="button"
        role="switch"
        aria-checked="false"
        aria-label="Backup"
        disabled
      ></button>
    </label></div>
`;

customElements.define("okk-toggle", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Toggle";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-to");
      w.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || b.disabled) return;
        var on = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", on);
        var r = b.parentElement, l = r.querySelector("[data-l]"), n = r.querySelector("[data-n]"); if (l) l.textContent = on ? "A soft bell for every booking" : "Quiet until you turn it on"; if (n) n.textContent = on ? "By night" : "By day";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
