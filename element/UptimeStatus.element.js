/* UptimeStatus from Okkernoot, https://okkernoot.dev/lib/#/c/UptimeStatus. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "UptimeStatus.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 820px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-uptime__top"><i></i>Everything works<small>Updated 19:58</small></div>
    <div id="upl"></div>
    <div class="cf-meta" style="margin: 22px 0 6px">Last problem</div>
    <div class="cf-tl">
      <div class="cf-tl__day">December 12</div>
      <div data-part="event" class="cf-tl__item">Bookings were slow for 14 minutes. Solved by clearing a full queue.<time>09:12</time></div>
    </div>
  </div>
`;

customElements.define("okk-uptime-status", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "UptimeStatus";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var S = [
          ["Website", "100%", []],
          ["Booking and paying", "99,98%", [[78, "w", "Dec 12, slow for 14 minutes"]]],
          [
            "Mails",
            "99,91%",
            [
              [41, "e", "Nov 2, no mails for 38 minutes"],
              [42, "w", "Nov 3, delayed"],
            ],
          ],
          ["App", "100%", []],
        ],
        L = query("#upl");
      L.innerHTML = S.map(function (s) {
        var bars = "";
        for (var i = 0; i < 90; i++) {
          var hit = s[2].filter(function (x) {
            return x[0] === i;
          })[0];
          bars +=
            '<rect x="' +
            i * 10 +
            '" y="0" width="8" height="28" rx="2"' +
            (hit ? ' class="' + hit[1] + '"' : "") +
            "><title>" +
            (hit ? hit[2] : "No problems") +
            "</title></rect>";
        }
        return (
          '<div class="cf-svc"><div class="cf-svc__h">' +
          s[0] +
          "<span>" +
          s[1] +
          '</span></div><svg class="cf-bars90" viewBox="0 0 898 28" preserveAspectRatio="none" role="img" aria-label="' +
          s[0] +
          ', 90 days">' +
          bars +
          '</svg><div class="cf-bars90__l"><span>90 days ago</span><span>Today</span></div></div>'
        );
      }).join("");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
