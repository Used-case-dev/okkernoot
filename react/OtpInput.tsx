// @ts-nocheck
"use client";
/* OtpInput from Okkernoot, https://okkernoot.dev/lib/#/c/OtpInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function OtpInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ byId, repeat }) => {
    (function(){var w=byId('otp'),inp=w.querySelector('input'),cs=w.querySelectorAll('.cf-otp-c'),m=byId('otpm'),r=byId('otpr'),left=24;
    function draw(){var v=inp.value;cs.forEach(function(c,i){c.textContent=v[i]||'';c.classList.toggle('is-on',i===Math.min(v.length,5)&&!w.classList.contains('is-ok'))})}
    inp.addEventListener('input',function(){inp.value=inp.value.replace(/\D/g,'').slice(0,6);w.classList.remove('is-bad');draw();
     if(inp.value.length===6){if(inp.value==='000000'){w.classList.add('is-bad');setTimeout(function(){inp.value='';draw()},340);m.firstChild.textContent='That code is not right. Try again. '}else{w.classList.add('is-ok');inp.blur();draw();m.innerHTML='Done. You go on to your workspace.'}}});
    var t=repeat(function(){left--;if(left<=0){clearInterval(t);r.disabled=false;r.textContent='Send again';return}r.textContent='Send again in 0:'+String(left).padStart(2,'0')},1000);
    r.addEventListener('click',function(){r.disabled=true;r.textContent='Sent';});
    draw();})();
  }), []);
  return (
    <div className="okk" data-okk="OtpInput" ref={root}>
      <div
        style={{ padding: "32px 28px", width: "100%", maxWidth: "378px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <h2
          className="m-0 text-[19px]/[26px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
        >
          Enter the code
        </h2>
        <p
          className="m-0 text-[15px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          style={{ fontSize: "14px", margin: "4px 0 20px" }}
        >
          We sent six digits to nora@studionorth.com
        </p>
        <div
          className="cf-otp relative inline-flex gap-2 max-[420px]:gap-1.5 [&_input]:inset-0 [&_input]:size-full [&_input]:border-0 [&_input]:absolute [&_input]:opacity-0 [&_input]:text-[16px] [&_input]:cursor-text"
          id="otp"
        >
          <input
            data-part="six-digit-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            aria-label="Six digit code"
            defaultValue="481"
          />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
          <span className="self-center w-2.5 h-[1.5px] bg-(--ink-faint)" />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
          <span
            className="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [.cf-otp.is-bad_&]:animate-[cf-shake_320ms_var(--ease-out)] [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"
          />
        </div>
        <p
          className="text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          id="otpm"
          style={{ margin: "16px 0 0" }}
        >
          No mail yet?{" "}<button
            data-part="send-again"
            className="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            id="otpr"
            disabled
          >
            Send again in 0:24
          </button>
        </p>
      </div>
    </div>
  );
}
