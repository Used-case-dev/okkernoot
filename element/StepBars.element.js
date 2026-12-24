/* StepBars from Okkernoot, https://okkernoot.dev/lib/#/c/StepBars. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StepBars.css");

const HTML = `
  <div class="cf-mid" style="min-height: 460px; padding: 28px 20px">
    <div class="cf-steps3" id="sb">
      <div class="cf-h2">Payments this week</div>
      <div class="cf-steps3__b"></div>
      <p aria-live="polite"></p>
    </div>
  </div>
`;

customElements.define("okk-step-bars", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StepBars";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          ["Started", 650],
          ["Authorized", 540],
          ["Successful", 471],
          ["Paid out", 410],
          ["Kept", 388],
        ],
        C = ["--ink-strong", "--ink", "--ink-muted", "--ink-faint", "--surface-chip"],
        w = query("#sb"),
        b = w.querySelector(".cf-steps3__b"),
        p = w.querySelector("p"),
        M = 205;
      b.innerHTML = D.map(function (d, i) {
        var h = (d[1] / 650) * M,
          n = D[i + 1] ? (D[i + 1][1] / 650) * M : h;
        return (
          '<button data-part=step class="cf-gbtn" type="button" data-i="' +
          i +
          '" style="--h:' +
          h +
          "px;--hh:" +
          h +
          ";--ph:" +
          (i ? (D[i - 1][1] / 650) * M : h) +
          "px;--n:" +
          n +
          ";--c:var(" +
          C[i] +
          ')"><i></i><s></s><span><b>' +
          Math.round(d[1] / 6.5) +
          "%</b>" +
          d[0] +
          "</span></button>"
        );
      }).join("");
      function say(i) {
        p.textContent =
          i === 0
            ? "650 payments started, $41,540 in total."
            : D[i][1] +
              " payments. " +
              (D[i - 1][1] - D[i][1]) +
              " stopped before this step, " +
              Math.round((1 - D[i][1] / D[i - 1][1]) * 100) +
              " percent.";
      }
      b.onclick = function (e) {
        var x = e.target.closest("[data-i]");
        if (x) say(+x.dataset.i);
      };
      b.addEventListener("pointerover", function (e) {
        var x = e.target.closest("[data-i]");
        if (x) say(+x.dataset.i);
      });
      say(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
