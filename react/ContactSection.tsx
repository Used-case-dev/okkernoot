// @ts-nocheck
"use client";
/* ContactSection from Okkernoot, https://okkernoot.dev/lib/#/c/ContactSection. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ContactSection() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-cs"), f = w.querySelector("form"), g = w.querySelector(".x-cs-w"), what = "see it";
    [].forEach.call(w.querySelectorAll("input"), function (i) { var s = i.previousElementSibling; function fit() { s.textContent = i.value || i.placeholder; } i.addEventListener("input", fit); i.addEventListener("change", fit); fit(); });
    g.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; what = b.textContent; [].forEach.call(g.children, function (x) { x.setAttribute("aria-pressed", x === b); }); };
    f.onsubmit = function (e) { e.preventDefault(); var p = document.createElement("p"); p.className = "x-cs-d m-0 font-normal tracking-[-.048em] text-(--ink-strong) animate-[x-cs-in_.6s_var(--ease-out)] text-[length:clamp(26px,4.3vw,44px)]/[1.3]"; p.setAttribute("role", "status"); p.textContent = "Thank you " + f.elements.name.value.trim().split(" ")[0] + ". " + (what === "see it" ? "You get three times to choose from today." : what === "ask something" ? "Emma writes back before the end of the day." : "Emma calls you tomorrow morning."); f.replaceWith(p); };
  }), []);
  return (
    <div className="okk" data-okk="ContactSection" ref={root}>
      <section
        className="x-cs w-full max-w-225 my-0 mx-auto py-16 px-8 text-[16px]/[25px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[600px]:py-10 max-[600px]:px-5 [&_form]:text-[length:clamp(26px,4.3vw,44px)]/[1.52] [&_form]:font-normal [&_form]:tracking-[-.048em] [&_form]:text-(--ink-strong) [&_label>*]:[grid-area:1_/_1] [&_input]:py-0 [&_input]:px-[.32em] [&_input]:rounded-[.34em] [&_input]:border-0 [&_input]:w-full [&_input]:min-w-0 [&_input]:outline-none [&_input]:bg-(--surface-chip) [&_input]:[font-size:inherit] [&_input]:[font-weight:inherit] [&_input]:[font-family:inherit] [&_input]:leading-[1.26] [&_input]:[letter-spacing:inherit] [&_input]:text-(--ink-strong) [&_input]:transition-[background-color] [&_input]:duration-200 [&_input]:ease-[ease] [&_input]:placeholder:text-(--ink-faint) [&_input]:placeholder:opacity-100 [&_form_p]:m-0 [&_input:hover]:bg-(--surface-hover) [&_input:focus]:bg-(--surface-hover) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px]"
        id="x-cs"
      >
        <form data-part="form">
          <p>
            Hi, I am{" "}<label className="relative inline-grid my-0 mx-[.05em] align-baseline">
              <span className="min-w-[1.4em] py-0 px-[.32em] whitespace-pre leading-[1.26] invisible" />
              <input
                data-part="name"
                size={1}
                name="name"
                autoComplete="name"
                placeholder="your name"
                aria-label="Your name"
                required
              />
            </label>
          </p>
          <p>
            I want to{" "}<span
              className="x-cs-w [&_button]:mr-[.1em] [&_button]:py-0 [&_button]:px-[.32em] [&_button]:rounded-[.34em] [&_button]:border-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:[font-size:inherit] [&_button]:[font-weight:inherit] [&_button]:[font-family:inherit] [&_button]:leading-[1.26] [&_button]:[letter-spacing:inherit] [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:color_.25s,background-color_.3s,scale_.4s_var(--spring)] [&_button:hover]:text-(--ink-strong) [&_button:active]:scale-96 [&_button[aria-pressed=true]]:bg-(--action) [&_button[aria-pressed=true]]:text-(--on-action)"
              role="group"
              aria-label="What it is about"
            >
              <button data-part="what-about" type="button" aria-pressed="true">see it</button>
              <button data-part="what-about" type="button" aria-pressed="false">ask something</button>
              <button data-part="what-about" type="button" aria-pressed="false">work with you</button>
            </span>
          </p>
          <p>
            Write back to{" "}<label className="relative inline-grid my-0 mx-[.05em] align-baseline">
              <span className="min-w-[1.4em] py-0 px-[.32em] whitespace-pre leading-[1.26] invisible" />
              <input
                data-part="mail"
                size={1}
                name="mail"
                type="email"
                autoComplete="email"
                placeholder="your mail address"
                aria-label="Your mail address"
                required
              />
            </label>
          </p>
          <div
            className="flex items-center justify-between gap-5 mt-9.5 text-[16px]/[25px] font-normal tracking-normal text-(--ink-muted) max-[600px]:flex-col-reverse max-[600px]:items-start"
          >
            <span>
              Or call{" "}<a
                className="text-(--ink-strong) no-underline font-medium"
                data-part="link"
                href="tel:+12025550148"
              >
                202 555 0148
              </a>, until five
            </span>
            <button
              data-part="send"
              className="relative inline-flex items-center justify-center gap-[9px] h-12.5 py-0 px-5.5 rounded-[16px] border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
              type="submit"
            >
              Send it
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
