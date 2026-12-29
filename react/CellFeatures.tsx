// @ts-nocheck
"use client";
/* CellFeatures from Okkernoot, https://okkernoot.dev/lib/#/c/CellFeatures. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CellFeatures() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ce"), put = function (q, h) { w.querySelector(q).innerHTML = h; }, r = function (c, x, y, a, b, s) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '"' + (s ? ' style="' + s + '"' : "") + "/>"; }, h = "", i, j;
    /* The same seven amounts, left and right of the line in the middle. */
    [52, 30, 64, 22, 44, 58, 36].forEach(function (n, k) { h += r("a", 66 - n, 4 + k * 13, n, 8) + r("c r", 74, 4 + k * 13, n, 8, "transition-delay:" + k * 30 + "ms"); }); put(".twice .l", h);
    for (h = "", i = 0; i <= 24; i++) h += r("c", i * 6, i % 6 ? 58 : 48, 1, i % 6 ? 12 : 22); put(".day", h + r("end o", 104.5, 22.5, 18, 18) + r("a go", 0, 22, 19, 19));
    var A = [1, 2, 8, 9, 10, 17], X = [5, 12, 13, 20, 21, 27]; for (h = "", i = 0; i < 4; i++) for (j = 0; j < 7; j++) { var n = i * 7 + j; h += r(A.indexOf(n) >= 0 ? "a" : X.indexOf(n) >= 0 ? "x" : "o", j * 20 + (A.indexOf(n) >= 0 || X.indexOf(n) >= 0 ? 0 : .5), 9 + i * 20 + (A.indexOf(n) >= 0 || X.indexOf(n) >= 0 ? 0 : .5), 16, 16, "--i:" + n); } put(".grid", h);
    for (h = "", i = 0; i < 5; i++) h += r("c", 0, 6 + i * 18, 58, 12) + r("b", 64, 6 + i * 18, 58, 12, "--x:" + [14, 26, 6, 20, 10][i] + "px;transition-delay:" + i * 45 + "ms"); put(".book", h);
    for (h = "", i = 0; i < 6; i++) h += (i ? r("c", i * 26 - 8, 47, 8, 2) : "") + r(i === 3 ? "b miss" : "a", i * 26, 39, 18, 18); put(".chain", h);
  }), []);
  return (
    <div className="okk" data-okk="CellFeatures" ref={root}>
      <section
        className="relative max-w-300 my-0 mx-auto py-[clamp(28px,5vw,64px)] px-8 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-muted) [--h:color-mix(in_srgb,var(--ink-strong)_12%,transparent)] [--a:#2745f2] [--b:#93a7ff] [--c:#dde4ff] [--w:var(--surface-raised)] [font-feature-settings:normal] max-[560px]:py-8 max-[560px]:px-4 [&_a]:text-inherit [&_a]:no-underline [&_svg_rect]:[transition:fill_.15s_steps(1),x_.45s_cubic-bezier(.4,0,.1,1),y_.45s_cubic-bezier(.4,0,.1,1),height_.45s_cubic-bezier(.4,0,.1,1),width_.45s_cubic-bezier(.4,0,.1,1),translate_.45s_cubic-bezier(.4,0,.1,1)] motion-reduce:[&&_svg_rect]:transition-none [[data-theme=dark]_&]:[--a:#7890ff] [[data-theme=dark]_&]:[--b:#4a60d6] [[data-theme=dark]_&]:[--c:#28315f] [&_.c]:fill-(--c) [&_.a]:fill-(--a) [&_.b]:fill-(--b) [&_a:focus-visible]:[outline:1px_solid_var(--a)] [&&_a:focus-visible]:[outline-offset:-2px]"
        id="ce"
      >
        <h2
          className="max-w-[14em] mx-0 mt-0 mb-[clamp(28px,4vw,52px)] p-0 font-normal tracking-[-.04em] text-(--ink-strong) text-balance text-[length:clamp(24px,3.8vw,48px)]/[1.08]"
        >
          What you get on day one{" "}<span className="text-(--ink-faint)">and never have to build</span>
        </h2>
        <ul
          className="grid grid-cols-3 gap-px m-0 p-0 bg-(--h) list-none shadow-[0_0_0_1px_var(--h)] max-[900px]:grid-cols-2 max-[560px]:grid-cols-[minmax(0,1fr)]"
        >
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg
              className="twice block w-38 h-24 overflow-visible [li:hover_&_.r]:fill-(--a)"
              viewBox="0 0 152 96"
              aria-hidden="true"
            >
              <g className="l [translate:0_0]" />
            </svg>
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                Every cent twice
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">Each payment is written on both sides, so the books always add up.</p>
            </div>
          </li>
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg className="block w-38 h-24 overflow-visible" viewBox="0 0 152 96" aria-hidden="true">
              <rect
                className="fill-(--c) [li:hover_&]:fill-(--a) [li:hover_&:nth-of-type(2)]:[transition-delay:.35s]"
                x=".5"
                y="18.500"
                width="60"
                height="60"
              />
              <rect
                className="fill-(--c) [li:hover_&]:fill-(--a) [li:hover_&:nth-of-type(2)]:[transition-delay:.35s]"
                x="68.500"
                y="18.500"
                width="60"
                height="60"
              />
              <rect
                className="o fill-none stroke-(--control-line) stroke-1"
                x=".5"
                y="18.500"
                width="60"
                height="60"
              />
              <rect
                className="o fill-none stroke-(--control-line) stroke-1"
                x="68.500"
                y="18.500"
                width="60"
                height="60"
              />
            </svg>
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                Two people say yes
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">Above an amount you choose, a second person has to look first.</p>
            </div>
          </li>
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg
              className="day block w-38 h-24 overflow-visible [&_.go]:[translate:0_0] [li:hover_&_.go]:[translate:104px_0] [li:hover_&_.end]:fill-(--c)"
              viewBox="0 0 152 96"
              aria-hidden="true"
            />
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                There the same day
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">What comes in before four is in your own account that evening.</p>
            </div>
          </li>
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg
              className="grid block w-38 h-24 overflow-visible [&&&_rect]:[transition-delay:calc(var(--i,0)_*_14ms)] [&_.x]:fill-(--c) [li:hover_&_.x]:fill-(--a) [li:hover_&_.a]:fill-(--c)"
              viewBox="0 0 152 96"
              aria-hidden="true"
            />
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                Access by role
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">Everybody sees what belongs to their work, and nothing next to it.</p>
            </div>
          </li>
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg
              className="book block w-38 h-24 overflow-visible [&_rect]:[translate:var(--x,0)_0] [li:hover_&_rect]:[translate:0_0] [li:hover_&_.b]:fill-(--a)"
              viewBox="0 0 152 96"
              aria-hidden="true"
            />
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                Matches your books
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">Payments find their own invoice, also when the reference is wrong.</p>
            </div>
          </li>
          <li
            className="grid content-between gap-12 min-h-75 px-8 pt-8 pb-6 bg-(--w) transition-[background-color] duration-200 ease-[ease] max-[900px]:min-h-65 max-[560px]:px-5 max-[560px]:gap-6 max-[560px]:min-h-0 max-[560px]:pt-6 max-[560px]:pb-5 hover:bg-[color-mix(in_srgb,var(--w)_55%,var(--surface-sunk))]"
          >
            <svg
              className="chain block w-38 h-24 overflow-visible [&_.miss]:[translate:0_-20px] [li:hover_&_.miss]:[translate:0_0] [li:hover_&_.miss]:fill-(--a)"
              viewBox="0 0 152 96"
              aria-hidden="true"
            />
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 p-0 text-[20px]/[24px] font-normal tracking-[-.02em] text-(--ink-strong)"
              >
                Nothing gets lost
              </h3>
              <p className="max-w-72.5 m-0 p-0 text-pretty">A message that does not arrive is sent again until your app says yes.</p>
            </div>
          </li>
        </ul>
      </section>
    </div>
  );
}
