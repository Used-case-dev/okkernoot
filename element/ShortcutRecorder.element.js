/* ShortcutRecorder from Okkernoot, https://okkernoot.dev/lib/#/c/ShortcutRecorder. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ShortcutRecorder.css");

const HTML = `
  <div style="padding: 20px 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-list" id="scl">
      <div class="cf-shortcut">
        <span class="cf-shortcut__t">New task</span>
        <button data-part="record" class="cf-shortcut__rec" type="button">
          <span class="cf-keys"><span class="cf-key-c">⌘</span><span class="cf-key-c">N</span></span>
        </button>
      </div>
      <div class="cf-shortcut">
        <span class="cf-shortcut__t">Search</span>
        <button data-part="record" class="cf-shortcut__rec" type="button">
          <span class="cf-keys"><span class="cf-key-c">⌘</span><span class="cf-key-c">K</span></span>
        </button>
      </div>
      <div class="cf-shortcut">
        <span class="cf-shortcut__t">Start timer</span>
        <button data-part="record" class="cf-shortcut__rec" type="button">Click to record</button>
      </div>
    </div>
    <p class="cf-item__s" id="scm" style="margin: 10px 0 0; min-height: 18px"></p>
  </div>
`;

customElements.define("okk-shortcut-recorder", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ShortcutRecorder";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var L = query("#scl"),
        msg = query("#scm"),
        rec = null,
        old = "";
      var N = {
        Meta: "⌘",
        Control: "⌃",
        Alt: "⌥",
        Shift: "⇧",
        ArrowUp: "↑",
        ArrowDown: "↓",
        ArrowLeft: "←",
        ArrowRight: "→",
        Enter: "↵",
        " ": "Space",
      };
      function keys(a) {
        return (
          '<span class="cf-keys">' +
          a
            .map(function (k) {
              return '<span class="cf-key-c">' + k + "</span>";
            })
            .join("") +
          "</span>"
        );
      }
      function used() {
        return [].map.call(L.querySelectorAll(".cf-shortcut"), function (r) {
          return [r.querySelector(".cf-shortcut__t").textContent, r.querySelector(".cf-shortcut__rec").textContent];
        });
      }
      L.addEventListener("click", function (e) {
        var b = e.target.closest(".cf-shortcut__rec");
        if (!b) return;
        if (rec) {
          rec.classList.remove("is-rec");
          rec.innerHTML = old;
        }
        rec = b;
        old = b.innerHTML;
        b.classList.add("is-rec");
        b.textContent = "Press your keys";
        msg.textContent = "";
      });
      onPage(document, "keydown", function (e) {
        if (!rec) return;
        e.preventDefault();
        if (e.key === "Escape") {
          rec.classList.remove("is-rec");
          rec.innerHTML = old;
          rec = null;
          return;
        }
        if (["Meta", "Control", "Alt", "Shift"].indexOf(e.key) > -1) return;
        var a = [];
        if (e.metaKey) a.push("⌘");
        if (e.ctrlKey) a.push("⌃");
        if (e.altKey) a.push("⌥");
        if (e.shiftKey) a.push("⇧");
        if (!a.length) {
          msg.textContent = "Use a combination with ⌘, ⌃ or ⌥.";
          return;
        }
        a.push(N[e.key] || e.key.toUpperCase());
        var t = a.join(""),
          me = rec.closest(".cf-shortcut").querySelector(".cf-shortcut__t").textContent,
          hit = used().filter(function (u) {
            return u[1] === t && u[0] !== me;
          })[0];
        if (hit) {
          msg.textContent = "Already used for " + hit[0] + ".";
          return;
        }
        rec.classList.remove("is-rec");
        rec.innerHTML = keys(a);
        rec = null;
        msg.textContent = "Saved.";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
