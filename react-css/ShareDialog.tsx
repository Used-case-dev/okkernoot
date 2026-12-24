// @ts-nocheck
"use client";
/* ShareDialog from Okkernoot, https://okkernoot.dev/lib/#/c/ShareDialog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ShareDialog.css";

export function ShareDialog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var dlg = query(".cf-share"),
      m = query("#shm"),
      cur = null;
    var CH =
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    dlg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-role]");
      if (b) {
        cur = b;
        var r = b.getBoundingClientRect(),
          d = dlg.getBoundingClientRect();
        m.hidden = false;
        m.style.left = Math.min(r.right - d.left - 190, d.width - 198) + "px";
        m.style.top = r.bottom - d.top + 4 + "px";
        m.querySelector(".is-danger").style.display = b.closest(".cf-share__p") ? "" : "none";
        e.stopPropagation();
        return;
      }
      var it = e.target.closest("[data-r]");
      if (it && cur) {
        if (it.dataset.r === "x") {
          var p = cur.closest(".cf-share__p");
          if (p) p.remove();
        } else cur.innerHTML = it.dataset.r + CH;
        m.hidden = true;
        cur = null;
        return;
      }
      if (!m.contains(e.target)) m.hidden = true;
    });
    query("#shb").onclick = function () {
      var i = query("#shi");
      if (!/^\S+@\S+\.\S+$/.test(i.value)) {
        i.focus();
        return;
      }
      document
        .getElementById("shp")
        .insertAdjacentHTML(
          "beforeend",
          '<div class="cf-share__p"><span class="cf-av cf-av--chrome"></span><div><b style="color:var(--ink-muted);font-weight:400">' +
            i.value.replace(/</g, "&lt;") +
            '</b><span>Invited, just now</span></div><button data-part=send-again class="cf-rolebtn" type="button">Send again</button></div>',
        );
      i.value = "";
    };
    var l = query("#shl"),
      t = l.innerHTML;
    l.onclick = function () {
      try {
        navigator.clipboard.writeText("https://studionorth.okkernoot.dev/r/january");
      } catch (x) {}
      l.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>Copied';
      setTimeout(function () {
        l.innerHTML = t;
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="ShareDialog" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(540px, 100vh)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", placeItems: "center", padding: "clamp(12px, 5vw, 20px)" }}
      >
        <div className="cf-scrim" />
        <div className="cf-dialog cf-share" role="dialog" aria-label="Share">
          <div className="cf-h2">Share the January schedule</div>
          <div className="cf-share__invite">
            <div className="cf-affix">
              <input
                data-part="mail-address"
                type="email"
                placeholder="Mail address"
                aria-label="Mail address"
                id="shi"
              />
              <button data-part="can-edit" className="cf-rolebtn" type="button" data-role="">
                Can edit<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <button data-part="invite" className="cf-btn cf-btn--primary" type="button" id="shb">Invite</button>
          </div>
          <div className="cf-share__people" id="shp">
            <div className="cf-share__p">
              <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
              <div>
                <b>Nora de Wit (you)</b>
                <span>nora@studionorth.com</span>
              </div>
              <span className="cf-item__s" style={{ paddingRight: "8px" }}>Owner</span>
            </div>
            <div className="cf-share__p">
              <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" /></span>
              <div>
                <b>Joris de Vries</b>
                <span>joris@studionorth.com</span>
              </div>
              <button data-part="can-edit" className="cf-rolebtn" type="button" data-role="">
                Can edit<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className="cf-share__p">
              <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" /></span>
              <div>
                <b>Lina Bakker</b>
                <span>lina@studionorth.com</span>
              </div>
              <button data-part="can-comment" className="cf-rolebtn" type="button" data-role="">
                Can comment<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className="cf-share__p">
              <span className="cf-av cf-av--chrome" />
              <div>
                <b style={{ color: "var(--ink-muted)", fontWeight: "400" }}>emma@lightroom.com</b>
                <span>Invited, 2 days ago</span>
              </div>
              <button data-part="send-again" className="cf-rolebtn" type="button">Send again</button>
            </div>
          </div>
          <div className="cf-share__general">
            <i>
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
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </i>
            <div style={{ flex: "1" }}>
              <div className="cf-item__t" style={{ fontSize: "13.5px" }}>Everyone with the link</div>
              <div className="cf-item__s">Also without an account</div>
            </div>
            <button data-part="can-view" className="cf-rolebtn" type="button" data-role="">
              Can view<svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          <div className="cf-share__foot">
            <button data-part="copy-link" className="cf-btn cf-btn--soft" type="button" id="shl">
              <svg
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
                <path
                  d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
                />
              </svg>Copy link
            </button>
            <button data-part="ready" className="cf-btn" type="button">Ready</button>
          </div>
          <div
            className="cf-menu"
            id="shm"
            hidden
            style={{ position: "absolute", width: "190px", zIndex: "30" }}
          >
            <div data-part="menu-item" className="cf-menu__item" data-r="Can edit">Can edit</div>
            <div data-part="menu-item" className="cf-menu__item" data-r="Can comment">Can comment</div>
            <div data-part="menu-item" className="cf-menu__item" data-r="Can view">Can view</div>
            <hr />
            <div data-part="menu-item" className="cf-menu__item is-danger" data-r="x">Remove access</div>
          </div>
        </div>
      </div>
    </div>
  );
}
