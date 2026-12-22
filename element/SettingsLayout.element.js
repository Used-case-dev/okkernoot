/* SettingsLayout from Okkernoot, https://okkernoot.dev/lib/#/c/SettingsLayout. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SettingsLayout.css");

const HTML = `
  <div class="cf-mid" style="min-height: 600px; align-content: start">
    <div class="cf-sets" id="sl">
      <nav aria-label="Settings"></nav>
      <section aria-live="polite"></section>
    </div>
  </div>
`;

customElements.define("okk-settings-layout", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var S = {
          Profile: [
            '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5"/>',
            [
              ["Name", "Shown to your team", "in:Sophie Miller"],
              ["Profile picture", "PNG or JPG, up to 5 MB", "bt:Change"],
              ["Mail", "You sign in with this", "in:sophie@studionorth.com"],
              ["Show when I am online", "Only to people in your workspace", "sw:1"],
            ],
          ],
          Notifications: [
            '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.500h4"/>',
            [
              ["New booking", "Right away, on your phone", "sw:1"],
              ["Weekly summary", "Mondays at eight, by mail", "sw:1"],
              ["Quiet hours", "No sound in this time", "mn:22:00 to 07:00|21:00 to 08:00|Off"],
            ],
          ],
          Workspace: [
            '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
            [
              ["Name", "Also in your web address", "in:Studio North"],
              ["Language", "For everyone in the workspace", "mn:English|Nederlands|Deutsch"],
              ["Time zone", "For all bookings", "mn:Amsterdam|London|New York"],
            ],
          ],
          Security: [
            '<path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z"/>',
            [
              ["Two steps to sign in", "With an app on your phone", "sw:0"],
              ["Signed in on", "MacBook in Amsterdam, iPhone", "bt:Sign out elsewhere"],
              ["Download my data", "Ready within a day, by mail", "bt:Request"],
            ],
          ],
          Plan: [
            '<rect x="3.5" y="6" width="17" height="12.5" rx="2.5"/><path d="M3.5 10.500h17M7 15h3"/>',
            [
              ["Studio", "$39 a month, renews January 14", "bt:Change plan"],
              ["Invoices", "12 invoices since 2025", "bt:View"],
            ],
          ],
        },
        w = query("#sl"),
        n = w.querySelector("nav"),
        c = w.querySelector("section");
      n.innerHTML = Object.keys(S)
        .map(function (k) {
          return (
            '<button class="cf-gbtn" type="button" data-k="' +
            k +
            '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
            S[k][0] +
            "</svg>" +
            k +
            "</button>"
          );
        })
        .join("");
      function go(k) {
        n.querySelectorAll("button").forEach(function (b) {
          b.dataset.k === k ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
        });
        c.innerHTML =
          "<h2>" +
          k +
          "</h2>" +
          S[k][1]
            .map(function (r) {
              var t = r[2].slice(0, 2),
                v = r[2].slice(3);
              return (
                '<div class="cf-sets__r"><div><b>' +
                r[0] +
                "</b><small>" +
                r[1] +
                "</small></div>" +
                (t === "in"
                  ? '<input class="cf-input" value="' + v + '" aria-label="' + r[0] + '">'
                  : t === "sw"
                    ? '<button class="cf-toggle" type="button" role="switch" aria-checked="' +
                      (v === "1") +
                      '" aria-label="' +
                      r[0] +
                      '"></button>'
                    : t === "mn"
                      ? '<button class="cf-select" type="button" style="width:auto" data-do="menu:' +
                        v +
                        '" data-set>' +
                        v.split("|")[0] +
                        ' <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button>'
                      : '<button class="cf-btn cf-btn--soft" type="button" data-do="toast:' +
                        v +
                        '">' +
                        v +
                        "</button>") +
                "</div>"
              );
            })
            .join("");
      }
      n.onclick = function (e) {
        var b = e.target.closest("[data-k]");
        if (b)
          ContentFirst.smooth(function () {
            go(b.dataset.k);
          }, ".cf-sets__r");
      };
      c.addEventListener("click", function (e) {
        var t = e.target.closest(".cf-toggle");
        if (t) {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
          ContentFirst.toast("Saved");
        }
      });
      c.addEventListener("change", function () {
        ContentFirst.toast("Saved");
      });
      go("Profile");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
