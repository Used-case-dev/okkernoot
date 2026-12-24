// @ts-nocheck
/* TwoFactor from Okkernoot, https://okkernoot.dev/lib/#/c/TwoFactor. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-two-factor",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TwoFactor" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 603px; margin: 0 auto; box-sizing: border-box">
      <div
        class="m-0 text-[28px]/[34px] font-normal font-(family-name:--font-sans) tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
        style="margin-bottom: 16px"
      >Sign in in two steps</div>
      <div
        class="flex gap-1.5 mb-5.5 [&>div]:gap-2 [&>div]:text-[12.5px]/[16px] [&&&>div]:flex-1 [&>div]:flex [&&&>div]:flex-col [&>div]:font-normal [&>div]:font-(family-name:--font-sans) [&>div]:text-(--ink-faint) [&>div]:[font-feature-settings:normal] [&>div]:before:rounded-[2px] [&>div]:before:h-[3px] [&>div]:before:bg-(--surface-chip) [&>div]:before:[transition:background-color_var(--dur-base)] [&>div.on]:text-(--ink-strong) [&&>div.done]:text-(--ink-muted) [&>div.on]:before:bg-(--ink-strong) [&>div.done]:before:bg-(--ink-strong)"
        id="tfs"
      >
        <div class="on">Scan</div>
        <div>Enter the code</div>
        <div>Recovery codes</div>
      </div>
      <div id="tfp"></div>
    </div>
  `,
})
export class TwoFactor {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var P = query("#tfp"),
        S = query("#tfs").children,
        step = 0,
        seed = 5;
      function r() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      function qr() {
        var n = 25,
          c = 8,
          h = "";
        function fin(x, y) {
          h +=
            '<rect x="' +
            x * c +
            '" y="' +
            y * c +
            '" width="' +
            7 * c +
            '" height="' +
            7 * c +
            '" fill="#111"/><rect x="' +
            (x + 1) * c +
            '" y="' +
            (y + 1) * c +
            '" width="' +
            5 * c +
            '" height="' +
            5 * c +
            '" fill="#fff"/><rect x="' +
            (x + 2) * c +
            '" y="' +
            (y + 2) * c +
            '" width="' +
            3 * c +
            '" height="' +
            3 * c +
            '" fill="#111"/>';
        }
        for (var y = 0; y < n; y++)
          for (var x = 0; x < n; x++) {
            var f = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
            if (!f && r() > 0.52)
              h += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '" fill="#111"/>';
          }
        fin(0, 0);
        fin(18, 0);
        fin(0, 18);
        return '<svg viewBox="0 0 200 200" role="img" aria-label="QR code">' + h + "</svg>";
      }
      function set(i) {
        step = i;
        [].forEach.call(S, function (s, k) {
          showAs(s, k < i ? "done" : k === i ? "on" : "", "done on");
        });
        if (i === 0)
          P.innerHTML =
            '<div class="cf-msf-pane grid grid-cols-[160px_minmax(0,1fr)] items-start gap-7 animate-[t-in-panel_420ms_var(--ease-out)_backwards] max-[560px]:grid-cols-[1fr]"><div class="cf-qr size-40 p-3 rounded-(--radius-lg) bg-white shadow-[0_0_0_1px_var(--line)] [&_svg]:size-full [&_svg]:block">' +
            qr() +
            '</div><div><p class="cf-sub m-0 text-[15px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]" style="font-size:14px;margin:0 0 12px">Scan the code with an app like 1Password, Authy or your password manager.</p><div class="cf-meta text-[13px]/[18px] font-normal font-(family-name:--font-sans) tracking-normal text-(--ink-muted) [font-feature-settings:normal]" style="margin-bottom:6px">Cannot scan? Type this key</div><div class="cf-mono text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]" style="font-size:13px;color:var(--ink-strong);margin-bottom:20px">JBSW Y3DP EHPK 3PXP</div><button data-part=have-scanned class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-alert_&]:py-0 [.cf-alert_&]:px-3 [.cf-alert_&]:h-7.5 [.cf-alert_&]:text-[13px] [.cf-alert_&]:-mt-1 max-[480px]:[.cf-alert_&&]:-mt-0.5 max-[480px]:[.cf-alert_&]:mr-0 max-[480px]:[.cf-alert_&]:mb-0.5 max-[480px]:[.cf-alert_&]:ml-[29px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-n>I have scanned it</button></div></div>';
        if (i === 1)
          P.innerHTML =
            '<div class="cf-msf-pane animate-[t-in-panel_420ms_var(--ease-out)_backwards]"><p class="cf-sub m-0 text-[15px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]" style="font-size:14px;margin:0 0 14px">Enter the six digits your app shows now.</p><div class="cf-otp relative inline-flex gap-2 max-[420px]:gap-1.5 [&_input]:inset-0 [&_input]:size-full [&_input]:border-0 [&_input]:absolute [&_input]:opacity-0 [&_input]:text-[16px] [&_input]:cursor-text" id="tfo"><input data-part=six-digit-code inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="Six digit code"><span class="cf-otp-c is-on grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span><span class="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span><span class="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span><span class="cf-otp-gap self-center w-2.5 h-[1.5px] bg-(--ink-faint)"></span><span class="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span><span class="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span><span class="cf-otp-c grid items-center justify-items-center w-11 h-13 rounded-(--radius-md) bg-(--surface-chip) text-[22px]/none font-normal font-(family-name:--font-mono) text-(--ink-strong) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] max-[420px]:w-10 max-[420px]:h-12 [&.is-on]:bg-(--surface-raised) [&.is-on]:shadow-[0_0_0_1px_var(--control-line)] [.cf-otp.is-ok_&]:bg-(--tag-green-bg) [.cf-otp.is-ok_&]:text-(--tag-green-ink) [&.is-on:empty]:after:w-[1.5px] [&.is-on:empty]:after:h-5.5 [&.is-on:empty]:after:bg-(--ink-strong) [&.is-on:empty]:after:animate-[cf-caret_1s_steps(1)_infinite]"></span></div><div class="cf-msf-nav flex items-center gap-2 mt-6.5"><button data-part=back class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-alert_&]:py-0 [.cf-alert_&]:px-3 [.cf-alert_&]:h-7.5 [.cf-alert_&]:text-[13px] [.cf-alert_&]:-mt-1 max-[480px]:[.cf-alert_&&]:-mt-0.5 max-[480px]:[.cf-alert_&]:mr-0 max-[480px]:[.cf-alert_&]:mb-0.5 max-[480px]:[.cf-alert_&]:ml-[29px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-b>Back</button></div></div>';
        if (i === 2)
          P.innerHTML =
            '<div class="cf-msf-pane animate-[t-in-panel_420ms_var(--ease-out)_backwards]"><p class="cf-sub m-0 text-[15px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]" style="font-size:14px;margin:0 0 12px">If you lose your phone, you get in with one of these codes. Each code works once.</p><div class="cf-codes grid grid-cols-2 gap-y-1.5 gap-x-4.5 py-3.5 px-4 rounded-(--radius-lg) bg-(--surface-sunk) text-[13px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink-strong) [font-feature-settings:normal]">' +
            ["4K7Q-2MXP", "9TRB-W3ZD", "H6NC-81LV", "Q2FA-7YKE", "MZ4R-P0TB", "8EVU-JD63"]
              .map(function (c) {
                return "<span>" + c + "</span>";
              })
              .join("") +
            '</div><div class="cf-msf-nav flex items-center gap-2 mt-6.5"><button data-part=download class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-alert_&]:py-0 [.cf-alert_&]:px-3 [.cf-alert_&]:h-7.5 [.cf-alert_&]:text-[13px] [.cf-alert_&]:-mt-1 max-[480px]:[.cf-alert_&&]:-mt-0.5 max-[480px]:[.cf-alert_&]:mr-0 max-[480px]:[.cf-alert_&]:mb-0.5 max-[480px]:[.cf-alert_&]:ml-[29px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button">Download</button><button data-part=copy class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-alert_&]:py-0 [.cf-alert_&]:px-3 [.cf-alert_&]:h-7.5 [.cf-alert_&]:text-[13px] [.cf-alert_&]:-mt-1 max-[480px]:[.cf-alert_&&]:-mt-0.5 max-[480px]:[.cf-alert_&]:mr-0 max-[480px]:[.cf-alert_&]:mb-0.5 max-[480px]:[.cf-alert_&]:ml-[29px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button">Copy</button><button data-part=ready class="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-alert_&]:py-0 [.cf-alert_&]:px-3 [.cf-alert_&]:h-7.5 [.cf-alert_&]:text-[13px] [.cf-alert_&]:-mt-1 max-[480px]:[.cf-alert_&&]:-mt-0.5 max-[480px]:[.cf-alert_&]:mr-0 max-[480px]:[.cf-alert_&]:mb-0.5 max-[480px]:[.cf-alert_&]:ml-[29px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" style="margin-left:auto" data-done>Ready</button></div></div>';
        if (i === 1) {
          var w = query("#tfo"),
            inp = w.querySelector("input"),
            cs = w.querySelectorAll(".cf-otp-c");
          inp.addEventListener("input", function () {
            inp.value = inp.value.replace(/\D/g, "").slice(0, 6);
            cs.forEach(function (c, k) {
              c.textContent = inp.value[k] || "";
              c.classList.toggle("is-on", k === inp.value.length);
            });
            if (inp.value.length === 6) {
              w.classList.add("is-ok");
              setTimeout(function () {
                set(2);
              }, 500);
            }
          });
        }
      }
      P.addEventListener("click", function (e) {
        if (e.target.closest("[data-n]")) set(1);
        if (e.target.closest("[data-b]")) set(0);
        if (e.target.closest("[data-done]")) {
          [].forEach.call(S, function (s) {
            showAs(s, "done", "done on");
          });
          P.innerHTML =
            '<div class="cf-alert flex items-start gap-3 py-3 pr-3 pl-3.5 rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) animate-[cf-in_360ms_var(--ease-out)_backwards] [font-feature-settings:normal] max-[480px]:flex-wrap [&>svg]:mt-0.5 [&>div]:flex-1 [&>div]:min-w-0 [&_b]:font-medium [&_b]:text-(--ink-strong) max-[480px]:[&&>div]:flex-[1_1_calc(100%_-_76px)] [&>svg]:text-(--success) [&.is-gone]:animate-[cf-row-out_320ms_var(--ease-out)_forwards]"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg><div><b>It is on.</b> From now on we also ask for a code from your app when you sign in.</div></div>';
        }
      });
      set(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
