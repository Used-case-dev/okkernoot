/* RightMenu from Okkernoot, https://okkernoot.dev/lib/#/c/RightMenu. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "RightMenu.css");

const HTML = `
  <div class="cf-rapp">
    <main class="cf-rapp__m">
      <h1 class="cf-h1">Spring window</h1>
      <p>Two displays for the shop on the corner. The large one faces the square, the small one stays lit after closing.</p>
      <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="Living room with a wide window">
    </main>
    <aside class="cf-rmenu is-open" id="rm" aria-label="About this project">
      <div class="cf-rmenu__p"><div class="cf-rmenu__in"></div></div>
      <nav class="cf-rmenu__r" aria-label="Right menu">
        <span class="cf-rmenu__on" aria-hidden="true"></span>
        <button data-part="details" type="button" data-v="info" aria-expanded="true" aria-label="Details">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 7h14M5 12h9M5 17h11"></path>
          </svg>
        </button>
        <button data-part="activity" type="button" data-v="log" aria-expanded="false" aria-label="Activity">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="7.500"></circle>
            <path d="M12 8v4l2.500 2"></path>
          </svg>
        </button>
        <button
          data-part="conversation"
          type="button"
          data-v="say"
          aria-expanded="false"
          aria-label="Conversation"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M5 6.500h14a1.500 1.500 0 0 1 1.500 1.500v7a1.500 1.500 0 0 1-1.500 1.500h-7L8 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V8A1.500 1.500 0 0 1 5 6.500z"
            ></path>
          </svg>
          <u></u>
        </button>
        <button data-part="settings" type="button" data-v="set" aria-expanded="false" aria-label="Settings">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8h9M17 8h3M4 16h3M11 16h9"></path>
            <circle cx="15" cy="8" r="2"></circle>
            <circle cx="9" cy="16" r="2"></circle>
          </svg>
        </button>
      </nav>
    </aside>
  </div>
`;

customElements.define("okk-right-menu", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "RightMenu";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var m = query("#rm"),
        box = m.querySelector(".cf-rmenu__in"),
        on = m.querySelector(".cf-rmenu__on"),
        P = "https://okkernoot.dev/lib/media/photos/",
        E = "https://okkernoot.dev/lib/media/emoji3d/frosted/";
      var file = function (e, t, s) {
        return (
          '<button data-part=file class="cf-rfile" type="button"><img src="' +
          E +
          e +
          '.webp" alt=""><span><b>' +
          t +
          "</b>" +
          s +
          "</span></button>"
        );
      };
      var log = function (h, t, s) {
        return '<li><img src="' + P + "head-" + h + '.jpg" alt=""><span>' + t + "<small>" + s + "</small></span></li>";
      };
      var set = function (t, s, v) {
        return (
          '<label class="cf-rset"><span>' +
          t +
          "<small>" +
          s +
          '</small></span><button data-part=toggle class="cf-toggle" type="button" role="switch" aria-checked="' +
          v +
          '" aria-label="' +
          t +
          '"></button></label>'
        );
      };
      var said = [
        ["", "The glass arrives on Tuesday. Can you be there at nine?"],
        ["me", "Nine works. I bring the lamps."],
        ["", "Perfect. The key is at the bakery."],
      ];
      var V = {
        info: function () {
          return (
            '<h3>Details</h3><dl class="cf-rkv"><dt>Status</dt><dd><i></i>In progress</dd><dt>With</dt><dd><img src="' +
            P +
            'head-sanne.jpg" alt="">Sanne Vos</dd><dt>Ready</dt><dd>March 6</dd><dt>Budget</dt><dd>$2,400</dd></dl><h4>Files</h4>' +
            file("blueprint", "Floor plan", "Updated yesterday") +
            file("color-swatches", "Colors", "Six samples") +
            file("receipt", "Quote for the glass", "$860")
          );
        },
        log: function () {
          return (
            '<h3>Activity</h3><ul class="cf-rlog">' +
            log("sanne", "<b>Sanne</b> moved the date to March 6", "Today, 10:24") +
            log("joris", "<b>Joris</b> added the floor plan", "Yesterday, 16:02") +
            log("lina", "<b>Lina</b> approved the colors", "Monday, 11:40") +
            log("sanne", "<b>Sanne</b> started the project", "February 3") +
            "</ul>"
          );
        },
        say: function () {
          return (
            '<h3>Conversation</h3><div class="cf-rsay">' +
            said
              .map(function (x) {
                return '<p class="' + x[0] + '">' + x[1] + "</p>";
              })
              .join("") +
            '<form data-part=form><input data-part=message placeholder="Write to Sanne" aria-label="Write to Sanne"><button data-part=send type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 18V6M7 11l5-5 5 5"/></svg></button></form></div>'
          );
        },
        set: function () {
          return (
            "<h3>Settings</h3>" +
            set("Share with the client", "They see the plan and the photos", true) +
            set("Remind me", "Two days before the date", true) +
            set("Show in the portfolio", "After it is finished", false)
          );
        },
      };
      function show(k) {
        var open = !!k;
        m.classList.toggle("is-open", open);
        m.querySelectorAll("nav button").forEach(function (b) {
          var is = b.dataset.v === k;
          b.setAttribute("aria-expanded", is);
          if (is) {
            on.style.top = b.offsetTop + "px";
            var dot = b.querySelector("u");
            if (dot) dot.remove();
          }
        });
        box.parentNode.inert = !open;
        if (open) box.innerHTML = "<div>" + V[k]() + "</div>";
      }
      m.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.v) show(b.getAttribute("aria-expanded") === "true" ? "" : b.dataset.v);
        else if (b.getAttribute("role") === "switch") {
          e.preventDefault();
          b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true");
        }
      });
      m.addEventListener("submit", function (e) {
        e.preventDefault();
        var i = e.target.querySelector("input"),
          t = i.value.trim();
        if (!t) return;
        var d = document.createElement("i");
        d.textContent = t;
        said.push(["me", d.innerHTML]);
        show("say");
        box.querySelector("input").focus();
      });
      m.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          var o = m.querySelector('nav [aria-expanded="true"]');
          show("");
          if (o) o.focus();
        }
      });
      show(innerWidth < 760 ? "" : "info");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
