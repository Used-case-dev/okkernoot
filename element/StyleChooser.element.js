/* StyleChooser from Okkernoot, https://okkernoot.dev/lib/#/c/StyleChooser. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StyleChooser.css");

const HTML = `
  <div class="cf-pg" id="sc">
    <div class="cf-look" role="radiogroup" aria-label="Look"></div>
    <div class="cf-lookp">
      <h2>Your first lesson is on us</h2>
      <p>Come on Thursday, bring nothing.</p>
      <button data-part="save-my-place" type="button" data-do="toast:See you on Thursday">Save my place</button>
    </div>
  </div>
`;

customElements.define("okk-style-chooser", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StyleChooser";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#sc"),
        g = w.querySelector(".cf-look"),
        p = w.querySelector(".cf-lookp"),
        D = [
          [
            "Calm",
            "#f4f4f5",
            "#0a0a0b",
            "#111113",
            "#fff",
            "999px",
            "400 26px/28px var(--font-sans)",
            "400 46px/50px var(--font-sans)",
            "-.05em",
            "32px",
          ],
          [
            "Loud",
            "#d8ff3e",
            "#0a0a0b",
            "#0a0a0b",
            "#d8ff3e",
            "0px",
            "800 28px/26px var(--font-sans)",
            "800 54px/50px var(--font-sans)",
            "-.06em",
            "0px",
          ],
          [
            "Paper",
            "#f3ede1",
            "#2a2319",
            "#2a2319",
            "#f3ede1",
            "4px",
            "400 28px/30px Georgia,serif",
            "400 48px/52px Georgia,serif",
            "-.02em",
            "6px",
          ],
          [
            "Night",
            "#0c0c0e",
            "#f2f2f3",
            "#f2f2f3",
            "#0c0c0e",
            "14px",
            "500 20px/26px var(--font-mono)",
            "500 36px/44px var(--font-mono)",
            "-.06em",
            "20px",
          ],
        ];
      function vars(d) {
        return (
          "--b:" +
          d[1] +
          ";--f:" +
          d[2] +
          ";--p:" +
          d[3] +
          ";--q:" +
          d[4] +
          ";--r:" +
          d[5] +
          ";--t:" +
          d[6] +
          ";--t2:" +
          d[7] +
          ";--l:" +
          d[8] +
          ";--rr:" +
          d[9]
        );
      }
      g.innerHTML = D.map(function (d, i) {
        return (
          '<button data-part=time type="button" role="radio" aria-checked="' +
          !i +
          '" style="' +
          vars(d).replace(/"/g, "") +
          '"><span><em>Thursday, half past nine</em><i>Book</i></span>' +
          d[0] +
          "</button>"
        );
      }).join("");
      g.onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        ContentFirst.smooth(
          function () {
            [].forEach.call(g.children, function (x, i) {
              x.setAttribute("aria-checked", x === b);
              if (x === b) p.style.cssText = vars(D[i]);
            });
          },
          [p],
        );
      };
      p.style.cssText = vars(D[0]);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
