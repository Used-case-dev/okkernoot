// @ts-nocheck
"use client";
/* TableOfContents from Okkernoot, https://okkernoot.dev/lib/#/c/TableOfContents. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function TableOfContents() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, byId }) => {
    var art = query("#toca"),
      toc = query("#toc"),
      as = [].slice.call(toc.querySelectorAll("a")),
      hs = as.map(function (a) {
        return byId(a.getAttribute("href").slice(1));
      }),
      bar = toc.querySelector(".cf-toc-bar");
    toc.style.setProperty("--toc-h", as[as.length - 1].offsetTop + as[as.length - 1].offsetHeight - 56 + "px");
    function spy() {
      var y = art.scrollTop + 40,
        cur = 0;
      hs.forEach(function (h, i) {
        if (h.offsetTop - art.offsetTop <= y) cur = i;
      });
      if (art.scrollTop + art.clientHeight >= art.scrollHeight - 4) cur = hs.length - 1;
      as.forEach(function (a, i) {
        a.classList.toggle("is-on", i === cur);
        a.classList.toggle("is-done", i < cur);
      });
      var a = as[cur];
      bar.style.height = a.offsetTop + a.offsetHeight - 56 + "px";
    }
    art.addEventListener("scroll", spy);
    as.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        art.scrollTop = hs[i].offsetTop - art.offsetTop - 24;
      });
    });
    spy();
  }), []);
  return (
    <div className="okk" data-okk="TableOfContents" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)_200px] gap-10 h-full max-[720px]:grid-cols-[1fr]"
        style={{ height: "460px" }}
      >
        <article
          className="pt-7 pr-2 pb-30 pl-7 overflow-auto [-webkit-mask-image:linear-gradient(#000_calc(100%_-_90px),transparent)] [mask-image:linear-gradient(#000_calc(100%_-_90px),transparent)] [scrollbar-width:none] [scroll-behavior:smooth]"
          id="toca"
        >
          <h2
            className="mx-0 mt-7 mb-2 text-[22px]/[28px] font-normal tracking-[-.02em] text-(--ink-strong) [scroll-margin-top:24px] [font-feature-settings:normal] first:mt-0"
            id="t1"
          >
            Make an upload link
          </h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p
            className="max-w-140 mx-0 mt-0 mb-3 text-[15px]/[25px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            Pick the client and the campaign. The link works for seven days and asks for no account.
          </p>
          <h2
            className="mx-0 mt-7 mb-2 text-[22px]/[28px] font-normal tracking-[-.02em] text-(--ink-strong) [scroll-margin-top:24px] [font-feature-settings:normal] first:mt-0"
            id="t2"
          >
            What the client sees
          </h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p
            className="max-w-140 mx-0 mt-0 mb-3 text-[15px]/[25px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            A page with your logo, the questions from the brief and a place for images.
          </p>
          <h2
            className="mx-0 mt-7 mb-2 text-[22px]/[28px] font-normal tracking-[-.02em] text-(--ink-strong) [scroll-margin-top:24px] [font-feature-settings:normal] first:mt-0"
            id="t3"
          >
            Files and sizes
          </h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p
            className="max-w-140 mx-0 mt-0 mb-3 text-[15px]/[25px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            Photos, videos and PDFs up to 2 GB. The sizes 9:16, 4:5 and 1:1 come from the same image.
          </p>
          <h2
            className="mx-0 mt-7 mb-2 text-[22px]/[28px] font-normal tracking-[-.02em] text-(--ink-strong) [scroll-margin-top:24px] [font-feature-settings:normal] first:mt-0"
            id="t4"
          >
            Lining up the ads
          </h2>
          <img
            src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
            alt=""
            style={{ width: "100%", maxWidth: "560px", height: "150px", objectFit: "cover", borderRadius: "14px", display: "block", marginBottom: "12px" }}
          />
          <p
            className="max-w-140 mx-0 mt-0 mb-3 text-[15px]/[25px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            The ads wait, paused. You turn them on yourself.
          </p>
          <h2
            className="mx-0 mt-7 mb-2 text-[22px]/[28px] font-normal tracking-[-.02em] text-(--ink-strong) [scroll-margin-top:24px] [font-feature-settings:normal] first:mt-0"
            id="t5"
          >
            Cancelling
          </h2>
          <p
            className="max-w-140 mx-0 mt-0 mb-3 text-[15px]/[25px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            Cancel any month. You can download your files for 30 days after that.
          </p>
        </article>
        <nav
          className="relative pt-7 pr-5 pb-0 pl-3.5 max-[720px]:hidden before:absolute before:left-3.5 before:top-14 before:bottom-auto before:h-[var(--toc-h,0)] before:w-[1.5px] before:bg-(--surface-chip) [&_a]:py-1 [&_a]:text-[13px]/[18px] [&_a]:block [&_a]:pr-0 [&_a]:pl-3.5 [&_a]:font-normal [&_a]:text-(--ink-faint) [&_a]:no-underline [&_a]:[transition:color_var(--dur-fast)] [&_a]:[font-feature-settings:normal] [&_a:hover]:text-(--ink-strong) [&_a.is-on]:text-(--ink-strong) [&&_a.is-done]:text-(--ink-muted)"
          id="toc"
          aria-label="Contents"
        >
          <div
            className="mb-3 text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Contents
          </div>
          <span
            className="cf-toc-bar absolute left-3.5 top-14 w-[1.5px] bg-(--ink-strong) transition-[height] duration-300 ease-(--ease-out)"
          />
          <a data-part="chapter" href="#t1">Make an upload link</a>
          <a data-part="chapter" href="#t2">What the client sees</a>
          <a data-part="chapter" href="#t3">Files and sizes</a>
          <a data-part="chapter" href="#t4">Lining up the ads</a>
          <a data-part="chapter" href="#t5">Cancelling</a>
        </nav>
      </div>
    </div>
  );
}
