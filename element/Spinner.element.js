/* Spinner from Okkernoot, https://okkernoot.dev/lib/#/c/Spinner. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Spinner.css");

const HTML = `
  <div class="x-sp" role="status"><b class="sr">Loading</b> <span>
      <svg class="arc" viewBox="0 0 34 34" aria-hidden="true">
        <circle class="rest" cx="17" cy="17" r="15" style="stroke-dasharray:none;animation:none"></circle>
        <circle cx="17" cy="17" r="15"></circle>
      </svg>
    </span> <span>
      <svg class="rays" viewBox="0 0 34 34" aria-hidden="true">
        <path style="--i:0" d="M17 2v7"></path>
        <path style="--i:1" d="M27.600 6.400 22.700 11.300"></path>
        <path style="--i:2" d="M32 17h-7"></path>
        <path style="--i:3" d="m27.600 27.600-4.900-4.900"></path>
        <path style="--i:4" d="M17 32v-7"></path>
        <path style="--i:5" d="m6.400 27.600 4.900-4.900"></path>
        <path style="--i:6" d="M2 17h7"></path>
        <path style="--i:7" d="m6.400 6.400 4.900 4.900"></path>
      </svg>
    </span> <span><b class="dots"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></b></span> <span><b class="bars"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i></b></span> <span>
      <b class="grid"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:7"></i><i style="--i:8"></i><i style="--i:3"></i><i style="--i:6"></i><i style="--i:5"></i><i style="--i:4"></i></b>
    </span> <span><b class="orb"></b></span><span><b class="duo"><i></i><i></i></b></span><span><b class="line"></b></span></div>
`;

customElements.define("okk-spinner", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Spinner";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
