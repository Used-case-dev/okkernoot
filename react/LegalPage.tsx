// @ts-nocheck
"use client";
/* LegalPage from Okkernoot, https://okkernoot.dev/lib/#/c/LegalPage. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LegalPage.css";

export function LegalPage() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#x-lg"), list = w.querySelector("ol"), parts = [].slice.call(w.querySelectorAll("section")), calm = matchMedia("(prefers-reduced-motion: reduce)"), picked = -1, links;
    parts.forEach(function (s, i) { var li = document.createElement("li"), a = document.createElement("a"); a.href = "#" + s.id; a.dataset.part = "chapter"; a.textContent = s.querySelector("h2").textContent; a.onclick = function () { picked = i; where(); }; li.append(a); list.append(li); });
    links = list.querySelectorAll("a");
    /* The chapter you read is the last one that reached the top. The last ones are too short to get there, so the one you pick stays lit until you scroll yourself. */
    function where() { var n = 0; parts.forEach(function (s, i) { if (s.getBoundingClientRect().top <= 57) n = i; }); if (picked >= 0) n = picked; else if (scrollY && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) n = parts.length - 1; links.forEach(function (a, i) { if (i !== n) return a.removeAttribute("aria-current"); if (!a.hasAttribute("aria-current")) { a.setAttribute("aria-current", "true"); if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 20, behavior: calm.matches ? "auto" : "smooth" }); } }); }
    onPage(window, "scroll", where, { passive: true }); onPage(window, "resize", where); ["wheel", "touchmove", "keydown"].forEach(function (k) { onPage(window, k, function (e) { if (k !== "keydown" || /^(Arrow|Page|Home|End| )/.test(e.key)) picked = -1; }, { passive: true }); }); where();
    w.querySelector("[data-part=what-changed]").onclick = function () { var on = query("#x-lg-w").classList.toggle("is-open"); this.setAttribute("aria-expanded", on); };
    w.querySelector("[data-part=print]").onclick = function () { print(); };
  }), []);
  return (
    <div className="okk" data-okk="LegalPage" ref={root}>
      <article
        className="x-lg grid grid-cols-[220px_minmax(0,640px)] justify-center gap-y-0 gap-x-20 w-full max-w-265 my-0 mx-auto px-8 pt-20 pb-30 text-[16px]/[28px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[860px]:px-5 max-[860px]:block max-[860px]:pt-10 max-[860px]:pb-20 [@media_print]:p-0 [@media_print]:[--ink-strong:#0d0d0d] [@media_print]:[--ink:#1c1c20] [@media_print]:[--ink-muted:#55555e] [@media_print]:block [@media_print]:text-(--ink) [&_section]:pb-12 [&_section]:[scroll-margin-top:56px] [&_h2]:mx-0 [&_h2]:text-[16px]/[24px] [&_h2]:mt-0 [&_h2]:mb-1.5 [&_h2]:font-medium [&_h2]:text-(--ink-muted) [@media_print]:[&_section]:[break-inside:avoid] [&_nav_ol]:p-0 [&_nav_ol]:m-0 [&_nav_ol]:list-none [&_nav_a]:py-1 [&_nav_a]:px-0 [&_nav_a]:text-[16px]/[24px] [&_nav_a]:block [&_nav_a]:font-normal [&_nav_a]:tracking-[-.01em] [&_nav_a]:text-(--ink-muted) [&_nav_a]:no-underline [&_nav_a]:[transition:color_.2s,transform_.5s_var(--spring)] [&_section_a]:text-(--ink-strong) [&_section_a]:[text-underline-offset:3px] max-[860px]:[&&_nav_ol]:px-5 max-[860px]:[&&_nav_ol]:-mx-5 max-[860px]:[&_nav_ol]:gap-1.5 max-[860px]:[&_nav_ol]:flex max-[860px]:[&_nav_ol]:overflow-x-auto max-[860px]:[&_nav_ol]:[scrollbar-width:none] max-[860px]:[&&_nav_a]:py-2 max-[860px]:[&&_nav_a]:px-3 max-[860px]:[&_nav_a]:rounded-[24px] max-[860px]:[&_nav_a]:bg-(--surface-chip) max-[860px]:[&_nav_a]:whitespace-nowrap max-[860px]:[&_nav_a]:transform-none [@media_print]:[[data-theme=dark]_&]:p-0 [@media_print]:[[data-theme=dark]_&]:[--ink-strong:#0d0d0d] [@media_print]:[[data-theme=dark]_&]:[--ink:#1c1c20] [@media_print]:[[data-theme=dark]_&]:[--ink-muted:#55555e] [@media_print]:[[data-theme=dark]_&]:block [@media_print]:[[data-theme=dark]_&]:text-(--ink) [&_a:focus-visible]:rounded-[4px] [&_a:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_a:focus-visible]:[outline-offset:3px] [&_nav_a:hover]:text-(--ink-strong) [&_nav_a[aria-current]]:text-(--ink-strong) [&_nav_a[aria-current]]:transform-[translateX(10px)] max-[860px]:[&_nav_a[aria-current]]:py-2 max-[860px]:[&_nav_a[aria-current]]:px-3 max-[860px]:[&_nav_a[aria-current]]:rounded-[24px] max-[860px]:[&_nav_a[aria-current]]:whitespace-nowrap max-[860px]:[&&_nav_a[aria-current]]:transform-none max-[860px]:[&_nav_a[aria-current]]:bg-(--action) max-[860px]:[&&_nav_a[aria-current]]:text-(--on-action) motion-reduce:[&_*]:transition-none!"
        id="x-lg"
      >
        <header className="col-2 mb-10">
          <h1
            className="mx-0 mt-0 mb-3 font-normal tracking-[-.045em] text-(--ink-strong) text-[length:clamp(40px,6vw,64px)]/[1.04]"
          >
            Terms
          </h1>
          <div className="flex flex-wrap items-center gap-y-1 gap-x-4">
            <span>In effect since 1 December 2026</span>
            <button
              className="py-0.5 px-0 border-0 bg-transparent bg-none text-[16px]/[24px] font-medium text-(--ink-strong) cursor-pointer [text-decoration:underline] [text-underline-offset:4px] [&&]:[text-decoration-color:var(--line-strong,#c9c9cf)] [@media_print]:hidden active:scale-97 [&&]:hover:[text-decoration-color:currentColor] focus-visible:rounded-[4px] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
              data-part="what-changed"
              type="button"
              aria-expanded="false"
              aria-controls="x-lg-w"
            >
              What changed
            </button>
            <button
              className="py-0.5 px-0 border-0 bg-transparent bg-none text-[16px]/[24px] font-medium text-(--ink-strong) cursor-pointer [text-decoration:underline] [text-underline-offset:4px] [&&]:[text-decoration-color:var(--line-strong,#c9c9cf)] [@media_print]:hidden active:scale-97 [&&]:hover:[text-decoration-color:currentColor] focus-visible:rounded-[4px] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
              data-part="print"
              type="button"
            >
              Print
            </button>
          </div>
          <div
            className="x-lg-w grid grid-rows-[0fr] transition-[grid-template-rows] duration-450 ease-(--ease-out) [&.is-open]:grid-rows-[1fr]"
            id="x-lg-w"
          >
            <div
              className="overflow-hidden invisible transition-[visibility] duration-450 ease-[ease] [.x-lg-w.is-open>&]:visible"
            >
              <p className="m-0 pt-3 text-pretty">
                You can stop{" "}<del className="text-(--ink-faint)">before the end of the month</del>{" "}
                <ins
                  className="bg-[#e6eeff] no-underline text-[#1f479c] [[data-theme=dark]_&]:bg-[#17264a] [[data-theme=dark]_&]:text-[#b5cbff]"
                >
                  on any day
                </ins>, and you get back what you did not use. The rest is the same as in March.
              </p>
            </div>
          </div>
        </header>
        <nav
          className="sticky top-18 row-2 [align-self:start] max-[860px]:static max-[860px]:mb-10 [@media_print]:hidden"
          aria-label="On this page"
        >
          <ol />
        </nav>
        <div className="x-lg-t">
          <section id="account">
            <h2>Your account</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              One person, one account. You keep the password to yourself.
            </b>
            <p className="m-0 text-pretty">
              You are 16 or older, or a parent said yes. You are responsible for what happens in your account, unless you told us someone else got in. Tell us the same day and we lock it.
            </p>
          </section>
          <section id="paying">
            <h2>Paying</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              €12 a month, VAT included. You see every change 30 days before it starts.
            </b>
            <p className="m-0 text-pretty">
              We charge you each month on the day you started. If a payment fails, we try twice more within ten days and write to you each time. After that your studio becomes read-only. Nothing is deleted.
            </p>
          </section>
          <section id="stopping">
            <h2>Stopping</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              You can stop on any day, and you get back what you did not use.
            </b>
            <p className="m-0 text-pretty">
              Stopping takes two clicks, in Settings. Your work stays for 90 days, so you can still take it with you. Then it is gone for good.
            </p>
            <p className="mx-0 mb-0 mt-3 text-pretty">
              Did you sign up less than 14 days ago? Then you get the whole amount back. You don't have to say why.
            </p>
          </section>
          <section id="work">
            <h2>Your work</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              What you make is yours. We only keep it and show it to the people you choose.
            </b>
            <p className="m-0 text-pretty">
              You give us permission to store your files and to make copies for safety. We don't look inside, unless you ask for help or a judge tells us to. We don't train AI on it.
            </p>
          </section>
          <section id="wrong">
            <h2>When it goes wrong</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              Down for more than four hours in a month? That month is free.
            </b>
            <p className="m-0 text-pretty">
              We are responsible for damage that is our own fault, up to what you paid in the last twelve months. That limit does not apply if we did it on purpose or were grossly careless.
            </p>
          </section>
          <section id="disagree">
            <h2>If we disagree</h2>
            <b
              className="block mb-3 font-normal tracking-[-.025em] text-balance text-(--ink-strong) text-[length:clamp(24px,3vw,24px)]/[1.26]"
            >
              First we talk. After that a court in Amsterdam decides, under Dutch law.
            </b>
            <p className="m-0 text-pretty">
              Write to{" "}<a data-part="mail" href="mailto:hello@studionorth.com">hello@studionorth.com</a>. You get an answer from a person within three working days. As a consumer you can also go to a court in your own country.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
