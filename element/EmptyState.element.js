/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "EmptyState.css");

const HTML = `
  <div class="x-es" id="x-es">
    <div>
      <span class="x-es__o"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/yoga-mat.webp" alt=""></span>
      <h2>The floor is still empty</h2>
      <p>Plan your first class. People can book it right away.</p>
      <button data-part="plan-class" class="cf-b cf-b--main" type="button">Plan a class</button>
    </div>
  </div>
`;

customElements.define("okk-empty-state", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "EmptyState";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-es"), C = [["photos/yoga.jpg", "Morning flow", "Monday, 7:30", "12 places"], ["photos/meadow.jpg", "Outside by the water", "Wednesday, 18:00", "20 places"], ["photos/living-room.jpg", "Slow Sunday", "Sunday, 10:00", "8 places"]], u;
      C[0][0] = "photos/gym.jpg";
      w.querySelector("button").onclick = function () {
        w.classList.add("is-on"); u = document.createElement("ul");
        u.innerHTML = C.map(function (c, i) { return '<li style="--i:' + (i + 1) + '"><img src="https://okkernoot.dev/lib/media/' + c[0] + '" alt=""><div><b>' + c[1] + "</b><span>" + c[2] + "</span></div><span>" + c[3] + "</span></li>"; }).join("") + '<button data-part=start-over class="cf-b cf-b--text" type="button">Start over</button>';
        w.append(u); u.querySelector("button").onclick = function () { u.remove(); w.classList.remove("is-on"); w.querySelector("button").focus({ preventScroll: true }); };
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
