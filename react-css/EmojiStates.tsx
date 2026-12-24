// @ts-nocheck
"use client";
/* EmojiStates from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiStates. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiStates.css";

export function EmojiStates() {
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
    <div className="okk" data-okk="EmojiStates" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="cf-eg">
          <article className="cf-ec cf-ec--plain cf-ec--mid cf-ec--ctr s4">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/coffee-cup.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>All read</h3>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ec--mid cf-ec--ctr s4" data-em-state="empty">
            <div data-when="empty">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/magnifying-glass.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>Nothing found for lamp</h3>
              <div className="cf-ec__acts">
                <button data-part="clear-the-search" className="cf-ec__link" type="button" data-em-to="clear">Clear the search</button>
              </div>
            </div>
            <div data-when="clear" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/desk-lamp.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>48 products</h3>
              <div className="cf-ec__acts">
                <button data-part="search-again" className="cf-ec__link" type="button" data-em-to="empty">Search again</button>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ec--mid cf-ec--ctr s4" data-em-state="off">
            <div data-when="off">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/plug.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>No connection</h3>
              <div className="cf-ec__acts">
                <button data-part="option" className="cf-btn" type="button" data-em-to="on" data-em-busy="">Try again</button>
              </div>
            </div>
            <div data-when="on" hidden>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/router.webp"
                width="140"
                height="140"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <h3>You are online again</h3>
              <div className="cf-ec__acts">
                <button data-part="disconnect" className="cf-ec__link" type="button" data-em-to="off">Disconnect</button>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--sun cf-ec--side s6">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/map.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>This page has moved</h3>
                <div className="cf-ec__acts">
                  <button
                    data-part="option"
                    className="cf-btn"
                    type="button"
                    aria-pressed="false"
                    data-em-press=""
                  >
                    To the front page
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article className="cf-ec cf-ec--mint cf-ec--side s6">
            <div>
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/glass/receipt.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <div>
                <h3>Paid</h3>
                <p>$64.00 on December 21.</p>
                <div className="cf-ec__acts">
                  <button
                    data-part="option"
                    className="cf-btn"
                    type="button"
                    aria-pressed="false"
                    data-em-press=""
                  >
                    See the invoice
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
