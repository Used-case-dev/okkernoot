/* AvatarUpload from Okkernoot, https://okkernoot.dev/lib/#/c/AvatarUpload. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "AvatarUpload.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 290px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-avup" id="avu">
      <button data-part="change-photo" class="cf-avup__ph" type="button" aria-label="Change photo">
        <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma Jansen">
        <svg class="cf-avup__ring" viewBox="0 0 72 72" aria-hidden="true">
          <circle cx="36" cy="36" r="33" stroke-dasharray="207" stroke-dashoffset="207"></circle>
        </svg>
      </button>
      <input data-part="file" type="file" accept="image/*" hidden>
      <div class="cf-avup__t">
        <b>Emma Jansen</b>
        <span id="avs">JPG or PNG, up to 5 MB</span>
        <div class="cf-avup__acts">
          <button data-part="change-photo" class="cf-btn cf-btn--text" type="button" id="avc">Change photo</button>
          <button
            data-part="delete"
            class="cf-btn cf-btn--text"
            type="button"
            id="avd"
            style="color: var(--ink-muted)"
          >Delete</button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-avatar-upload", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "AvatarUpload";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#avu"),
        ph = w.querySelector(".cf-avup__ph"),
        img = ph.querySelector("img"),
        ring = ph.querySelector("circle"),
        f = w.querySelector("input"),
        s = query("#avs"),
        src = img.src;
      function pick() {
        f.click();
      }
      ph.onclick = pick;
      query("#avc").onclick = pick;
      function upload(url) {
        w.classList.add("is-busy");
        s.textContent = "Uploading";
        var t0 = performance.now();
        (function step(t) {
          var k = Math.min(1, (t - t0) / 1400);
          ring.style.strokeDashoffset = 207 * (1 - k);
          if (k < 1) return requestAnimationFrame(step);
          img.src = url;
          ph.classList.remove("cf-av--g1");
          img.hidden = false;
          w.classList.remove("is-busy");
          ring.style.strokeDashoffset = 207;
          s.textContent = "Saved";
        })(t0);
      }
      f.addEventListener("change", function () {
        if (f.files[0]) upload(URL.createObjectURL(f.files[0]));
      });
      query("#avd").onclick = function () {
        img.hidden = true;
        ph.classList.add("cf-av--g1");
        s.textContent = "Photo deleted. JPG or PNG, up to 5 MB";
      };
      ph.addEventListener("dragover", function (e) {
        e.preventDefault();
      });
      ph.addEventListener("drop", function (e) {
        e.preventDefault();
        var x = e.dataTransfer.files[0];
        if (x) upload(URL.createObjectURL(x));
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
