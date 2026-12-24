// @ts-nocheck
"use client";
/* SlideToConfirm from Okkernoot, https://okkernoot.dev/lib/#/c/SlideToConfirm. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function SlideToConfirm() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("[data-s2c]").forEach(function (w) {
      var k = w.querySelector(".cf-s2c-k"),
        cv = w.querySelector("canvas"),
        d = null,
        x = 0,
        busy = 0,
        sh =
          cv &&
          ContentFirst.shader(
            cv,
            "uniform float pill;\nfloat H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nfloat N(vec2 p){vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);return mix(mix(H(i),H(i+vec2(1,0)),w.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),w.x),w.y);}\nfloat B(float x){x=fract(x);return smoothstep(0.,.1,x)*(1.-smoothstep(.34,.46,x))+.55*smoothstep(.62,.7,x)*(1.-smoothstep(.72,.95,x));}\nvoid main(){vec2 u=(gl_FragCoord.xy*2.-r)/r.y;float L=r.x/r.y-1.;vec2 c=vec2(clamp(u.x,-L,L),0.);float d=1.-length(u-c);if(d<0.){gl_FragColor=vec4(0.);return;}\nfloat e=pow(1.-clamp(d,0.,1.),2.2);vec2 n=normalize(u-c+1e-4)*e;float w=N(u*.8+vec2(t*.25,-t*.17));\nfloat s=u.x*.2+u.y*.36-n.x*.55-n.y*.8+w*.55+t*.1+m.x*.5;vec3 o=vec3(B(s-.012-e*.03),B(s),B(s+.012+e*.03));o=mix(vec3(.36,.37,.41),vec3(1.,1.,1.02),o);o*=.8+.36*smoothstep(-1.,1.,u.y);\nfloat A=smoothstep(0.,3./r.y,d);gl_FragColor=vec4(clamp(o,0.,1.)*A,A);}",
            { dpr: 3 },
          );
      function max() {
        return w.clientWidth - k.offsetWidth - 8;
      }
      function put(v) {
        x = Math.max(0, Math.min(max(), v));
        w.style.setProperty("--x", x + "px");
        w.style.setProperty("--p", x / max());
        if (sh) sh.pointer((x / max()) * 2, 0);
      }
      function done() {
        busy = 1;
        w.classList.remove("is-back");
        w.classList.add("is-done");
        put(max());
        setTimeout(function () {
          w.classList.remove("is-done");
          w.classList.add("is-back");
          put(0);
          busy = 0;
        }, 2600);
      }
      function back() {
        w.classList.add("is-back");
        put(0);
      }
      k.addEventListener("pointerdown", function (e) {
        if (busy) return;
        w.classList.remove("is-back");
        k.setPointerCapture(e.pointerId);
        d = e.clientX - x;
      });
      k.addEventListener("pointermove", function (e) {
        if (d === null || busy) return;
        put(e.clientX - d);
        if (x > max() * 0.985) {
          d = null;
          done();
        }
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        k.addEventListener(t, function () {
          if (d === null) return;
          d = null;
          if (busy) return;
          x > max() * 0.9 ? done() : back();
        });
      });
      k.addEventListener("keydown", function (e) {
        if (busy) return;
        if (e.key === "ArrowRight" || e.key === "Enter") {
          e.preventDefault();
          w.classList.add("is-back");
          put(x + max() / 4);
          if (x > max() * 0.9) done();
        }
        if (e.key === "Escape") back();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="SlideToConfirm" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "360px" }}
      >
        <div style={{ display: "grid", gap: "20px", justifyItems: "center", width: "100%" }}>
          <div
            className="cf-s2c relative w-[min(320px,100%)] h-16 p-1 overflow-hidden rounded-full bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-muted) [--k:56px] touch-pan-y select-none transition-[background-color] duration-500 ease-[ease] [font-feature-settings:normal]"
            data-s2c=""
          >
            <div
              className="absolute inset-y-1 right-auto left-1 w-[calc(var(--k)_+_var(--x,0px))] rounded-full bg-(--action) [.cf-s2c.is-back_&]:transition-[width] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring) [.cf-s2c.is-done_&]:transition-[width] [.cf-s2c.is-done_&]:duration-700 [.cf-s2c.is-done_&]:ease-(--spring)"
            />
            <div
              className="absolute inset-y-0 right-5 left-16 grid items-center justify-items-center [.cf-s2c.is-done_&]:inset-y-0 [.cf-s2c.is-done_&]:right-16 [.cf-s2c.is-done_&]:left-5"
            >
              <span
                className="[grid-area:1_/_1] [transition:opacity_.3s,filter_.3s,translate_.5s_var(--spring)] first:opacity-[calc(1_-_var(--p,0)_*_1.6)] first:[background:linear-gradient(100deg,var(--ink-muted)_40%,var(--surface-raised)_50%,var(--ink-muted)_60%)_0_0_/_250%_100%] [&&]:first:bg-clip-text first:text-transparent first:animate-[cfS2c_2.6s_linear_infinite] last:opacity-0 last:blur-[6px] last:[translate:0_8px] last:text-(--on-action) [.cf-s2c.is-done_&:first-child]:opacity-0 [.cf-s2c.is-done_&:last-child]:opacity-100 [.cf-s2c.is-done_&:last-child]:[filter:none] [.cf-s2c.is-done_&:last-child]:[translate:0_0]"
              >
                Slide to send $120
              </span>
              <span
                className="[grid-area:1_/_1] [transition:opacity_.3s,filter_.3s,translate_.5s_var(--spring)] first:opacity-[calc(1_-_var(--p,0)_*_1.6)] first:[background:linear-gradient(100deg,var(--ink-muted)_40%,var(--surface-raised)_50%,var(--ink-muted)_60%)_0_0_/_250%_100%] [&&]:first:bg-clip-text first:text-transparent first:animate-[cfS2c_2.6s_linear_infinite] last:opacity-0 last:blur-[6px] last:[translate:0_8px] last:text-(--on-action) [.cf-s2c.is-done_&:first-child]:opacity-0 [.cf-s2c.is-done_&:last-child]:opacity-100 [.cf-s2c.is-done_&:last-child]:[filter:none] [.cf-s2c.is-done_&:last-child]:[translate:0_0]"
              >
                Sent to Maya
              </span>
            </div>
            <button
              data-part="slide-to-send"
              className="cf-s2c-k absolute left-1 top-1 grid items-center justify-items-center size-(--k) p-0 rounded-full border-0 bg-white text-[#0a0a0b] transform-[translateX(var(--x,0px))] cursor-grab shadow-[0_1px_3px_rgba(10,10,11,.25),0_6px_14px_rgba(10,10,11,.16)] touch-none [&_canvas]:inset-0 [&_canvas]:size-full [&_canvas]:rounded-full [&_canvas]:absolute [.cf-s2c.is-back_&]:transition-[transform] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring) [.cf-s2c.is-done_&]:transition-[transform] [.cf-s2c.is-done_&]:duration-700 [.cf-s2c.is-done_&]:ease-(--spring)"
              type="button"
              aria-label="Slide to send $120"
            >
              <svg
                className="relative [grid-area:1_/_1] [transition:opacity_.25s,scale_.4s_var(--spring)] last:opacity-0 last:scale-40 [.cf-s2c.is-done_&:nth-of-type(1)]:opacity-0 [.cf-s2c.is-done_&:nth-of-type(1)]:scale-40 [.cf-s2c.is-done_&:nth-of-type(2)]:opacity-100 [.cf-s2c.is-done_&:nth-of-type(2)]:scale-100"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <svg
                className="relative [grid-area:1_/_1] [transition:opacity_.25s,scale_.4s_var(--spring)] last:opacity-0 last:scale-40 [.cf-s2c.is-done_&:nth-of-type(1)]:opacity-0 [.cf-s2c.is-done_&:nth-of-type(1)]:scale-40 [.cf-s2c.is-done_&:nth-of-type(2)]:opacity-100 [.cf-s2c.is-done_&:nth-of-type(2)]:scale-100"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.500L19 7.5" />
              </svg>
            </button>
          </div>
          <div
            className="cf-s2c relative w-[min(320px,100%)] h-16 p-1 overflow-hidden rounded-full bg-[#0c0c0e] text-[15px]/[20px] font-medium text-[rgba(255,255,255,.75)] [--k:56px] touch-pan-y select-none transition-[background-color] duration-500 ease-[ease] [font-feature-settings:normal] shadow-[inset_0_0_0_1px_rgba(255,255,255,.08),0_20px_40px_-18px_rgba(10,10,11,.6)]"
            data-s2c=""
          >
            <div
              className="absolute inset-y-1 right-auto left-1 w-[calc(var(--k)_+_var(--x,0px))] rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,.04),rgba(255,255,255,.2))] bg-transparent [.cf-s2c.is-back_&]:transition-[width] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring) [.cf-s2c.is-done_&]:transition-[width] [.cf-s2c.is-done_&]:duration-700 [.cf-s2c.is-done_&]:ease-(--spring)"
            />
            <div
              className="absolute inset-y-0 right-5 left-16 grid items-center justify-items-center [.cf-s2c.is-done_&]:inset-y-0 [.cf-s2c.is-done_&]:right-16 [.cf-s2c.is-done_&]:left-5"
            >
              <span
                className="[grid-area:1_/_1] [transition:opacity_.3s,filter_.3s,translate_.5s_var(--spring)] first:opacity-[calc(1_-_var(--p,0)_*_1.6)] first:[background:linear-gradient(100deg,var(--ink-muted)_40%,var(--surface-raised)_50%,var(--ink-muted)_60%)_0_0_/_250%_100%] [&&]:first:bg-clip-text first:text-transparent first:animate-[cfS2c_2.6s_linear_infinite] last:opacity-0 last:blur-[6px] last:[translate:0_8px] [&&]:first:bg-[linear-gradient(100deg,rgba(255,255,255,.45)_40%,#fff_50%,rgba(255,255,255,.45)_60%)] last:text-white [.cf-s2c.is-done_&:first-child]:opacity-0 [.cf-s2c.is-done_&:last-child]:opacity-100 [.cf-s2c.is-done_&:last-child]:[filter:none] [.cf-s2c.is-done_&:last-child]:[translate:0_0]"
              >
                Slide to unlock
              </span>
              <span
                className="[grid-area:1_/_1] [transition:opacity_.3s,filter_.3s,translate_.5s_var(--spring)] first:opacity-[calc(1_-_var(--p,0)_*_1.6)] first:[background:linear-gradient(100deg,var(--ink-muted)_40%,var(--surface-raised)_50%,var(--ink-muted)_60%)_0_0_/_250%_100%] [&&]:first:bg-clip-text first:text-transparent first:animate-[cfS2c_2.6s_linear_infinite] last:opacity-0 last:blur-[6px] last:[translate:0_8px] [&&]:first:bg-[linear-gradient(100deg,rgba(255,255,255,.45)_40%,#fff_50%,rgba(255,255,255,.45)_60%)] last:text-white [.cf-s2c.is-done_&:first-child]:opacity-0 [.cf-s2c.is-done_&:last-child]:opacity-100 [.cf-s2c.is-done_&:last-child]:[filter:none] [.cf-s2c.is-done_&:last-child]:[translate:0_0]"
              >
                Welcome back
              </span>
            </div>
            <button
              data-part="slide-to-unlock"
              className="cf-s2c-k absolute left-1 top-1 grid items-center justify-items-center size-(--k) p-0 rounded-full border-0 bg-white text-[#0a0a0b] transform-[translateX(var(--x,0px))] cursor-grab shadow-[0_1px_3px_rgba(10,10,11,.25),0_6px_14px_rgba(10,10,11,.16)] touch-none [&_canvas]:inset-0 [&_canvas]:size-full [&_canvas]:rounded-full [&_canvas]:absolute [.cf-s2c.is-back_&]:transition-[transform] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring) [.cf-s2c.is-done_&]:transition-[transform] [.cf-s2c.is-done_&]:duration-700 [.cf-s2c.is-done_&]:ease-(--spring)"
              type="button"
              aria-label="Slide to unlock"
            >
              <canvas />
              <svg
                className="relative [grid-area:1_/_1] [transition:opacity_.25s,scale_.4s_var(--spring)] last:opacity-0 last:scale-40 [.cf-s2c.is-done_&:nth-of-type(1)]:opacity-0 [.cf-s2c.is-done_&:nth-of-type(1)]:scale-40 [.cf-s2c.is-done_&:nth-of-type(2)]:opacity-100 [.cf-s2c.is-done_&:nth-of-type(2)]:scale-100"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
              <svg
                className="relative [grid-area:1_/_1] [transition:opacity_.25s,scale_.4s_var(--spring)] last:opacity-0 last:scale-40 [.cf-s2c.is-done_&:nth-of-type(1)]:opacity-0 [.cf-s2c.is-done_&:nth-of-type(1)]:scale-40 [.cf-s2c.is-done_&:nth-of-type(2)]:opacity-100 [.cf-s2c.is-done_&:nth-of-type(2)]:scale-100"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.500L19 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
