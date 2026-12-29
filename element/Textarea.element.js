/* Textarea from Okkernoot, https://okkernoot.dev/lib/#/c/Textarea. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Textarea.css");

const HTML = `
  <div class="x-ta">
    <label for="ta-1">What went well?</label>
    <div>
      <textarea
        data-part="text"
        id="ta-1"
        maxlength="400"
        data-max="280"
        aria-describedby="ta-2"
        placeholder="Write it as you would say it"
      >The new menu. Three tables asked for the soup again, and one wanted to take it home.</textarea>
      <p id="ta-2"><svg viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="7"></circle>
          <circle cx="9" cy="9" r="7" pathLength="100"></circle>
        </svg><span></span></p>
    </div>
  </div>
`;

customElements.define("okk-textarea", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Textarea";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, () => {
      var w = document.currentScript.previousElementSibling, t = w.querySelector("textarea"), n = w.querySelector("span"), max = +t.dataset.max;
      /* It grows with what you write. The count only speaks when it gets close. */
      function fit() { if (!CSS.supports("field-sizing", "content")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; } var left = max - t.value.length; t.parentNode.classList.toggle("is-over", left < 0); t.parentNode.style.setProperty("--p", Math.min(100, t.value.length / max * 100)); n.textContent = left < 0 ? -left + " too many" : left <= 60 ? left + " left" : ""; }
      t.addEventListener("input", fit); fit();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
