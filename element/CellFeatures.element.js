/* CellFeatures from Okkernoot, https://okkernoot.dev/lib/#/c/CellFeatures. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CellFeatures.css");

const HTML = `
  <section class="x-ce" id="ce">
    <h2>What you get on day one <span>and never have to build</span></h2>
    <ul>
      <li>
        <svg class="twice" viewBox="0 0 152 96" aria-hidden="true"><g class="l"></g></svg>
        <div>
          <h3>Every cent twice</h3>
          <p>Each payment is written on both sides, so the books always add up.</p>
        </div>
      </li>
      <li>
        <svg class="two" viewBox="0 0 152 96" aria-hidden="true">
          <rect class="s" x=".5" y="18.500" width="60" height="60"></rect>
          <rect class="s" x="68.500" y="18.500" width="60" height="60"></rect>
          <rect class="o" x=".5" y="18.500" width="60" height="60"></rect>
          <rect class="o" x="68.500" y="18.500" width="60" height="60"></rect>
        </svg>
        <div>
          <h3>Two people say yes</h3>
          <p>Above an amount you choose, a second person has to look first.</p>
        </div>
      </li>
      <li>
        <svg class="day" viewBox="0 0 152 96" aria-hidden="true"></svg>
        <div>
          <h3>There the same day</h3>
          <p>What comes in before four is in your own account that evening.</p>
        </div>
      </li>
      <li>
        <svg class="grid" viewBox="0 0 152 96" aria-hidden="true"></svg>
        <div>
          <h3>Access by role</h3>
          <p>Everybody sees what belongs to their work, and nothing next to it.</p>
        </div>
      </li>
      <li>
        <svg class="book" viewBox="0 0 152 96" aria-hidden="true"></svg>
        <div>
          <h3>Matches your books</h3>
          <p>Payments find their own invoice, also when the reference is wrong.</p>
        </div>
      </li>
      <li>
        <svg class="chain" viewBox="0 0 152 96" aria-hidden="true"></svg>
        <div>
          <h3>Nothing gets lost</h3>
          <p>A message that does not arrive is sent again until your app says yes.</p>
        </div>
      </li>
    </ul>
  </section>
`;

customElements.define("okk-cell-features", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CellFeatures";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#ce"), put = function (q, h) { w.querySelector(q).innerHTML = h; }, r = function (c, x, y, a, b, s) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '"' + (s ? ' style="' + s + '"' : "") + "/>"; }, h = "", i, j;
      /* The same seven amounts, left and right of the line in the middle. */
      [52, 30, 64, 22, 44, 58, 36].forEach(function (n, k) { h += r("a", 66 - n, 4 + k * 13, n, 8) + r("c r", 74, 4 + k * 13, n, 8, "transition-delay:" + k * 30 + "ms"); }); put(".twice .l", h);
      for (h = "", i = 0; i <= 24; i++) h += r("c", i * 6, i % 6 ? 58 : 48, 1, i % 6 ? 12 : 22); put(".day", h + r("end o", 104.5, 22.5, 18, 18) + r("a go", 0, 22, 19, 19));
      var A = [1, 2, 8, 9, 10, 17], X = [5, 12, 13, 20, 21, 27]; for (h = "", i = 0; i < 4; i++) for (j = 0; j < 7; j++) { var n = i * 7 + j; h += r(A.indexOf(n) >= 0 ? "a" : X.indexOf(n) >= 0 ? "x" : "o", j * 20 + (A.indexOf(n) >= 0 || X.indexOf(n) >= 0 ? 0 : .5), 9 + i * 20 + (A.indexOf(n) >= 0 || X.indexOf(n) >= 0 ? 0 : .5), 16, 16, "--i:" + n); } put(".grid", h);
      for (h = "", i = 0; i < 5; i++) h += r("c", 0, 6 + i * 18, 58, 12) + r("b", 64, 6 + i * 18, 58, 12, "--x:" + [14, 26, 6, 20, 10][i] + "px;transition-delay:" + i * 45 + "ms"); put(".book", h);
      for (h = "", i = 0; i < 6; i++) h += (i ? r("c", i * 26 - 8, 47, 8, 2) : "") + r(i === 3 ? "b miss" : "a", i * 26, 39, 18, 18); put(".chain", h);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
