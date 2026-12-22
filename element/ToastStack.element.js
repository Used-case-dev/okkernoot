/* ToastStack from Okkernoot, https://okkernoot.dev/lib/#/c/ToastStack. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ToastStack.css");

const HTML = `
  <div style="position: relative; height: 380px; padding: 24px 28px">
    <button class="cf-btn cf-btn--soft" type="button" id="tsb">Show a message</button>
    <div class="cf-tstack" id="ts" aria-live="polite"></div>
  </div>
`;

customElements.define("okk-toast-stack", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var S = query("#ts"),
        list = [],
        open = false,
        n = 0;
      var I = {
        ok: '<path d="m5 12 4 4 10-10"/>',
        up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
        arch: '<rect x="3" y="5" width="18" height="4" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
      };
      function el(t) {
        var d = document.createElement("div");
        d.className = "cf-tstack__t is-new";
        d.innerHTML =
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          I[t.i] +
          "</svg><div><b>" +
          t.t +
          "</b>" +
          (t.p != null ? '<div class="cf-pbar__track"><i style="width:' + t.p + '%"></i></div>' : "") +
          (t.s ? "<small>" + t.s + "</small>" : "") +
          "</div>" +
          (t.a ? '<button type="button">' + t.a + "</button>" : "");
        return d;
      }
      function lay() {
        list.forEach(function (x, i) {
          var y = open ? -i * 62 : -i * 10,
            s = open ? 1 : 1 - i * 0.05;
          x.style.transform = "translateY(" + y + "px) scale(" + s + ")";
          x.style.opacity = i > 2 ? 0 : 1;
          x.style.zIndex = 50 - i;
          x.style.setProperty("--d", open ? 0 : i);
          x.classList.toggle("is-back", !open && i > 0);
        });
      }
      function add(t) {
        var d = el(t);
        S.appendChild(d);
        list.unshift(d);
        if (list.length > 4) {
          var old = list.pop();
          old.remove();
        }
        lay();
        if (t.p != null) {
          var p = t.p,
            bar = d.querySelector("i"),
            iv = repeat(function () {
              p = Math.min(100, p + 6);
              bar.style.width = p + "%";
              if (p >= 100) {
                clearInterval(iv);
                d.querySelector("b").textContent = "schedule-january.pdf uploaded";
                d.querySelector(".cf-pbar__track").remove();
              }
            }, 260);
        }
      }
      S.addEventListener("mouseenter", function () {
        open = true;
        lay();
      });
      S.addEventListener("mouseleave", function () {
        open = false;
        lay();
      });
      S.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          var d = b.closest(".cf-tstack__t");
          list.splice(list.indexOf(d), 1);
          d.remove();
          lay();
        }
      });
      var T = [
        { i: "ok", t: "Link copied" },
        { i: "arch", t: "Task archived", a: "Undo" },
        { i: "up", t: "schedule-january.pdf uploading", p: 20 },
        { i: "ok", t: "Invitation sent", s: "to emma@lightroom.com" },
      ];
      query("#tsb").onclick = function () {
        add(T[n++ % T.length]);
      };
      add(T[0]);
      add(T[1]);
      add(T[2]);
      n = 3;
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
