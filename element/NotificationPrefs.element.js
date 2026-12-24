/* NotificationPrefs from Okkernoot, https://okkernoot.dev/lib/#/c/NotificationPrefs. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "NotificationPrefs.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-h1" style="margin-bottom: 14px">Notifications</div>
    <table class="cf-notif">
      <tbody>
        <tr>
          <th>When</th>
          <th>Mail</th>
          <th>Phone</th>
          <th>In the app</th>
        </tr>
        <tr>
          <td>A class gets booked</td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" aria-label="Mail"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="Phone"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="In the app"></span>
          </td>
        </tr>
        <tr>
          <td>Someone cancels</td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="Mail"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="Phone"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="In the app"></span>
          </td>
        </tr>
        <tr>
          <td>A payment fails</td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="Mail"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" aria-label="Phone"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="In the app"></span>
          </td>
        </tr>
        <tr>
          <td>Someone mentions you</td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" aria-label="Mail"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="Phone"></span>
          </td>
          <td>
            <span class="cf-check"><input data-part="option" type="checkbox" checked aria-label="In the app"></span>
          </td>
        </tr>
      </tbody>
    </table>
    <div style="margin-top: 18px">
      <div class="cf-setrow">
        <div><b>Quiet hours</b><small>No notifications on your phone between 22:00 and 07:00</small></div>
        <button
          data-part="quiet-hours"
          class="cf-toggle"
          type="button"
          role="switch"
          aria-checked="true"
          aria-label="Quiet hours"
        ></button>
      </div>
      <div class="cf-setrow">
        <div><b>Overview by mail</b><small id="npd">Every Monday at 08:00</small></div>
        <div class="cf-seg" role="group" id="nps">
          <button data-part="option" aria-pressed="false" data-t="Every morning at 08:00">Daily</button>
          <button data-part="option" aria-pressed="true" data-t="Every Monday at 08:00">Weekly</button>
          <button data-part="option" aria-pressed="false" data-t="No overview">Off</button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-notification-prefs", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "NotificationPrefs";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      queryAll(".cf-toggle").forEach(function (t) {
        t.onclick = function () {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
        };
      });
      var seg = query("#nps"),
        d = query("#npd"),
        pill = document.createElement("span");
      pill.className = "cf-seg__pill cf-seg__pill--k";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        d.textContent = b.dataset.t;
        place();
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
