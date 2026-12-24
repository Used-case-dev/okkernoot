// @ts-nocheck
"use client";
/* XProfile from Okkernoot, https://okkernoot.dev/lib/#/c/XProfile. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function XProfile() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query(".x-xf"),
      link = w.querySelector(".x-xf-l"),
      card = w.querySelector(".x-xf-c"),
      wait;
    function show(on) {
      card.classList.toggle("is-open", on);
      link.setAttribute("aria-expanded", on);
    }
    /* A short wait on both sides: the card does not flash when the pointer passes, and you can move from the name to the card. */
    function soon(on) {
      clearTimeout(wait);
      wait = setTimeout(show, on ? 180 : 260, on);
    }
    [link, card].forEach(function (e) {
      e.addEventListener("pointerenter", function (p) {
        if (p.pointerType === "mouse") soon(true);
      });
      e.addEventListener("pointerleave", function (p) {
        if (p.pointerType === "mouse") soon(false);
      });
    });
    link.onclick = function (e) {
      if (e.detail === 0 || !matchMedia("(hover: hover)").matches) show(!card.classList.contains("is-open"));
    };
    w.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        show(false);
        link.focus();
      }
    });
    var b = w.querySelector(".x-xf-h button"),
      n = w.querySelector("[data-n]");
    function word(hover) {
      var on = b.getAttribute("aria-pressed") === "true";
      b.textContent = on ? (hover ? "Unfollow" : "Following") : "Follow";
    }
    b.onclick = function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
      n.textContent = (+n.dataset.n + on).toLocaleString("en-US");
      word();
    };
    b.onpointerenter = function () {
      word(true);
    };
    b.onpointerleave = function () {
      word();
    };
  }), []);
  return (
    <div className="okk" data-okk="XProfile" ref={root}>
      <section
        className="cf-k cf-kd x-xf grid items-start justify-items-center w-full min-h-125 px-4 pt-8 pb-10 text-[15px]/[21px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
      >
        <div className="relative w-[min(420px,100%)] m-0 text-[19px]/[30px] tracking-[-0.015em]">
          The clay comes from{" "}<span style={{ whiteSpace: "nowrap" }}>
            <button
              data-part="profile"
              className="x-xf-l inline! rounded-[6px] text-[#1277c4]! [:is(.dark,[data-theme=dark])_&]:text-[#5cb8f7]!"
              type="button"
              aria-expanded="true"
              aria-controls="x-xf"
            >
              @noordklei
            </button>,
          </span>{" "}twenty minutes by bike from the studio.{" "}<div
            className="x-xf-c is-open absolute left-0 top-full z-2 w-[min(340px,100%)] mt-3 overflow-hidden rounded-[26px] bg-(--surface-raised) text-[15px]/[21px] tracking-normal shadow-[0_1px_2px_#0a0a0b0f,0_30px_70px_-26px_#0a0a0b59] origin-[38%_0] [transition:opacity_0.18s,transform_0.42s_var(--spring),visibility_0s] [&:not(.is-open)]:opacity-0 [&:not(.is-open)]:invisible [&:not(.is-open)]:transform-[translateY(-6px)_scale(0.94)] [&:not(.is-open)]:[transition:opacity_0.14s,transform_0.14s,visibility_0s_0.14s]"
            id="x-xf"
            role="group"
            aria-label="Noordklei on X"
          >
            <img
              className="block w-full h-26 object-cover"
              src="https://okkernoot.dev/lib/media/photos/ceramics.jpg"
              alt=""
            />
            <div className="px-5 pt-0 pb-5">
              <div className="x-xf-h flex items-end justify-between -mt-8.5">
                <img
                  className="size-18 rounded-full object-cover shadow-[0_0_0_4px_var(--surface-raised)]"
                  src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                  alt="Lina Baker"
                  width="72"
                  height="72"
                />
                <button
                  className="h-9 min-w-24.5 py-0 px-4.5 rounded-full bg-(--action) text-[14px]/[20px] font-medium text-center text-(--on-action) [transition:background-color_0.2s,color_0.2s,scale_0.3s_var(--spring)] active:scale-95 aria-pressed:bg-(--surface-chip) aria-pressed:text-(--ink-strong) hover:aria-pressed:bg-[#d9304f1f] hover:aria-pressed:text-[#c0253f]"
                  data-part="follow"
                  type="button"
                  aria-pressed="false"
                >
                  Follow
                </button>
              </div>
              <div
                className="flex items-center gap-[5px] mt-3 text-[18px]/[24px] font-semibold tracking-[-0.02em]"
              >
                Noordklei{" "}<svg viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="Verified">
                  <path
                    fill="#1d9bf0"
                    d="M12 1.6l2.6 2 3.300-.2 1 3.100 2.700 1.900-1 3.100 1 3.200-2.700 1.900-1 3.100-3.300-.2-2.600 2-2.600-2-3.300.2-1-3.100-2.700-1.900 1-3.200-1-3.100 2.700-1.900 1-3.100 3.300.2z"
                  />
                  <path
                    d="M8 11.700l2.700 2.700 5.300-5.500"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <small className="text-[14px]/[20px] text-(--ink-muted)">@noordklei</small>
              <p className="mx-0 mt-2.5 mb-3">Lina digs, sieves and bakes. River clay from the north of Holland, sold by the bag.</p>
              <div className="flex gap-4.5 text-[14px] text-(--ink-muted)">
                <span><b className="font-semibold tabular-nums text-(--ink-strong)">214</b>{" "}Following</span>
                <span><b className="font-semibold tabular-nums text-(--ink-strong)" data-n="6120">6,120</b>{" "}Followers</span>
              </div>
              <div className="flex items-center gap-2.5 mt-3.5 text-[13px]/[18px] text-(--ink-muted)">
                <span className="flex flex-none">
                  <img
                    className="size-6 rounded-full object-cover shadow-[0_0_0_2px_var(--surface-raised)]"
                    src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                    alt=""
                  />
                  <img
                    className="size-6 -ml-2 rounded-full object-cover shadow-[0_0_0_2px_var(--surface-raised)]"
                    src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                    alt=""
                  />
                  <img
                    className="size-6 -ml-2 rounded-full object-cover shadow-[0_0_0_2px_var(--surface-raised)]"
                    src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
                    alt=""
                  />
                </span>Followed by Emma, Arjun and 11 others you follow
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
