// @ts-nocheck
"use client";
/* FormPanel from Okkernoot, https://okkernoot.dev/lib/#/c/FormPanel. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FormPanel.css";

export function FormPanel() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var K = {
        "figma.com": ["Figma", "Design software, San Francisco", "figma"],
        "notion.so": ["Notion", "Notes and documents, San Francisco", "notion"],
        "stripe.com": ["Stripe", "Payments, Dublin", "stripe"],
        "linear.app": ["Linear", "Planning for software teams", "linear"],
        "slack.com": ["Slack", "Chat for teams", "slack"],
      },
      L = [
        ["Notion", "notion"],
        ["Linear", "linear"],
        ["Slack", "slack"],
        ["GitHub", "github"],
        ["Stripe", "stripe"],
        ["Zoom", "zoom"],
      ],
      w = query("#fp"),
      f = w.querySelector("form"),
      h = w.querySelector(".cf-fpanel__hit"),
      l = query("#fpl");
    function row() {
      l.innerHTML = L.map(function (c) {
        return (
          '<div class="cf-item">' +
          (c[1]
            ? '<img src="https://okkernoot.dev/lib/media/brands-color/' + c[1] + '.svg" width="22" height="22" alt="">'
            : '<span class="cf-av cf-av--sm">' + c[0][0] + "</span>") +
          '<div><div class="cf-item__t"></div></div></div>'
        );
      }).join("");
      l.querySelectorAll(".cf-item__t").forEach(function (t, i) {
        t.textContent = L[i][0];
      });
    }
    function look() {
      var u = f.url.value
          .trim()
          .toLowerCase()
          .replace(/^https?:\/\//, "")
          .replace(/^www\./, "")
          .replace(/\/.*$/, ""),
        k = K[u];
      if (k) {
        h.innerHTML =
          '<img src="https://okkernoot.dev/lib/media/brands-color/' +
          k[2] +
          '.svg" width="26" height="26" alt=""><span>' +
          k[0] +
          "<small>" +
          k[1] +
          "</small></span>";
        f.name.value = k[0];
      } else
        h.innerHTML =
          "<span>" +
          (u.indexOf(".") > 0 ? "We do not know this one yet" : "Type a web address") +
          "<small>" +
          (u.indexOf(".") > 0 ? "Fill in the name yourself" : "For example notion.so") +
          "</small></span>";
      h.dataset.b = k ? k[2] : "";
    }
    function open(o) {
      w.classList.toggle("is-shut", !o);
      f.inert = !o;
      if (o) f.url.focus({ preventScroll: true });
      else w.querySelector("[data-o]").focus({ preventScroll: true });
    }
    f.url.addEventListener("input", look);
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-o]")) open(true);
      if (e.target.closest("[data-x]")) open(false);
    });
    w.addEventListener("keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!f.name.value.trim()) {
        f.name.focus();
        return;
      }
      L.unshift([f.name.value.trim(), h.dataset.b]);
      row();
      open(false);
      ContentFirst.toast("Company added");
    };
    row();
    look();
  }), []);
  return (
    <div className="okk" data-okk="FormPanel" ref={root}>
      <div className="cf-fpanel" id="fp">
        <div className="cf-fpanel__bg">
          <div className="cf-scr__h">
            <h2
              style={{ margin: "0 auto 0 0", font: "400 26px/32px var(--font-sans)", letterSpacing: "-0.04em" }}
            >
              Companies
            </h2>
            <button data-part="add-company" className="cf-btn cf-btn--primary" type="button" data-o="">Add a company</button>
          </div>
          <div className="cf-rows" id="fpl" />
        </div>
        <form data-part="add-company" className="cf-fpanel__p" aria-label="Add a company">
          <div style={{ display: "flex", alignItems: "center" }}>
            <div className="cf-h2" style={{ marginRight: "auto" }}>New company</div>
            <button data-part="close" className="cf-ib" type="button" aria-label="Close" data-x="">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          </div>
          <label>Website<input data-part="url" className="cf-input" name="url" defaultValue="figma.com" autoComplete="off" /></label>
          <div className="cf-fpanel__hit" />
          <div className="cf-fpanel__2">
            <label>Name<input data-part="name" className="cf-input" name="name" defaultValue="Figma" /></label>
            <label>
              People<button
                data-part="more-than"
                className="cf-select"
                type="button"
                data-do="menu:1 to 10|11 to 50|51 to 200|More than 200"
                data-set=""
              >
                More than 200{" "}<svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </button>
            </label>
          </div>
          <label>
            Who looks after them<button
              data-part="person"
              className="cf-select"
              type="button"
              data-do="menu:Emma Jansen|David Smith|Lina Baker"
              data-set=""
            >
              Emma Jansen{" "}<svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7 10 5 5 5-5" />
              </svg>
            </button>
          </label>
          <label>Note<textarea data-part="note" className="cf-textarea" rows={3} placeholder="How did you meet them?" /></label>
          <div style={{ display: "flex", gap: "8px", marginTop: "auto", justifyContent: "flex-end" }}>
            <button data-part="cancel" className="cf-btn" type="button" data-x="">Cancel</button>
            <button data-part="add" className="cf-btn cf-btn--primary" type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}
