// @ts-nocheck
"use client";
/* SiteFooter from Okkernoot, https://okkernoot.dev/lib/#/c/SiteFooter. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function SiteFooter() {
  return (
    <div className="okk">
      <footer
        className="max-w-280 my-0 mx-auto px-8 pt-12 pb-8 text-[14px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <div
          className="grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] gap-8 max-[760px]:grid-cols-2"
        >
          <div className="max-[760px]:first:col-span-full">
            <span
              className="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap"
              style={{ margin: "0" }}
            >
              <b
                className="block min-w-0 mb-2.5 overflow-hidden text-ellipsis text-[13px]/[18px] font-medium text-(--ink-strong)"
              >
                Light Room
              </b>
              <i
                className="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
            </span>
            <p className="max-w-65 mx-0 mt-2.5 mb-0">Yoga on the Oudegracht in Utrecht. Classes every day, from 07:00 to 21:00.</p>
          </div>
          <div className="max-[760px]:first:col-span-full">
            <b className="block mb-2.5 text-[13px]/[18px] font-medium text-(--ink-strong)">Classes</b>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Schedule
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Class card
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Workshops
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Teachers
            </a>
          </div>
          <div className="max-[760px]:first:col-span-full">
            <b className="block mb-2.5 text-[13px]/[18px] font-medium text-(--ink-strong)">Studio</b>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              About us
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Contact
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Jobs
            </a>
          </div>
          <div className="max-[760px]:first:col-span-full">
            <b className="block mb-2.5 text-[13px]/[18px] font-medium text-(--ink-strong)">Help</b>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Questions
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Cancel
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Accessibility
            </a>
          </div>
          <div className="max-[760px]:first:col-span-full">
            <b className="block mb-2.5 text-[13px]/[18px] font-medium text-(--ink-strong)">Legal</b>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Privacy
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Terms
            </a>
            <a
              className="block w-fit py-[3px] px-0 text-(--ink-muted) no-underline [transition:color_var(--dur-fast)] cursor-pointer hover:text-(--ink-strong)"
            >
              Cookies
            </a>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center gap-y-3 gap-x-6 mt-10 pt-5 text-[13px] shadow-[inset_0_1px_0_var(--line)]"
        >
          <span>Light Room, 2026</span>
          <span>Reg. 12345678</span>
          <div className="flex gap-1 ml-auto">
            <a
              className="relative grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)] hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:bg-(--surface-hover) hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
              data-tip="Instagram"
              aria-label="Instagram"
            >
              <img
                className="size-4 opacity-70"
                src="https://okkernoot.dev/lib/media/brands/instagram.svg"
                alt=""
              />
            </a>
            <a
              className="relative grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)] hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:bg-(--surface-hover) hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
              data-tip="LinkedIn"
              aria-label="LinkedIn"
            >
              <img
                className="size-4 opacity-70"
                src="https://okkernoot.dev/lib/media/brands/linkedin.svg"
                alt=""
              />
            </a>
            <a
              className="relative grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)] hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:bg-(--surface-hover) hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
              data-tip="TikTok"
              data-tip-align="end"
              aria-label="TikTok"
            >
              <img
                className="size-4 opacity-70"
                src="https://okkernoot.dev/lib/media/brands/tiktok.svg"
                alt=""
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
