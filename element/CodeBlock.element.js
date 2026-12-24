/* CodeBlock from Okkernoot, https://okkernoot.dev/lib/#/c/CodeBlock. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CodeBlock.css");

const HTML = `
  <div style="padding: 24px; width: 100%; max-width: 620px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-code">
      <div class="cf-code__head">
        <span class="cf-code__lang">JavaScript</span>
        <button data-part="copy" class="cf-ib" id="cp" data-tip="Copy" aria-label="Copy">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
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
      </div>
      <pre><span class="l"><span class="c">// Load the system on every page</span></span><span class="l"><span class="k">import</span> <span class="s">"./tokens.css"</span>;</span><span class="l"><span class="k">import</span> <span class="s">"./bundle.css"</span>;</span><span class="l"></span><span class="l"><span class="k">const</span> page = document.<span class="n">querySelector</span>(<span class="s">".cf-page"</span>);</span><span class="l">page.classList.<span class="n">add</span>(<span class="s">"cf-stagger"</span>);</span></pre>
    </div>
    <p class="cf-sub" style="font-size: 13.5px; margin-top: 14px">Inline: put <code
        style="
        font: 400 13px/20px var(--font-mono);
        background: var(--surface-chip);
        border-radius: 5px;
        padding: 1px 5px;
      "
      >cf-stagger</code> on a list.</p>
  </div>
`;

customElements.define("okk-code-block", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CodeBlock";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var b = query("#cp");
      b.addEventListener("click", function () {
        b.setAttribute("data-tip", "Copied");
        b.classList.add("is-tip");
        setTimeout(function () {
          b.setAttribute("data-tip", "Copy");
          b.classList.remove("is-tip");
        }, 1400);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
