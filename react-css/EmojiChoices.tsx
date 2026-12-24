// @ts-nocheck
"use client";
/* EmojiChoices from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiChoices. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiChoices.css";

export function EmojiChoices() {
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
    <div className="okk" data-okk="EmojiChoices" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="cf-eg">
          <div className="cf-ecat s12" role="radiogroup" aria-label="Category" data-em-group="">
            <button data-part="category" type="button" role="radio" aria-checked="true">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/house.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Homes</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/bed.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Rooms</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/sailboat.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Boats</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Bikes</span>
            </button>{" "}
            <button data-part="category" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/guitar.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Music</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/cake.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Party</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/camera.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Photo</span>
            </button>{" "}
            <button data-part="option" type="button" role="radio" aria-checked="false">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/coffee-cup.webp"
                width="72"
                height="72"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <span>Cafes</span>
            </button>
          </div>
          <article className="cf-ec cf-ec--plain s6">
            <h3>Settings</h3>
            <ul className="cf-el cf-el--set">
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/bell.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Notifications</span>
                <button
                  data-part="toggle"
                  className="cf-toggle"
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label="Notifications"
                  data-em-switch=""
                />
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/padlock.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Sign in with a code</span>
                <button
                  data-part="toggle"
                  className="cf-toggle"
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label="Sign in with a code"
                  data-em-switch=""
                />
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/cloud.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Backup every night</span>
                <button
                  data-part="toggle"
                  className="cf-toggle"
                  type="button"
                  role="switch"
                  aria-checked="false"
                  aria-label="Backup every night"
                  data-em-switch=""
                />
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/globe.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Language</span>
                <b>English</b>
              </li>
            </ul>
          </article>
          <article className="cf-ec cf-ec--dawn s6">
            <h3>Today</h3>
            <ul className="cf-el cf-el--note">
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Your parcel is on its way</span>
                <time>5 min</time>
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/speech-bubble.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Nora replied to your design</span>
                <time>22 min</time>
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/calendar.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Meeting at 11:00</span>
                <time>1 hour</time>
              </li>
              <li>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/trophy.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>This week's goal is done</span>
                <time>3 hours</time>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
}
