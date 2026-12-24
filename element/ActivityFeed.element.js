/* ActivityFeed from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityFeed. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ActivityFeed.css");

const HTML = `
  <div class="cf-act" id="af">
    <header>
      <h2>What happened</h2>
      <button
        data-part="everything"
        class="cf-b cf-b--soft cf-b--s"
        type="button"
        data-do="menu:Everything|Only people|Only money"
      >Everything</button>
    </header>
    <div data-l></div>
  </div>
`;

customElements.define("okk-activity-feed", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ActivityFeed";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#af"),
        l = w.querySelector("[data-l]"),
        IC = {
          c: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v7a2.5 2.5 0 0 1-2.5 2.500H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.500z"/></svg>',
          p: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12.5" rx="2.5"/><path d="M3.5 10.500h17M7 15h3"/></svg>',
          i: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m5 17 4.5-4 3 2.5 3-3 4 4"/></svg>',
          k: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>',
          h: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"/></svg>',
        },
        A = [
          ["Today"],
          [
            "sanne",
            "i",
            "<b>Sanne</b> put three photos in <b>New menu</b>",
            "9:55",
            '<img class="p" src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="Bread">',
          ],
          [
            "david",
            "c",
            "<b>David</b> wrote about <b>Group prices</b>",
            "9:30",
            "<q>Six or more? The menu says from five.</q>",
          ],
          ["lina", "k", "<b>Lina</b> finished <b>Call the city</b>", "9:12"],
          ["Yesterday"],
          ["joris", "p", "<b>Joris</b> paid <b>$1,840</b> for the bike site", "17:20"],
          ["arjun", "h", "<b>Arjun</b> and two others like <b>Two rounds</b>", "15:04"],
        ],
        N = [
          ["emma", "p", "<b>Harbor Bikes</b> booked <b>two tables</b> for Friday", "Now"],
          ["lina", "c", "<b>Lina</b> answered <b>David</b>", "Now", "<q>From five. I will change it.</q>"],
        ];
      function row(a, n) {
        return a.length === 1
          ? "<h3>" + a[0] + "</h3>"
          : '<div class="cf-act__i' +
              (n ? " is-new" : "") +
              '"><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-' +
              a[0] +
              '.jpg" alt=""><u>' +
              IC[a[1]] +
              "</u></span><div>" +
              a[2] +
              (a[4] || "") +
              "</div><time>" +
              a[3] +
              "</time></div>";
      }
      l.innerHTML = A.map(function (a) {
        return row(a);
      }).join("");
      var i = 0;
      (function go() {
        setTimeout(
          function () {
            if (i >= N.length || !w.isConnected) return;
            if (!document.hidden) {
              var d = document.createElement("div");
              d.innerHTML = row(N[i++], 1);
              l.firstElementChild.after(d.firstElementChild);
            }
            go();
          },
          i ? 5200 : 2600,
        );
      })();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
