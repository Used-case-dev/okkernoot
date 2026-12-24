/* Checkbox from Okkernoot, https://okkernoot.dev/lib/#/c/Checkbox. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Checkbox.css");

const HTML = `
  <div
    style="
    padding: 28px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 40px;
    width: 100%;
    max-width: 585px;
    margin: 0 auto;
    box-sizing: border-box;
  "
  >
    <div>
      <div class="cf-meta" style="margin-bottom: 14px">Mail me about</div>
      <div class="cf-checks">
        <label class="cf-check"><input data-part="option" type="checkbox" id="cka">All</label>
        <div class="cf-checks cf-checks--in" id="ckg">
          <label class="cf-check"><input data-part="option" type="checkbox" checked>A new comment</label>
          <label class="cf-check"><input data-part="option" type="checkbox" checked>A task for me</label>
          <label class="cf-check"><input data-part="option" type="checkbox">The weekly overview</label>
          <label class="cf-check"><input data-part="option" type="checkbox">Product news</label>
        </div>
      </div>
    </div>
    <div>
      <div class="cf-meta" style="margin-bottom: 14px">Who sees this project</div>
      <div class="cf-checks" role="radiogroup">
        <label class="cf-check cf-radio-row">
          <input data-part="option" type="radio" name="access" checked>
          <div><b>Only you</b><span>Nobody else sees it.</span></div>
        </label>
        <label class="cf-check cf-radio-row">
          <input data-part="option" type="radio" name="access">
          <div><b>Your team</b><span>Everyone at Studio North.</span></div>
        </label>
        <label class="cf-check cf-radio-row">
          <input data-part="option" type="radio" name="access">
          <div><b>Everyone with the link</b><span>Also without an account.</span></div>
        </label>
      </div>
    </div>
  </div>
`;

customElements.define("okk-checkbox", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Checkbox";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var a = query("#cka"),
        g = query("#ckg").querySelectorAll("input");
      function sync() {
        var n = [].filter.call(g, function (x) {
          return x.checked;
        }).length;
        a.checked = n === g.length;
        a.indeterminate = n > 0 && n < g.length;
      }
      a.addEventListener("change", function () {
        g.forEach(function (x) {
          x.checked = a.checked;
        });
        sync();
      });
      g.forEach(function (x) {
        x.addEventListener("change", sync);
      });
      sync();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
