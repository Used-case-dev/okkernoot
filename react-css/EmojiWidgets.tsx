// @ts-nocheck
"use client";
/* EmojiWidgets from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiWidgets. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiWidgets.css";

export function EmojiWidgets() {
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
    <div className="okk" data-okk="EmojiWidgets" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="cf-eg">
          <article className="cf-ec cf-ec--rain cf-ec--mid s4">
            <span className="cf-ec__num">14°</span>
            <h3>Rain from 15:00</h3>
            <img
              className="cf-em cf-em--br"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/umbrella.webp"
              width="180"
              height="180"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article className="cf-ec cf-ec--ember cf-ec--mid s4">
            <img
              className="cf-em cf-em--tr"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/medal.webp"
              width="130"
              height="130"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <span className="cf-ec__num">12</span>
            <h3>days in a row</h3>
            <div className="cf-ec__week" aria-hidden="true">
              <span className="on">
                <i>
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>m
              </span>
              <span className="on">
                <i>
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>t
              </span>
              <span className="on">
                <i>
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>w
              </span>
              <span className="on">
                <i>
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>t
              </span>
              <span className="on">
                <i>
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </i>f
              </span>
              <span><i />s</span>
              <span><i />s</span>
            </div>
          </article>
          <article className="cf-ec cf-ec--sky cf-ec--mid s4">
            <img
              className="cf-em cf-em--tr"
              src="https://okkernoot.dev/lib/media/emoji3d/glass/money-box.webp"
              width="150"
              height="150"
              alt=""
              loading="lazy"
              draggable="false"
            />
            <span className="cf-ec__num">$640</span>
            <h3>saved of $900</h3>
            <div
              className="cf-ec__bar"
              role="meter"
              aria-label="Savings goal"
              aria-valuenow="71"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <i style={{ width: "71%" }} />
            </div>
          </article>
          <article className="cf-ec cf-ec--plain s7">
            <h3>Today between 14:00 and 15:00</h3>
            <ol className="cf-et">
              <li className="on">
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/cardboard-box.webp"
                  width="92"
                  height="92"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Packed</span>
              </li>
              <li className="on is-now">
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/delivery-van.webp"
                  width="112"
                  height="112"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>On its way</span>
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/glass/front-door.webp"
                  width="92"
                  height="92"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Delivered</span>
              </li>
            </ol>
          </article>
          <article className="cf-ec cf-ec--sea cf-ec--side s5" data-em-play="">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/microphone.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Episode 12</h3>
                <div className="cf-ec__wave" aria-hidden="true">
                  <i style={{ height: "9px", animationDelay: "0ms" }} />
                  <i style={{ height: "16px", animationDelay: "-90ms" }} />
                  <i style={{ height: "24px", animationDelay: "-180ms" }} />
                  <i style={{ height: "14px", animationDelay: "-270ms" }} />
                  <i style={{ height: "28px", animationDelay: "-360ms" }} />
                  <i style={{ height: "20px", animationDelay: "-450ms" }} />
                  <i style={{ height: "11px", animationDelay: "-540ms" }} />
                  <i style={{ height: "25px", animationDelay: "-630ms" }} />
                  <i style={{ height: "17px", animationDelay: "-720ms" }} />
                  <i style={{ height: "30px", animationDelay: "-810ms" }} />
                  <i style={{ height: "13px", animationDelay: "-900ms" }} />
                  <i style={{ height: "22px", animationDelay: "-990ms" }} />
                  <i style={{ height: "10px", animationDelay: "-1080ms" }} />
                  <i style={{ height: "18px", animationDelay: "-1170ms" }} />
                </div>
                <button
                  data-part="play"
                  className="cf-ec__go cf-ec__go--in"
                  type="button"
                  aria-pressed="false"
                  aria-label="Play"
                  data-tip="Play"
                  data-em-toggle=""
                >
                  <span>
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
                      <path d="M8 5.5v13l10.5-6.5z" />
                    </svg>
                  </span>
                  <span>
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
                      <path d="M9 6v12M15 6v12" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ec--side s5" data-em-state="ask">
            <div data-when="ask">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>One cookie to count visits</h3>
                <div className="cf-ec__acts">
                  <button data-part="fine" className="cf-btn" type="button" data-em-to="yes">Fine</button>
                  <button data-part="rather-not" className="cf-ec__link" type="button" data-em-to="no">Rather not</button>
                </div>
              </div>
            </div>
            <div data-when="yes" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-cutter.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Kept for a year</h3>
                <div className="cf-ec__acts">
                  <button data-part="change" className="cf-ec__link" type="button" data-em-to="ask">Change</button>
                </div>
              </div>
            </div>
            <div data-when="no" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/cookie-tin.webp"
                width="128"
                height="128"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>The tin stays closed</h3>
                <div className="cf-ec__acts">
                  <button data-part="change" className="cf-ec__link" type="button" data-em-to="ask">Change</button>
                </div>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--rose cf-ec--side s7">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/price-tag.webp"
                width="150"
                height="150"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>20% off your first order</h3>
                <div className="cf-ec__acts">
                  <button
                    data-part="season"
                    className="cf-btn cf-ec__code"
                    type="button"
                    data-em-copy="WINTER20"
                  >
                    <span>WINTER20</span>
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
                      <rect x="8" y="8" width="12" height="12" rx="2.5" />
                      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
