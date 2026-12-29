// @ts-nocheck
/* LogoLetters from Okkernoot, https://okkernoot.dev/lib/#/c/LogoLetters. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-logo-letters",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "LogoLetters" },
  styleUrls: ["./okkernoot.css", "./LogoLetters.css"],
  template: `
    <section
      class="x-ll grid justify-items-center gap-10 px-[clamp(0px,3vw,24px)] pt-[clamp(40px,9vw,84px)] pb-[clamp(36px,8vw,72px)] [--ease:cubic-bezier(0.22,1,0.36,1)] [--pop:cubic-bezier(0.3,1.45,0.5,1)] [&_h2]:m-0 [&_h2]:text-[length:clamp(32px,8.4vw,84px)]/[1.1] [&_h2]:font-medium [&_h2]:tracking-[-.04em] [&_h2]:text-center [&_h2]:text-(--ink-strong) [&_h2]:cursor-default [&_h2]:select-none [&_h2]:[font-feature-settings:normal] [&_i]:not-italic [&_h2_span]:block [&_h2_span]:whitespace-nowrap [&_.ch]:inline-block [&_.ch]:relative [&_.ch]:w-[var(--w,auto)] [&_.ch]:text-center [&_.ch]:[perspective:520px] [&_.ch]:transition-[width] [&_.ch]:duration-380 [&_.ch]:ease-(--ease) [&_.ch.on]:w-(--on) motion-reduce:[&_*]:transition-none!"
    >
      <h2 aria-label="Works with everything you use">
        <span aria-hidden="true">Works with</span>
        <span aria-hidden="true">everything you use</span>
      </h2>
      <div
        class="cf-seg relative inline-flex justify-self-center w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
        role="group"
        aria-label="What the letters turn into"
      >
        <button data-part="word" type="button" aria-pressed="true" data-s="logos">Logos</button>
        <button data-part="word" type="button" aria-pressed="false" data-s="emoji">Emoji</button>
        <button data-part="word" type="button" aria-pressed="false" data-s="heads">Heads</button>
      </div>
    </section>
  `,
})
export class LogoLetters {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat, showAs }) => {
      const SETS = {
        logos: [
          "slack",
          "figma",
          "notion",
          "googledrive",
          "linear",
          "googlecalendar",
          "gmail",
          "github",
          "hubspot",
          "asana",
          "trello",
          "discord",
          "airtable",
          "spotify",
          "whatsapp",
          "canva",
        ].map((n) => `https://okkernoot.dev/lib/media/brands-color/${n}.svg`),
        emoji: [
          "rocket",
          "gift",
          "bell",
          "brain",
          "camera",
          "headphones",
          "trophy",
          "key",
          "globe",
          "heart",
          "light-bulb",
          "umbrella",
          "shopping-bag",
          "paint-palette",
        ].map((n) => `https://okkernoot.dev/lib/media/emoji3d/thumbs/frosted/${n}.webp`),
        heads: [
          "man-20s",
          "woman-30s",
          "man-curls",
          "woman-60s",
          "man-headset",
          "woman-hijab",
          "man-60s",
          "woman-glasses",
          "woman-20s",
          "man-40s",
        ].map((n) => `https://okkernoot.dev/lib/media/heads/${n}.webp`),
      };
      const MONO = /notion|github/,
        MAX = 3,
        REACH = 0.75,
        LINGER = 280;
      /* The white pill slides to the chosen button. */
      const pill = (s) => {
        let p = s.querySelector(".cf-seg-pill");
        if (!p) {
          p = document.createElement("span");
          p.className = "cf-seg-pill absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
          s.prepend(p);
          new ResizeObserver(() => pill(s)).observe(s);
        }
        const b = s.querySelector('[aria-pressed="true"]');
        p.style.setProperty("--pil-l", b.offsetLeft + "px");
        p.style.setProperty("--pil-r", s.clientWidth - b.offsetLeft - b.offsetWidth + "px");
      };
      const root = query(".x-ll"),
        h = root.querySelector("h2"),
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rand = (a, b) => a + Math.random() * (b - a);
      let set = "logos",
        recent = [],
        point = null,
        raf = 0;
      Object.values(SETS)
        .flat()
        .forEach((src) => {
          new Image().src = src;
        });
      h.querySelectorAll("span").forEach((line) => {
        const text = line.textContent;
        line.textContent = "";
        for (const c of text) {
          if (c === " ") {
            line.append(" ");
            continue;
          }
          const el = document.createElement("i");
          showAs(el, "ch", "ch");
          el.innerHTML = '<i class="g [.x-ll_&]:inline-block [.x-ll_&]:[transition:opacity_0.14s_linear,transform_0.3s_var(--ease)] [.x-ll_.on_&]:opacity-0 [.x-ll_.on_&]:transform-[scale(0.34)]"></i><i class="o [.x-ll_&]:size-[0.8em] [.x-ll_&]:absolute [.x-ll_&]:left-1/2 [.x-ll_&]:top-1/2 [.x-ll_&]:mt-[-0.42em] [.x-ll_&]:mr-0 [.x-ll_&]:mb-0 [.x-ll_&]:ml-[-0.4em] [.x-ll_&]:[background:center/contain_no-repeat] [.x-ll_&]:opacity-0 [.x-ll_&]:pointer-events-none [.x-ll_&]:transform-[translateY(0.38em)_rotateX(60deg)_rotate(var(--r0,20deg))_scale(0.14)] [.x-ll_&]:[transition:transform_0.5s_var(--pop),opacity_0.13s_linear] [.x-ll_&]:[filter:drop-shadow(0_0.12em_0.14em_rgba(13,13,13,0.14))] [.x-ll_.on_&]:opacity-100 [.x-ll_.on_&]:transform-[rotate(var(--r,-6deg))_scale(var(--k,1))] [.x-ll_.ch:not(.on)_&]:[transition-timing-function:cubic-bezier(0.45,0,0.75,0.35),linear] [[data-theme=dark]_.x-ll_&.mono]:[filter:invert(1)]"></i>';
          el.firstChild.textContent = c;
          line.append(el);
        }
      });
      const chars = [...h.querySelectorAll(".ch")].map((el) => ({ el, o: el.lastChild, on: false, last: 0 }));
      /* A letter keeps its own width. Only while a picture sits on it, the width is fixed, measured at that moment. */
      function show(c) {
        const size = parseFloat(getComputedStyle(h).fontSize),
          wide = c.el.firstChild.offsetWidth;
        let src;
        do src = SETS[set][Math.floor(Math.random() * SETS[set].length)];
        while (recent.includes(src));
        recent = [src, ...recent].slice(0, 6);
        clearTimeout(c.t);
        c.el.style.setProperty("--w", wide + "px");
        c.el.style.setProperty("--on", Math.max(wide, size * 0.82) + "px");
        c.o.style.backgroundImage = `url("${src}")`;
        c.o.classList.toggle("mono", MONO.test(src));
        c.o.style.setProperty("--r", rand(-14, 14) + "deg");
        c.o.style.setProperty("--r0", rand(-40, 40) + "deg");
        c.o.style.setProperty("--k", rand(0.95, 1.1));
        c.o.offsetWidth;
        c.el.classList.add("on");
        c.on = true;
      }
      function hide(c) {
        c.el.classList.remove("on");
        c.on = false;
        c.t = setTimeout(() => c.el.style.removeProperty("--w"), 600);
      }
      function tick() {
        raf = 0;
        const now = performance.now(),
          size = parseFloat(getComputedStyle(h).fontSize);
        const close = !point
          ? []
          : chars
              .map((c) => {
                const b = c.el.getBoundingClientRect();
                return { c, d: Math.hypot(b.left + b.width / 2 - point.x, (b.top + b.height / 2 - point.y) * 1.6) };
              })
              .filter((x) => x.d < REACH * size)
              .sort((a, b) => a.d - b.d)
              .slice(0, MAX)
              .map((x) => x.c);
        close.forEach((c) => {
          c.last = now;
          if (!c.on) show(c);
        });
        chars.forEach((c) => {
          if (c.on && !c.demo && !close.includes(c) && now - c.last > LINGER) hide(c);
        });
        if (point || chars.some((c) => c.on && !c.demo)) raf = requestAnimationFrame(tick);
      }
      const wake = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };
      /* Before anyone points at it, and on a phone, a few letters change by themselves. */
      function hint(n, stay) {
        chars
          .filter((c) => !c.on)
          .sort(() => Math.random() - 0.5)
          .slice(0, n)
          .forEach((c, i) =>
            setTimeout(() => {
              c.demo = true;
              show(c);
              setTimeout(() => {
                c.demo = false;
                hide(c);
              }, stay);
            }, i * 90),
          );
      }
      if (!calm) {
        h.addEventListener("pointermove", (e) => {
          point = { x: e.clientX, y: e.clientY };
          wake();
        });
        h.addEventListener("pointerleave", () => {
          point = null;
          wake();
        });
        setTimeout(() => hint(4, 3600), 500);
        repeat(() => {
          if (!point && !document.hidden) hint(3, 1900);
        }, 4600);
      }
      pill(root.querySelector(".cf-seg"));
      root.querySelector(".cf-seg").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        set = b.dataset.s;
        recent = [];
        b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        pill(b.parentNode);
        if (!calm) hint(4, 1900);
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
