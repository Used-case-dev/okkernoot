/* Progress from Okkernoot, https://okkernoot.dev/lib/#/c/Progress. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Progress.css");

const HTML = `
  <div
    style="
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
    gap: 26px;
    width: 100%;
    max-width: 560px;
    margin: 0 auto;
    box-sizing: border-box;
  "
  >
    <div class="cf-pbar">
      <div class="cf-pbar__top">Storage<span>7 of 10 GB</span></div>
      <div class="cf-pbar__track">
        <i style="width: 41%"></i>
        <i class="b" style="width: 23%"></i>
        <i class="c" style="width: 6%"></i>
      </div>
      <div class="cf-pbar__legend">
        <span style="--c: var(--ink-strong)">Photos 4.1 GB</span>
        <span style="--c: var(--ink-muted)">Video 2.3 GB</span>
        <span style="--c: var(--ink-faint)">Other 0.6 GB</span>
      </div>
    </div>
    <div class="cf-pbar cf-pbar--warn">
      <div class="cf-pbar__top">AI credit this month<span>8,420 of 10,000</span></div>
      <div class="cf-pbar__track"><i style="width: 84.2%"></i></div>
      <div class="cf-pbar__legend">Full again on January 1. After that a new question waits until next month.</div>
    </div>
    <div>
      <div class="cf-meta" style="margin-bottom: 4px">Uploading</div>
      <div class="cf-rows" id="pgu">
        <div class="cf-upfile">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
            <path d="M14 3v5h5"></path>
          </svg>
          <div>
            <b>spring-brief.pdf<small>Ready</small></b>
          </div>
        </div>
        <div class="cf-upfile">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="4" y="5" width="16" height="14" rx="2.5"></rect>
            <circle cx="9" cy="10" r="1.5"></circle>
            <path d="m20 16-4.5-4.5L7 19"></path>
          </svg>
          <div>
            <b>morning-room.jpg<small data-p>38%</small></b>
            <div class="cf-pbar__track"><i style="width: 38%"></i></div>
          </div>
        </div>
        <div class="cf-upfile">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="6" width="13" height="12" rx="2.5"></rect>
            <path d="m16 10 5-3v10l-5-3"></path>
          </svg>
          <div>
            <b>vinyasa-class.mp4<small>Waiting</small></b>
            <div class="cf-pbar__track"><i style="width: 0"></i></div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-progress", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Progress";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var rows = query("#pgu").querySelectorAll(".cf-upfile"),
        k = 1,
        p = 38;
      var iv = repeat(function () {
        var r = rows[k];
        if (!r) {
          clearInterval(iv);
          return;
        }
        var s = r.querySelector("small"),
          i = r.querySelector("i");
        p = Math.min(100, p + 7);
        i.style.width = p + "%";
        s.textContent = p + "%";
        if (p >= 100) {
          s.textContent = "Ready";
          r.querySelector(".cf-pbar__track").remove();
          k++;
          p = 0;
        }
      }, 420);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
