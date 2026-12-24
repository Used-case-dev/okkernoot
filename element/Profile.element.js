/* Profile from Okkernoot, https://okkernoot.dev/lib/#/c/Profile. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Profile.css");

const HTML = `
  <div class="x-pf" id="x-pf"></div>
`;

customElements.define("okk-profile", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Profile";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-pf"), I = ['<svg viewBox="0 0 24 24"><path d="M6 4.500h2.600l1.400 4-2 1.600a12 12 0 0 0 5.900 5.900l1.600-2 4 1.400V18a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4 6.700 2 2 0 0 1 6 4.500Z"/></svg>', '<svg viewBox="0 0 24 24"><rect x="4" y="5.500" width="16" height="14.500" rx="4"/><path d="M8.500 3.500v4M15.500 3.500v4M4 10.500h16"/></svg>'];
      [["emma", "Emma Hall", "Bakes, here until one", "Started in 2019 with croissants and never stopped. Ask her about the oven, not about Excel.", "#3a9a63"], ["arjun", "Arjun Rao", "At the counter", "Knows every customer by name and by order. Speaks four languages, five on Saturday.", "#3a9a63"], ["noa", "Noa Berg", "Back on Monday", "Makes the schedule. Wants to know before Wednesday when you are away.", "var(--ink-faint)"], ["willem", "Will Stone", "On the road, slow to answer", "Drives the van and puts the flowers in the vase. Calls back at the next traffic light.", "#e0a030"]].forEach(function (p, i) { var d = document.createElement("div"); if (i === 0) d.className = "on"; d.innerHTML = '<button data-part=person class="x-pf__r" type="button" aria-expanded="' + !i + '"><img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt=""><span><b>' + p[1] + "</b>" + p[2] + '</span><i style="--c:' + p[4] + '"></i></button><div class="x-pf__m"><div><p>' + p[3] + '</p><div class="x-pf__a"><button data-part=write class="cf-b cf-b--soft" type="button">Write ' + p[1].split(" ")[0] + '</button><button data-part=call type="button" title="Call" aria-label="Call">' + I[0] + '</button><button data-part=plan-something type="button" title="Plan something" aria-label="Plan something">' + I[1] + "</button></div></div></div>"; d.firstChild.onclick = function () { var o = !d.classList.contains("on"); [].forEach.call(w.children, function (k) { var y = o && k === d; k.classList.toggle("on", y); k.firstChild.setAttribute("aria-expanded", y); k.querySelectorAll(".x-pf__a button").forEach(function (b) { b.tabIndex = y ? 0 : -1; }); }); }; d.querySelectorAll(".x-pf__a button").forEach(function (b) { b.tabIndex = i ? -1 : 0; }); w.append(d); });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
