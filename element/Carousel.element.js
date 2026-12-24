/* Carousel from Okkernoot, https://okkernoot.dev/lib/#/c/Carousel. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Carousel.css");

const HTML = `
  <div style="padding: 24px 28px">
    <div class="cf-carousel" id="car">
      <div class="cf-carousel__head">
        <div class="cf-h1">New in</div>
        <button
          data-part="previous"
          class="cf-ib"
          type="button"
          data-tip="Previous"
          aria-label="Previous"
          data-m="-1"
        >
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
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
        <button
          data-part="next"
          class="cf-ib"
          type="button"
          data-tip="Next"
          data-tip-align="end"
          aria-label="Next"
          data-m="1"
        >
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
            <path d="m10 6 6 6-6 6"></path>
          </svg>
        </button>
      </div>
      <div class="cf-carousel__track" tabindex="0" aria-label="Products">
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/chair.jpg" alt="Oak chair">
          <b>Oak chair</b>
          <span>$289</span>
        </div>
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/vase.jpg" alt="Clay vase">
          <b>Clay vase</b>
          <span>$64</span>
        </div>
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/headphones.jpg" alt="Headphones">
          <b>Headphones</b>
          <span>$179</span>
        </div>
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/plant.jpg" alt="Potted plant">
          <b>Potted plant</b>
          <span>$38</span>
        </div>
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/backpack.jpg" alt="Backpack">
          <b>Canvas backpack</b>
          <span>$119</span>
        </div>
        <div class="cf-carousel__item">
          <img src="https://okkernoot.dev/lib/media/products/sneaker.jpg" alt="Sneaker">
          <b>White sneaker</b>
          <span>$139</span>
        </div>
      </div>
      <div class="cf-carousel__dots" aria-hidden="true"></div>
    </div>
  </div>
`;

customElements.define("okk-carousel", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Carousel";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var c = query("#car"),
        t = c.querySelector(".cf-carousel__track"),
        items = t.children,
        dots = c.querySelector(".cf-carousel__dots"),
        bs = c.querySelectorAll("[data-m]");
      for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement("i"));
      function cur() {
        var x = t.scrollLeft,
          best = 0;
        for (var i = 0; i < items.length; i++)
          if (Math.abs(items[i].offsetLeft - t.offsetLeft - x) < Math.abs(items[best].offsetLeft - t.offsetLeft - x))
            best = i;
        return best;
      }
      function draw() {
        var k = cur();
        dots.querySelectorAll("i").forEach(function (d, i) {
          d.classList.toggle("on", i === k);
        });
        bs[0].disabled = t.scrollLeft < 4;
        bs[1].disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
      }
      c.addEventListener("click", function (e) {
        var b = e.target.closest("[data-m]");
        if (!b) return;
        var k = Math.max(0, Math.min(items.length - 1, cur() + +b.dataset.m));
        t.scrollLeft = items[k].offsetLeft - t.offsetLeft;
      });
      t.addEventListener("scroll", function () {
        requestAnimationFrame(draw);
      });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          bs[e.key === "ArrowRight" ? 1 : 0].click();
        }
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
