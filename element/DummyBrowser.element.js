/* DummyBrowser from Okkernoot, https://okkernoot.dev/lib/#/c/DummyBrowser. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "DummyBrowser.css");

const HTML = `
  <div
    style="padding: clamp(16px, 3vw, 28px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px"
  >
    <div class="cf-two2">
      <div>
        <div class="cf-stage2 cf-stage2--sky" style="height: 380px">
          <div class="cf-win">
            <div class="cf-win__bar">
              <div class="cf-win__dots"><i></i><i></i><i></i></div>
              <div class="cf-win__url"><svg
                  viewBox="0 0 24 24"
                  width="11"
                  height="11"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                </svg>lumen.studio</div>
              <div class="cf-win__tools">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
            </div>
            <div class="cf-site">
              <div class="cf-site__nav">
                <b>Lumen</b>
                <span>Product</span>
                <span>Prices</span>
                <span>Customers</span>
                <button data-part="try-for-free" class="cf-btn cf-btn--primary" data-do="busy:Trial started">Try for free</button>
              </div>
              <div class="cf-site__hero">
                <div>
                  <h4>Light that moves along with your day</h4>
                  <p>Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                  <button
                    data-part="see-the-lamps"
                    class="cf-btn cf-btn--primary"
                    data-do="toast:Opens the collection"
                  >See the lamps</button>
                </div>
                <div
                  class="cf-site__img"
                  style="background-image: url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div
          class="cf-stage2 cf-stage2--sky"
          style="height: 380px; padding-top: 28px; align-items: flex-start; background: #f1f0ee"
        >
          <div class="cf-phone3">
            <div class="cf-phone3__s">
              <div
                style="height: 190px; background: url(https://okkernoot.dev/lib/media/products/sneaker.jpg) center/cover"
              ></div>
              <div style="padding: 16px 16px 0">
                <div class="cf-meta">Running</div>
                <div style="font: 500 19px/23px var(--font-sans); letter-spacing: -0.02em; margin: 4px 0 2px">Runner Air</div>
                <div style="font: 400 13px/18px var(--font-sans); color: #6b6d72">Light knit, springs back</div>
                <div
                  style="display: flex; align-items: center; justify-content: space-between; margin-top: 16px"
                >
                  <b style="font: 500 18px/20px var(--font-sans)">$139</b>
                  <button data-part="add-to-bag" class="cf-btn cf-btn--primary" data-do="busy:In your bag">Add to bag</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-two2">
      <div>
        <div class="cf-stage2 cf-stage2--ink" style="height: 330px">
          <div class="cf-win cf-win--dark">
            <div class="cf-win__bar">
              <div class="cf-win__dots"><i></i><i></i><i></i></div>
              <div class="cf-win__url"><svg
                  viewBox="0 0 24 24"
                  width="11"
                  height="11"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                </svg>atelier.shop</div>
              <div class="cf-win__tools">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
            </div>
            <div class="cf-site">
              <div class="cf-site__nav">
                <b>Atelier</b>
                <span>Living</span>
                <span>Audio</span>
                <span>Bags</span>
                <button data-part="bag" class="cf-btn cf-btn--white" data-do="toast:Your bag has 2 lamps">Bag</button>
              </div>
              <div class="cf-site__grid">
                <div>
                  <div style="background-image: url(https://okkernoot.dev/lib/media/products/chair.jpg)"></div>
                  <small><span>Lounge chair Oak</span><span style="opacity: 0.6">$749</span></small>
                </div>
                <div>
                  <div style="background-image: url(https://okkernoot.dev/lib/media/products/headphones.jpg)"></div>
                  <small><span>Headphones Calm</span><span style="opacity: 0.6">$229</span></small>
                </div>
                <div>
                  <div style="background-image: url(https://okkernoot.dev/lib/media/products/vase.jpg)"></div>
                  <small><span>Vase Dune</span><span style="opacity: 0.6">$64</span></small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div
          class="cf-stage2 cf-stage2--photo"
          style="height: 330px; background-image: url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)"
        >
          <div class="cf-win cf-win--glass">
            <div class="cf-win__bar">
              <div class="cf-win__dots"><i></i><i></i><i></i></div>
              <div class="cf-win__url"><svg
                  viewBox="0 0 24 24"
                  width="11"
                  height="11"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                </svg>lumen.studio</div>
              <div class="cf-win__tools">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
            </div>
            <div class="cf-site">
              <div class="cf-site__nav">
                <b>Lumen</b>
                <span>Product</span>
                <span>Prices</span>
                <span>Customers</span>
                <button data-part="try-for-free" class="cf-btn cf-btn--primary" data-do="busy:Trial started">Try for free</button>
              </div>
              <div class="cf-site__hero">
                <div>
                  <h4>Light that moves along with your day</h4>
                  <p>Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                  <button
                    data-part="see-the-lamps"
                    class="cf-btn cf-btn--primary"
                    data-do="toast:Opens the collection"
                  >See the lamps</button>
                </div>
                <div
                  class="cf-site__img"
                  style="background-image: url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
      <div
        class="cf-stage2 cf-stage2--sky cf-tilt"
        style="height: 340px; padding: 40px 120px 0; align-items: flex-start; background: #f4f1ec"
      >
        <div class="cf-win">
          <div class="cf-win__bar">
            <div class="cf-win__dots"><i></i><i></i><i></i></div>
            <div class="cf-win__url"><svg
                viewBox="0 0 24 24"
                width="11"
                height="11"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
              </svg>atelier.shop</div>
            <div class="cf-win__tools">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </div>
          </div>
          <div class="cf-site">
            <div class="cf-site__nav">
              <b>Atelier</b>
              <span>Living</span>
              <span>Audio</span>
              <span>Bags</span>
              <button data-part="bag" class="cf-btn cf-btn--primary" data-do="toast:Your bag has 2 lamps">Bag</button>
            </div>
            <div class="cf-site__grid">
              <div>
                <div style="background-image: url(https://okkernoot.dev/lib/media/products/chair.jpg)"></div>
                <small><span>Lounge chair Oak</span><span style="opacity: 0.6">$749</span></small>
              </div>
              <div>
                <div style="background-image: url(https://okkernoot.dev/lib/media/products/headphones.jpg)"></div>
                <small><span>Headphones Calm</span><span style="opacity: 0.6">$229</span></small>
              </div>
              <div>
                <div style="background-image: url(https://okkernoot.dev/lib/media/products/vase.jpg)"></div>
                <small><span>Vase Dune</span><span style="opacity: 0.6">$64</span></small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-dummy-browser", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "DummyBrowser";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
