/* Rating from Okkernoot, https://okkernoot.dev/lib/#/c/Rating. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Rating.css");

const HTML = `
  <div
    style="
    padding: 28px;
    display: grid;
    gap: 36px;
    width: 100%;
    max-width: 560px;
    margin: 0 auto;
    box-sizing: border-box;
  "
  >
    <div>
      <div class="cf-h2" style="font-size: 16px">How was your class with Sanne?</div>
      <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px">
        <div class="cf-stars" id="stars" role="radiogroup" aria-label="Rating"></div>
        <span class="cf-item__s" id="starl">Good</span>
      </div>
    </div>
    <div>
      <div class="cf-h2" style="font-size: 16px">How likely are you to recommend us to a friend?</div>
      <div class="cf-nps" id="nps" role="radiogroup" aria-label="Recommend" style="margin-top: 12px"></div>
      <div class="cf-nps__ends"><span>Not likely</span><span>Very likely</span></div>
    </div>
  </div>
`;

customElements.define("okk-rating", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Rating";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var st = query("#stars"),
        l = query("#starl"),
        W = ["Bad", "Fair", "Okay", "Good", "Great"],
        cur = 4;
      var S =
        '<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
      for (var i = 1; i <= 5; i++)
        st.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-label="' + i + ' out of 5" data-n="' + i + '">' + S + "</button>",
        );
      var bs = st.querySelectorAll("button");
      function show(n) {
        bs.forEach(function (b) {
          b.classList.toggle("on", +b.dataset.n <= n);
          b.setAttribute("aria-checked", +b.dataset.n === cur);
        });
        l.textContent = n ? W[n - 1] : "Pick a star";
      }
      st.addEventListener("mouseover", function (e) {
        var b = e.target.closest("button");
        if (b) show(+b.dataset.n);
      });
      st.addEventListener("mouseleave", function () {
        show(cur);
      });
      st.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          cur = +b.dataset.n;
          show(cur);
        }
      });
      show(cur);
      var n = query("#nps");
      for (var k = 0; k <= 10; k++)
        n.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-checked="' + (k === 8) + '">' + k + "</button>",
        );
      n.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        n.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-checked", x === b);
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
