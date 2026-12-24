// @ts-nocheck
"use client";
/* EmojiWarning from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiWarning. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiWarning.css";

export function EmojiWarning() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    function wireEmoji(root) {
      function busy(btn, then) {
        if (btn.dataset.busy) return;
        var html = btn.innerHTML,
          w = btn.offsetWidth;
        btn.dataset.busy = "1";
        btn.style.minWidth = w + "px";
        btn.innerHTML = '<span class="cf-spin"></span>';
        setTimeout(function () {
          btn.innerHTML = html;
          btn.style.minWidth = "";
          delete btn.dataset.busy;
          then();
        }, 700);
      }
      function soft(change, els) {
        if (window.ContentFirst && window.ContentFirst.smooth) window.ContentFirst.smooth(change, els);
        else change();
      }
      function go(btn) {
        var card = btn.closest("[data-em-state]");
        function swap() {
          card.setAttribute("data-em-state", btn.dataset.emTo);
          var next = null,
            back = btn.closest("[data-when]");
          card.querySelectorAll("[data-when]").forEach(function (x) {
            x.hidden = x.dataset.when !== btn.dataset.emTo;
            if (!x.hidden) next = x.querySelector("button");
          });
          if (next && back && back.hidden) next.focus({ preventScroll: true });
        }
        /* the card grows to its new size and the text fades, when the library's own script is there */
        soft(swap, [card]);
      }
      function nudge(el) {
        el.classList.remove("is-nudge");
        void el.offsetWidth;
        el.classList.add("is-nudge");
      }
      function flip(el, attr) {
        var on = el.getAttribute(attr) !== "true";
        el.setAttribute(attr, on);
        return on;
      }
      function onClick(e) {
        var t = e.target.closest("button");
        if (!t || !root.contains(t)) return;
        var d = t.dataset;
        if ("emTo" in d) {
          if ("emNudge" in d) return nudge(t.closest(".cf-ec"));
          if ("emBusy" in d)
            return busy(t, function () {
              go(t);
            });
          return go(t);
        }
        if ("emPress" in d) {
          t.setAttribute("aria-pressed", "true");
          nudge(t.closest(".cf-ec"));
          setTimeout(function () {
            t.setAttribute("aria-pressed", "false");
          }, 700);
          return;
        }
        if ("emToggle" in d) {
          var on = flip(t, "aria-pressed");
          t.closest("[data-em-play]").classList.toggle("is-on", on);
          t.setAttribute("data-tip", on ? "Pause" : "Play");
          t.setAttribute("aria-label", on ? "Pause" : "Play");
          return;
        }
        if ("emSwitch" in d) {
          flip(t, "aria-checked");
          return;
        }
        if ("emCheck" in d) {
          flip(t, "aria-checked");
          var list = t.closest("[data-em-list]"),
            all = list.querySelectorAll("[data-em-check]"),
            done = list.querySelectorAll('[data-em-check][aria-checked="true"]').length;
          list.querySelector("[data-em-count]").textContent =
            done === all.length ? "All done" : done + " of " + all.length;
          list.querySelector("[data-em-bar]").style.width = (done / all.length) * 100 + "%";
          return;
        }
        if ("emAdd" in d) {
          var shop = t.closest("[data-em-shop]"),
            row = shop.querySelector('[data-em-row="' + d.emAdd + '"]'),
            sum = 0;
          var added = flip(t, "aria-pressed");
          soft(
            function () {
              row.hidden = !added;
            },
            [shop].concat([].slice.call(shop.querySelectorAll("[data-em-row]"))),
          );
          shop.querySelectorAll("[data-em-row]").forEach(function (r) {
            if (r === row ? added : !r.hidden) sum += Number(r.dataset.price);
          });
          shop.querySelector("[data-em-total]").textContent = "$" + sum;
          return;
        }
        if ("emCopy" in d) {
          if (navigator.clipboard) navigator.clipboard.writeText(d.emCopy).catch(function () {});
          var label = t.querySelector("span");
          label.textContent = "Copied";
          t.classList.add("is-done");
          setTimeout(function () {
            label.textContent = d.emCopy;
            t.classList.remove("is-done");
          }, 1400);
          return;
        }
        if (t.getAttribute("role") === "radio" && t.closest("[data-em-group]")) {
          t.closest("[data-em-group]")
            .querySelectorAll("[role=radio]")
            .forEach(function (x) {
              x.setAttribute("aria-checked", x === t);
            });
          if ("emHue" in d) t.closest("[data-em-hue-card]").style.setProperty("--hue", d.emHue);
        }
      }
      root.addEventListener("click", onClick);
      return function () {
        root.removeEventListener("click", onClick);
      };
    }
    wireEmoji(document.body);
  }), []);
  return (
    <div className="okk" data-okk="EmojiWarning" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="cf-eg">
          <article className="cf-ec cf-ec--rose cf-ec--mid s4" role="alert" data-em-state="open">
            <div data-when="open">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/credit-card.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Payment failed</h3>
              <p>Your card expired on November 30.</p>
              <div className="cf-ec__acts">
                <button
                  data-part="renew-card"
                  className="cf-btn"
                  type="button"
                  data-em-to="done"
                  data-em-busy=""
                >
                  Renew card
                </button>
              </div>
            </div>
            <div data-when="done" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/check-mark.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Paid again</h3>
              <p>The invoice is in your mail.</p>
              <div className="cf-ec__acts">
                <button data-part="back" className="cf-ec__link" type="button" data-em-to="open">Back</button>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--sky cf-ec--mid s4" role="alert" data-em-state="open">
            <div data-when="open">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/security-camera.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Is this you?</h3>
              <p>Signed in from Utrecht at 9:41.</p>
              <div className="cf-ec__acts">
                <button data-part="that-was-me" className="cf-btn" type="button" data-em-to="yes">That was me</button>
                <button data-part="block" className="cf-ec__link" type="button" data-em-to="no">Block</button>
              </div>
            </div>
            <div data-when="yes" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/shield.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Noted</h3>
              <p>This device can come in from now on.</p>
              <div className="cf-ec__acts">
                <button data-part="undo" className="cf-ec__link" type="button" data-em-to="open">Undo</button>
              </div>
            </div>
            <div data-when="no" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/padlock.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Locked</h3>
              <p>Choose a new password now.</p>
              <div className="cf-ec__acts">
                <button data-part="undo" className="cf-ec__link" type="button" data-em-to="open">Undo</button>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--sun cf-ec--mid s4">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/filing-cabinet.webp"
                width="108"
                height="108"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Almost full</h3>
              <p>9.2 of 10 GB used.</p>
              <div
                className="cf-ec__bar"
                role="meter"
                aria-label="Storage"
                aria-valuenow="92"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <i style={{ width: "92%" }} />
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ec--line s12" data-em-state="open">
            <div data-when="open">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/traffic-cone.webp"
                width="52"
                height="52"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Maintenance tonight from 2:00 to 3:00</h3>
              <button
                data-part="close"
                className="cf-ib"
                type="button"
                aria-label="Close"
                data-tip="Close"
                data-tip-align="end"
                data-em-to="closed"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div data-when="closed" hidden>
              <button data-part="bring-it-back" className="cf-ec__link" type="button" data-em-to="open">Bring it back</button>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ec--side s6" data-em-state="open">
            <div data-when="open">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/trash-can.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Delete this project?</h3>
                <p>You can undo this for thirty days.</p>
                <div className="cf-ec__acts">
                  <button data-part="delete" className="cf-btn" type="button" data-em-to="gone">Delete</button>
                  <button
                    data-part="keep"
                    className="cf-ec__link"
                    type="button"
                    data-em-to="open"
                    data-em-nudge=""
                  >
                    Keep
                  </button>
                </div>
              </div>
            </div>
            <div data-when="gone" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/check-mark.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Deleted</h3>
                <p>You can get it back until January 20.</p>
                <div className="cf-ec__acts">
                  <button data-part="get-it-back" className="cf-ec__link" type="button" data-em-to="open">Get it back</button>
                </div>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--ember cf-ec--side s6" role="status">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/fire-extinguisher.webp"
                width="132"
                height="132"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Payments are down</h3>
                <p><i className="cf-ec__dot" />We have been on it since 14:05.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
