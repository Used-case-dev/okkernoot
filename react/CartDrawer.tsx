// @ts-nocheck
"use client";
/* CartDrawer from Okkernoot, https://okkernoot.dev/lib/#/c/CartDrawer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CartDrawer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var I = [
        ["Oak chair", "Natural", "chair.jpg", 289, 1],
        ["Clay vase", "Sand", "vase.jpg", 64, 1],
        ["Potted plant", "Large", "plant.jpg", 38, 1],
      ],
      L = query("#cdl"),
      S = query("#cds"),
      T = query("#cdt"),
      FREE = 400;
    var M =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
      P =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>';
    function eur(n) {
      return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0 });
    }
    function draw() {
      L.innerHTML =
        I.map(function (x, i) {
          return (
            '<div class="cf-cartitem flex gap-3 py-3 px-0 [&_img]:rounded-[8px] [&_img]:w-18 [&_img]:h-22 [&_img]:object-cover [&_img]:bg-(--surface-sunk) [&_img]:flex-none [&>div]:flex-1 [&>div]:min-w-0 [&>div]:flex [&>div]:flex-col [&_b]:gap-2 [&_b]:text-[14px]/[20px] [&_b]:flex [&_b]:justify-between [&_b]:font-normal [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal] [.cf-cartitem+&]:shadow-[0_-1px_0_var(--line)]"><img src="https://okkernoot.dev/lib/media/products/' +
            x[2] +
            '" alt=""><div><b>' +
            x[0] +
            "<span>" +
            eur(x[3] * x[4]) +
            "</span></b><small>" +
            x[1] +
            '</small><div class="cf-cartitem-q flex items-center justify-between mt-auto"><div class="cf-stepper inline-flex items-center gap-0.5 p-1 rounded-(--radius-md) bg-(--surface-chip) [&_span]:text-[16px]/[20px] [&_span]:min-w-11 [&_span]:text-center [&_span]:font-normal [&_span]:text-(--ink-strong) [&_span]:tabular-nums [&_span]:[font-feature-settings:normal] [.cf-cartitem_&]:p-0.5 [&_button:not(.cf-ib)]:size-7 [&_button:not(.cf-ib)]:rounded-[8px] [&_button:not(.cf-ib)]:border-0 [&_button:not(.cf-ib)]:grid [&_button:not(.cf-ib)]:items-center [&_button:not(.cf-ib)]:justify-items-center [&_button:not(.cf-ib)]:bg-transparent [&_button:not(.cf-ib)]:bg-none [&_button:not(.cf-ib)]:text-(--ink-muted) [&_button:not(.cf-ib)]:cursor-pointer [&_button:not(.cf-ib)]:[transition:background-color_var(--dur-fast),color_var(--dur-fast)] [.cf-cartitem_&_button]:size-7 [.cf-cartitem_&_span]:min-w-7 [.cf-cartitem_&_span]:text-[14px] [&_button:not(.cf-ib):hover]:bg-(--surface-raised) [&_button:not(.cf-ib):hover]:text-(--ink-strong) [&_button:not(.cf-ib):disabled]:opacity-35 [&_button:not(.cf-ib):disabled]:pointer-events-none [.cf-cartitem_&_button:active]:scale-97"><button data-part=less type="button" aria-label="Less" data-i="' +
            i +
            '" data-d="-1">' +
            M +
            "</button><span>" +
            x[4] +
            '</span><button data-part=more type="button" aria-label="More" data-i="' +
            i +
            '" data-d="1">' +
            P +
            '</button></div><button data-part=remove class="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" style="font-weight:400;color:var(--ink-muted)" data-rm="' +
            i +
            '">Remove</button></div></div></div>'
          );
        }).join("") || '<p class="cf-item-s text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]" style="padding:20px 0">Your bag is empty.</p>';
      var t = I.reduce(function (a, x) {
        return a + x[3] * x[4];
      }, 0);
      T.textContent = eur(t);
      var left = FREE - t;
      S.innerHTML =
        (left > 0 ? "Another " + eur(left) + " until free shipping" : "You get free shipping") +
        '<div class="cf-pbar-track flex gap-0.5 h-px overflow-hidden rounded-full bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:bg-(--data) [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out) [.cf-cart-ship_&]:h-px [.cf-cart-ship_&]:mt-2 [&_i.b]:bg-(--ink-muted)"><i style="width:' +
        Math.min(100, (t / FREE) * 100) +
        '%"></i></div>';
    }
    L.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.rm) {
        I.splice(+b.dataset.rm, 1);
      } else if (b.dataset.d) {
        var x = I[+b.dataset.i];
        x[4] += +b.dataset.d;
        if (x[4] <= 0) I.splice(+b.dataset.i, 1);
      }
      draw();
    });
    draw();
    var c = query(".cf-cart"),
      m = query("#cdm"),
      o = query("#cdo"),
      x = query("#cdc");
    function set(v) {
      c.classList.toggle("is-shut", !v);
      m.classList.toggle("is-shut", !v);
      c.inert = !v;
      (v ? x : o).focus({ preventScroll: true });
    }
    x.onclick = m.onclick = function () {
      set(false);
    };
    o.onclick = function () {
      set(true);
    };
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape" && !c.inert) set(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="CartDrawer" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(600px, 100vh)", overflow: "hidden", background: "var(--surface-sunk)" }}
      >
        <div style={{ padding: "28px", maxWidth: "520px" }}>
          <div
            className="m-0 text-[40px]/[44px] font-normal tracking-[-.04em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[24px]/[28px]"
            style={{ fontSize: "32px", lineHeight: "38px" }}
          >
            Oak chair
          </div>
          <p
            className="m-0 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ marginTop: "6px" }}
          >
            $289
          </p>
          <button
            data-part="open-bag"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            id="cdo"
            style={{ marginTop: "16px" }}
          >
            Open bag
          </button>
        </div>
        <div
          className="absolute inset-0 bg-[rgba(10,10,11,.14)] transition-opacity duration-300 ease-[ease] [&.is-shut]:opacity-0 [&.is-shut]:pointer-events-none"
          id="cdm"
        />
        <aside
          className="cf-cart absolute inset-y-0 right-0 flex flex-col w-[min(400px,100%)] bg-(--surface-raised) shadow-[-18px_0_50px_rgba(10,10,11,.1)] animate-[t-in-panel_460ms_var(--ease-out)_backwards] transition-[transform] duration-360 ease-(--ease-out) [&.is-shut]:transform-[translateX(105%)]"
          aria-label="Bag"
        >
          <div className="flex items-center justify-between px-5 pt-4 pb-1.5">
            <div
              className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              Bag
            </div>
            <button
              data-part="close"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              type="button"
              data-tip="Close"
              data-tip-side="bottom"
              data-tip-align="end"
              aria-label="Close"
              id="cdc"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div
            className="cf-cart-ship px-5 pt-2 pb-3 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            id="cds"
          />
          <div className="flex-1 py-0 px-5 overflow-auto" id="cdl" />
          <div
            className="px-5 pt-4 pb-5 shadow-[0_-1px_0_var(--line)] [&_small]:text-[12px]/[16px] [&_small]:block [&_small]:text-center [&_small]:mt-2 [&_small]:font-normal [&&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal]"
          >
            <div
              className="flex justify-between items-baseline mb-3 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&&_b]:text-[24px]/[28px] [&&_b]:font-light [&_b]:tracking-[-.025em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b]:[font-feature-settings:normal]"
            >
              Total<b id="cdt" />
            </div>
            <button
              data-part="check-out"
              className="inline-flex items-center justify-center gap-(--space-2) h-11 w-auto py-0 px-8 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-do="busy:To payment"
            >
              Check out
            </button>
            <small>Shipping $4.95, free from $400. Return within 30 days.</small>
          </div>
        </aside>
      </div>
    </div>
  );
}
