/* Upload from Okkernoot, https://okkernoot.dev/lib/#/c/Upload. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Upload.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 440px; margin: 0 auto; box-sizing: border-box">
    <div data-part="drop-file" class="cf-drop">
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 16V5M8 9l4-4 4 4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"></path>
      </svg>
      <div style="font: 500 14px/20px var(--font-sans); color: var(--ink-strong)">Drop files here</div>
      <div class="cf-sub" style="font-size: 13px">or <a data-part="choose-computer" class="cf-link">choose from your computer</a></div>
    </div>
    <div class="cf-list">
      <div class="cf-file">
        <img
          src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
          alt=""
          width="32"
          height="32"
          style="border-radius: 8px; object-fit: cover"
        >
        <div>
          <div class="cf-item__t" style="font-weight: 400">store-image-1.png</div>
          <div class="cf-progress"><i style="width: 72%"></i></div>
        </div>
        <span class="cf-kbd">72%</span>
      </div>
      <div class="cf-file">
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
          <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"></path>
        </svg>
        <div>
          <div class="cf-item__t" style="font-weight: 400">framework.pdf</div>
          <div class="cf-item__s">2.4 MB</div>
        </div>
        <button
          data-part="delete"
          class="cf-ib"
          data-tip="Delete"
          aria-label="Delete"
          data-do="remove:.cf-file:File deleted"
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
            <path d="M6 6l12 12M18 6 6 18"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-upload", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Upload";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var d = query(".cf-drop");
      ["dragenter", "dragover"].forEach(function (t) {
        d.addEventListener(t, function (e) {
          e.preventDefault();
          d.classList.add("is-over");
        });
      });
      ["dragleave", "drop"].forEach(function (t) {
        d.addEventListener(t, function (e) {
          e.preventDefault();
          d.classList.remove("is-over");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
