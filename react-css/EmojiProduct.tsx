// @ts-nocheck
"use client";
/* EmojiProduct from Okkernoot, https://okkernoot.dev/lib/#/c/EmojiProduct. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EmojiProduct.css";

export function EmojiProduct() {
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
    <div className="okk" data-okk="EmojiProduct" ref={root}>
      <div style={{ padding: "24px" }}>
        <div className="cf-eg" data-em-shop="">
          <article className="cf-ep s3">
            <div className="cf-ep__img cf-ec--sea">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/headphones.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="cf-ec__go"
                type="button"
                aria-pressed="true"
                aria-label="Nova headphones in the bag"
                data-tip="In the bag"
                data-em-add="headphones"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="cf-ep__t">
              <b>Nova headphones</b>
              <span>$129</span>
            </div>
          </article>
          <article className="cf-ep s3">
            <div className="cf-ep__img cf-ec--lime">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/backpack.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="cf-ec__go"
                type="button"
                aria-pressed="true"
                aria-label="North backpack in the bag"
                data-tip="In the bag"
                data-em-add="backpack"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="cf-ep__t">
              <b>North backpack</b>
              <span>$89</span>
            </div>
          </article>
          <article className="cf-ep s3">
            <div className="cf-ep__img cf-ec--sun">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/desk-lamp.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="cf-ec__go"
                type="button"
                aria-pressed="false"
                aria-label="Arc desk lamp in the bag"
                data-tip="In the bag"
                data-em-add="desk-lamp"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="cf-ep__t">
              <b>Arc desk lamp</b>
              <span>$64</span>
            </div>
          </article>
          <article className="cf-ep s3">
            <div className="cf-ep__img cf-ec--rose">
              <img
                className="cf-em"
                src="https://okkernoot.dev/lib/media/emoji3d/realistic/armchair.webp"
                width="170"
                height="170"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <button
                data-part="option"
                className="cf-ec__go"
                type="button"
                aria-pressed="false"
                aria-label="Luna armchair in the bag"
                data-tip="In the bag"
                data-em-add="armchair"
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
                    <path d="M12 5v14M5 12h14" />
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
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="cf-ep__t">
              <b>Luna armchair</b>
              <span>$349</span>
            </div>
          </article>
          <article className="cf-ec cf-ec--plain cf-ep-big s7" data-em-hue-card="">
            <div>
              <h3>Alto guitar</h3>
              <span className="cf-ec__price">$240</span>
              <div className="cf-ec__sw" role="radiogroup" aria-label="Color" data-em-group="">
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="true"
                  aria-label="Honey"
                  data-tip="Honey"
                  data-em-hue="0deg"
                  style={{ "--c": "#f2a35c" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Sea green"
                  data-tip="Sea green"
                  data-em-hue="118deg"
                  style={{ "--c": "#5cc99a" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Blue"
                  data-tip="Blue"
                  data-em-hue="182deg"
                  style={{ "--c": "#6aa6f2" }}
                />
                <button
                  data-part="color"
                  type="button"
                  role="radio"
                  aria-checked="false"
                  aria-label="Pink"
                  data-tip="Pink"
                  data-em-hue="310deg"
                  style={{ "--c": "#ef7f9d" }}
                />
              </div>
            </div>
            <img
              className="cf-em cf-em--hue"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/guitar.webp"
              width="290"
              height="290"
              alt=""
              loading="lazy"
              draggable="false"
            />
          </article>
          <article className="cf-ec cf-ec--plain s5">
            <h3>Bag</h3>
            <ul className="cf-el">
              <li data-em-row="headphones" data-price="129">
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/headphones.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Nova headphones</span>
                <b>$129</b>
              </li>
              <li data-em-row="backpack" data-price="89">
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/backpack.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>North backpack</span>
                <b>$89</b>
              </li>
              <li data-em-row="desk-lamp" data-price="64" hidden>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/desk-lamp.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Arc desk lamp</span>
                <b>$64</b>
              </li>
              <li data-em-row="armchair" data-price="349" hidden>
                <img
                  className="cf-em"
                  src="https://okkernoot.dev/lib/media/emoji3d/realistic/armchair.webp"
                  width="44"
                  height="44"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span>Luna armchair</span>
                <b>$349</b>
              </li>
            </ul>
            <div className="cf-ec__foot">
              <span>Total</span>
              <b data-em-total="">$218</b>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
