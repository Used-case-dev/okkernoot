/* Leaderboard from Okkernoot, https://okkernoot.dev/lib/#/c/Leaderboard. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Leaderboard.css");

const HTML = `
  <section class="x-lb2" id="x-lb2">
    <header>
      <h2>Most steps</h2>
      <div class="cf-seg" role="group" aria-label="Period">
        <button data-part="period" type="button" aria-pressed="true">This week</button>
        <button data-part="period" type="button" aria-pressed="false">This month</button>
      </div>
    </header>
    <div class="x-lb2__p"></div>
    <ol start="4"></ol>
    <p class="x-lb2__g" role="status"></p>
  </section>
`;

customElements.define("okk-leaderboard", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Leaderboard";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-lb2"), top = w.querySelector(".x-lb2__p"), ol = w.querySelector("ol"), say = w.querySelector(".x-lb2__g"), tabs = w.querySelectorAll(".cf-seg button"), F = "https://okkernoot.dev/lib/media/photos/head-", ME = "noa";
      /* Name, steps this week, steps this month, places gained or lost for both. */
      var A = [["lina", "Lina", 91240, 301880, 2, 0], ["amara", "Amara", 84110, 352400, -1, 1], ["david", "David", 79905, 318020, 0, -1], ["emma", "Emma", 71330, 262110, 3, 2], ["arjun", "Arjun", 66018, 287500, -2, 0], ["noa", "Noa", 64902, 240310, 1, -2], ["sanne", "Sanne", 58440, 221700, -1, 0], ["joris", "Joris", 31075, 198240, 0, 3]];
      function n(x) { return x.toLocaleString("en"); } function walk(m) { return m < 55 ? "about " + Math.max(1, Math.round(m)) + (m < 1.5 ? " minute" : " minutes") : m < 80 ? "about an hour" : "about " + Math.round(m / 60 * 2) / 2 + " hours"; }
      function draw(m) {
        var k = 2 + m, L = A.slice().sort(function (a, b) { return b[k] - a[k]; }), H = [86, 124, 62]; tabs.forEach(function (b, i) { b.setAttribute("aria-pressed", i === m); });
        top.replaceChildren.apply(top, [1, 0, 2].map(function (i, x) { var d = document.createElement("div"); d.style.setProperty("--h", H[x] + "px"); d.innerHTML = '<img alt=""><b></b><span></span><i></i>'; d.querySelector("img").src = F + L[i][0] + ".jpg"; d.querySelector("b").textContent = L[i][0] === ME ? "You" : L[i][1]; d.querySelector("span").textContent = n(L[i][k]); d.querySelector("i").textContent = i + 1; return d; }));
        ol.replaceChildren.apply(ol, L.slice(3).map(function (a, i) { var li = document.createElement("li"), c = a[4 + m], e; if (a[0] === ME) li.className = "is-me"; li.innerHTML = '<span></span><img alt=""><b></b><span></span><em></em>'; li.children[0].textContent = i + 4; li.children[1].src = F + a[0] + ".jpg"; li.children[2].textContent = a[0] === ME ? "You" : a[1]; li.children[3].textContent = n(a[k]); e = li.children[4]; if (c) { e.className = c > 0 ? "up" : "down"; e.textContent = (c > 0 ? "↑ " : "↓ ") + Math.abs(c); e.setAttribute("aria-label", (c > 0 ? "up " : "down ") + Math.abs(c)); } return li; }));
        var me = L.findIndex(function (a) { return a[0] === ME; }), up = L[me - 1]; if (!up) { say.textContent = "You're in front. " + L[1][1] + " needs " + n(L[0][k] - L[1][k] + 1) + " more steps to pass you."; return; } say.replaceChildren(document.createElement("b"), " to pass " + up[1] + ". That's " + walk((up[k] - L[me][k] + 1) / 110) + " of walking."); say.firstChild.textContent = n(up[k] - L[me][k] + 1) + " more steps";
      }
      tabs.forEach(function (b, i) { b.onclick = function () { ContentFirst.smooth(function () { draw(i); }); }; }); draw(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
