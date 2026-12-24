/* SettingsLayout from Okkernoot, https://okkernoot.dev/lib/#/c/SettingsLayout. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SettingsLayout.css");

const HTML = `
  <div class="x-se" id="x-se">
    <nav class="x-se__n" aria-label="Settings" style="--at:0"><i></i></nav>
    <div>
      <div class="b"></div>
      <div class="x-se__o" role="status">Saved</div>
    </div>
  </div>
`;

customElements.define("okk-settings-layout", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SettingsLayout";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-se"), n = w.querySelector("nav"), b = w.querySelector(".b"), o = w.querySelector(".x-se__o"), t, V = {};
      function row(l, s, c) { return '<div class="x-se__r"><span><b>' + l + "</b>" + (s || "") + "</span>" + c + "</div>"; } function sw(k, d) { return '<button data-part=switch class="x-se__k" type="button" role="switch" data-k="' + k + '" aria-label="' + k + '" aria-checked="' + (V[k] === undefined ? d : V[k]) + '"></button>'; } function inp(k, d, y) { return '<input data-part=field type="' + (y || "text") + '" data-k="' + k + '" aria-label="' + k + '" value="' + (V[k] === undefined ? d : V[k]).replace(/"/g, "&quot;") + '">'; } function seg(k, L, d) { var v = V[k] === undefined ? d : V[k]; return '<div class="x-se__g" role="group" aria-label="' + k + '" data-k="' + k + '">' + L.map(function (x) { return '<button data-part=choice type="button" aria-pressed="' + (x === v) + '">' + x + "</button>"; }).join("") + "</div>"; }
      var S = [["You", function () { return row("Your photo", "", '<button data-part=pick-another-photo class="x-se__f" type="button" aria-label="Pick another photo"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2.500 2.500 0 0 1 2.500-2.500h1.300L9.300 4.500h5.400l1.500 2h1.300A2.500 2.500 0 0 1 20 9v7.500a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 16.500Z"/><circle cx="12" cy="12.700" r="3.300"/></svg></button>') + row("Name", "", inp("Name", "Emma Hall")) + row("Mail", "Your bills go here too", inp("Mail", "emma@harborbakery.com", "email")) + row("Show when you are there", "Only to the people you work with", sw("There", true)); }], ["Messages", function () { return row("New order", "", sw("New order", true)) + row("Somebody writes", "", sw("Somebody writes", true)) + row("Ideas from us", "Once a month at most", sw("Ideas", false)) + row("Quiet hours", "Nothing between these times", seg("Quiet", ["Never", "8 to 7", "Weekend"], "8 to 7")); }], ["Look", function () { return row("Light or dark", "", seg("Light", ["Light", "Dark", "Like my computer"], "Like my computer")) + row("Text", "", seg("Text", ["Small", "Normal", "Large"], "Normal")) + row("Less movement", "Things appear without sliding", sw("Less movement", false)); }], ["Plan", function () { return row("With a few", "$24 a month, the next bill comes on January 4", '<button data-part=change class="cf-b cf-b--soft" style="height:42px;border-radius:14px" type="button">Change</button>') + row("Paid with", "Visa ending in 4417", '<button data-part=other-card class="cf-b cf-b--soft" style="height:42px;border-radius:14px" type="button">Other card</button>') + row("Bills by mail", "", sw("Bills", true)); }]];
      S.forEach(function (s, i) { var k = document.createElement("button"); k.dataset.part = "section"; k.type = "button"; k.textContent = s[0]; k.onclick = function () { go(i); }; n.append(k); });
      function go(i) { n.style.setProperty("--at", i); [].forEach.call(n.querySelectorAll("button"), function (k, x) { x === i ? k.setAttribute("aria-current", "page") : k.removeAttribute("aria-current"); }); b.innerHTML = '<div class="x-se__c"><h2>' + S[i][0] + "</h2>" + S[i][1]() + "</div>"; }
      /* There is no save button: every change is kept at once and says so. */
      function saved() { o.classList.add("on"); clearTimeout(t); t = setTimeout(function () { o.classList.remove("on"); }, 1500); }
      b.onclick = function (e) { var k = e.target.closest(".x-se__k"), g = e.target.closest(".x-se__g button"); if (k) { V[k.dataset.k] = k.getAttribute("aria-checked") !== "true"; k.setAttribute("aria-checked", V[k.dataset.k]); saved(); } if (g) { V[g.parentElement.dataset.k] = g.textContent; [].forEach.call(g.parentElement.children, function (x) { x.setAttribute("aria-pressed", x === g); }); saved(); } }; b.onchange = function (e) { if (e.target.dataset.k) { V[e.target.dataset.k] = e.target.value; saved(); } }; go(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
