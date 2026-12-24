/* Reactions from Okkernoot, https://okkernoot.dev/lib/#/c/Reactions. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Reactions.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 501px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; gap: 12px">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt=""></span>
      <div style="flex: 1">
        <div style="font: 500 14px/20px var(--font-sans); color: var(--ink-strong)">Lina Bakker <span style="font-weight: 400; color: var(--ink-faint); font-size: 12.5px; margin-left: 4px">10:42</span></div>
        <p style="margin: 2px 0 12px; font: 400 14.5px/23px var(--font-sans); color: var(--ink)">The schedule for January is in. Two extra morning classes on Thursday, and yin on Sunday moves to 19:30.</p>
        <div class="cf-react" id="rx" style="position: relative"></div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-reactions", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Reactions";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var I = {
        thumb: '<path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7"/>',
        hart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
        check: '<path d="m5 12 4 4 10-10"/>',
        ster: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
        oog: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
        lach: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
      };
      var N = { thumb: "Thumb", hart: "Heart", check: "Ready", ster: "Star", oog: "Seen", lach: "Smile" },
        R = [
          ["thumb", 4, false, "Joris, Sanne, Emma and Arjun"],
          ["hart", 2, true, "You and David"],
          ["check", 1, false, "Sanne"],
        ];
      function svg(k, s) {
        return (
          '<svg viewBox="0 0 24 24" width="' +
          (s || 15) +
          '" height="' +
          (s || 15) +
          '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          I[k] +
          "</svg>"
        );
      }
      var w = query("#rx");
      function draw(pop) {
        w.innerHTML =
          R.map(function (r) {
            return (
              '<button data-part=reaction type="button" class="cf-tip' +
              (r[0] === pop ? " pop" : "") +
              '" data-k="' +
              r[0] +
              '" aria-pressed="' +
              r[2] +
              '" data-tip="' +
              r[3] +
              '" data-tip-align="start" aria-label="' +
              N[r[0]] +
              ", " +
              r[1] +
              '">' +
              svg(r[0]) +
              r[1] +
              "</button>"
            );
          }).join("") +
          '<button data-part=add-reaction class="cf-ib" type="button" data-add data-tip="React" aria-label="Add a reaction"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12.5A7.5 7.5 0 1 1 11.5 5"/><path d="M8.5 14a4 4 0 0 0 6 .8M9 9.5h.01M14 9.5h.01M19 3v5M16.5 5.5h5"/></svg></button><div class="cf-react__pick" hidden>' +
          Object.keys(I)
            .map(function (k) {
              return (
                '<button data-part=pick class="cf-ib" type="button" data-pick="' +
                k +
                '" data-tip="' +
                N[k] +
                '" aria-label="' +
                N[k] +
                '">' +
                svg(k, 17) +
                "</button>"
              );
            })
            .join("") +
          "</div>";
      }
      function tog(k) {
        var r = R.filter(function (x) {
          return x[0] === k;
        })[0];
        if (!r) {
          R.push([k, 1, true, "You"]);
          return;
        }
        r[2] = !r[2];
        r[1] += r[2] ? 1 : -1;
        r[3] = r[2] ? "You and " + r[3] : r[3].replace(/^Jij en /, "").replace(/^Jij$/, "");
        if (!r[1]) R.splice(R.indexOf(r), 1);
      }
      w.addEventListener("click", function (e) {
        var p = e.target.closest("[data-pick]"),
          b = e.target.closest("[data-k]"),
          a = e.target.closest("[data-add]");
        if (p) {
          tog(p.dataset.pick);
          draw(p.dataset.pick);
          return;
        }
        if (b) {
          tog(b.dataset.k);
          draw(b.dataset.k);
          return;
        }
        if (a) {
          var pk = w.querySelector(".cf-react__pick");
          pk.hidden = !pk.hidden;
        }
      });
      onPage(document, "click", function (e) {
        if (!w.contains(e.target)) {
          var pk = w.querySelector(".cf-react__pick");
          if (pk) pk.hidden = true;
        }
      });
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
