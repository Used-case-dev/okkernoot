// @ts-nocheck
/* VerifyEmail from Okkernoot, https://okkernoot.dev/lib/#/c/VerifyEmail. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-verify-email",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "VerifyEmail" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="x-ve w-full max-w-120 my-0 mx-auto py-16 px-6 text-[16px]/[24px] font-normal text-center text-(--ink-muted) [font-feature-settings:normal] max-[440px]:py-10 max-[440px]:px-5 [&_h2]:mx-0 [&_h2]:text-[length:clamp(40px,8vw,48px)]/[1.03] [&_h2]:mt-0 [&_h2]:mb-3 [&_h2]:font-normal [&_h2]:tracking-[-.04em] [&_h2]:text-balance [&_h2]:text-(--ink-strong) [&_p]:m-0 [&_p]:text-balance [&_p]:[overflow-wrap:anywhere] [&_form]:gap-2 [&_form]:flex [&_form]:mt-8 [&_input]:py-0 [&_input]:px-5 [&_input]:rounded-full [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-14 [&_input]:bg-(--surface-chip) [&_input]:font-normal [&_input]:text-(--ink-strong) [&_output]:block [&_output]:min-h-6.5 [&_output]:mt-3 [&_output]:text-[16px] max-[440px]:[&_form]:flex-col max-[440px]:[&&_input]:flex-none [&_p_b]:font-medium [&_p_b]:text-(--ink-strong) [&_.is-quiet]:py-1 [&_.is-quiet]:px-0 [&_.is-quiet]:border-0 [&_.is-quiet]:text-[16px]/[24px] [&_.is-quiet]:bg-transparent [&_.is-quiet]:bg-none [&_.is-quiet]:font-medium [&_.is-quiet]:text-(--ink-strong) [&&_.is-quiet]:[text-decoration:underline] [&&_.is-quiet]:[text-decoration-color:#c9c9cf] [&_.is-quiet]:[text-underline-offset:4px] [&_.is-quiet]:cursor-pointer [&_h2:focus]:outline-none [&_a:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_a:focus-visible]:[outline-offset:4px] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:4px] [&_input:focus]:outline-none [&_input:focus]:bg-(--surface-raised) [&_input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] [&&_.is-quiet:hover]:[text-decoration-color:currentColor] [&_.is-quiet:disabled]:text-(--ink-muted) [&&_.is-quiet:disabled]:no-underline [&_.is-quiet:disabled]:tabular-nums [&_.is-quiet:disabled]:cursor-default [&_[hidden]]:hidden!"
      id="x-ve"
    ></section>
  `,
})
export class VerifyEmail {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat, showAs }) => {
      var w = query("#x-ve"), mail = "emma@gmail.com", tick = 0;
      /* Where somebody reads mail, so one press opens the right one. */
      var OPEN = { "gmail.com": ["Gmail", "https://mail.google.com"], "googlemail.com": ["Gmail", "https://mail.google.com"], "outlook.com": ["Outlook", "https://outlook.live.com"], "hotmail.com": ["Outlook", "https://outlook.live.com"], "live.com": ["Outlook", "https://outlook.live.com"], "icloud.com": ["iCloud Mail", "https://www.icloud.com/mail"], "yahoo.com": ["Yahoo Mail", "https://mail.yahoo.com"], "proton.me": ["Proton Mail", "https://mail.proton.me"] };
      /* The slips that happen most. One typo means the mail never arrives. */
      var SLIP = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gnail.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "iclod.com": "icloud.com", "yaho.com": "yahoo.com" };
      function page(html, focus) { clearInterval(tick); w.innerHTML = html; if (focus) w.querySelector("h2").focus({ preventScroll: true }); } function q(s) { return w.querySelector(s); }
      var n = 0;
      /* kept: somebody looked at the other field and came back. Nothing was sent, so the waiting time goes on. */
      function wait(focus, kept) {
        page('<h2 tabindex="-1">Check your email</h2><p>We sent a link to <b></b>. Press it and you\'re in.</p><div class="x-ve-b flex flex-col items-center gap-3 mt-8"><a class="is-main [.x-ve_&]:py-0 [.x-ve_&]:px-6 [.x-ve_&]:rounded-full [.x-ve_&]:border-0 [.x-ve_&]:text-[16px]/[20px] [.x-ve_&]:inline-flex [.x-ve_&]:items-center [.x-ve_&]:justify-center [.x-ve_&]:h-14 [.x-ve_&]:bg-(--action) [.x-ve_&]:font-medium [.x-ve_&]:text-(--on-action) [.x-ve_&&]:no-underline [.x-ve_&]:cursor-pointer [.x-ve_&:hover]:opacity-86" data-part="open-mail" target="_blank" rel="noopener" hidden></a><button class="is-quiet" data-part="send-again" type="button"></button><button class="is-quiet" data-part="wrong-address" type="button">That\'s not my address</button></div><output role="status"></output><button class="x-ve-d mt-12 py-1 px-0 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) [text-decoration:underline] [text-underline-offset:4px] cursor-pointer [&&]:[text-decoration-style:dotted] active:scale-97" data-part="press-link" type="button">Sample: act as if the link was pressed</button>', focus);
        q("p b").textContent = mail; var o = OPEN[mail.split("@")[1].toLowerCase()], a = q("a"), again = q("[data-part=send-again]"); if (o) { a.hidden = false; a.href = o[1]; a.textContent = "Open " + o[0]; }
        function count(from) { n = from; again.disabled = n > 0; show(); clearInterval(tick); if (n > 0) tick = repeat(function () { n--; if (n < 1) { clearInterval(tick); again.disabled = false; } show(); }, 1000); } function show() { again.textContent = n > 0 ? "Send it again in " + n + " seconds" : "Send it again"; }
        again.onclick = function () { q("output").textContent = "Sent again. Look in your spam folder too."; count(30); q("h2").focus({ preventScroll: true }); }; q("[data-part=wrong-address]").onclick = change; q("[data-part=press-link]").onclick = done; count(kept ? n : 30);
      }
      function change() {
        page('<h2 tabindex="-1">Use another address</h2><p>Once we send a new link, the old one stops working.</p><form data-part="new-address" novalidate><input data-part="email" type="email" autocomplete="email" aria-label="Email"><button class="is-main [.x-ve_&]:py-0 [.x-ve_&]:px-6 [.x-ve_&]:rounded-full [.x-ve_&]:border-0 [.x-ve_&]:text-[16px]/[20px] [.x-ve_&]:inline-flex [.x-ve_&]:items-center [.x-ve_&]:justify-center [.x-ve_&]:h-14 [.x-ve_&]:bg-(--action) [.x-ve_&]:font-medium [.x-ve_&]:text-(--on-action) [.x-ve_&&]:no-underline [.x-ve_&]:cursor-pointer [.x-ve_&:hover]:opacity-86" data-part="send" type="submit">Send the link</button></form><output role="alert"></output><button class="is-quiet" data-part="keep" type="button"></button>'); var i = q("input"), out = q("output"), asked = ""; i.value = mail; i.focus(); i.select(); q("[data-part=keep]").textContent = "Keep " + mail; q("[data-part=keep]").onclick = function () { wait(true, true); }; i.oninput = function () { asked = ""; q("[data-part=send]").textContent = "Send the link"; };
        q("form").onsubmit = function (e) { e.preventDefault(); var v = i.value.trim(), d = (v.split("@")[1] || "").toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(v)) { out.textContent = "Enter a full email address, like you@home.com."; i.focus(); return; }
          if (SLIP[d] && asked !== v) { asked = v; var fix = v.split("@")[0] + "@" + SLIP[d], b = document.createElement("button"); b.type = "button"; showAs(b, "is-quiet", "is-quiet"); b.dataset.part = "suggestion"; b.textContent = fix; b.onclick = function () { mail = fix; wait(true); }; out.replaceChildren("Did you mean ", b, "?"); q("[data-part=send]").textContent = "Send it anyway"; return; } mail = v; wait(true); };
      }
      function done() { page('<h2 tabindex="-1">Your email is confirmed</h2><p>You can close this tab, your first tab continues by itself.</p><div class="x-ve-b flex flex-col items-center gap-3 mt-8"><button class="is-main [.x-ve_&]:py-0 [.x-ve_&]:px-6 [.x-ve_&]:rounded-full [.x-ve_&]:border-0 [.x-ve_&]:text-[16px]/[20px] [.x-ve_&]:inline-flex [.x-ve_&]:items-center [.x-ve_&]:justify-center [.x-ve_&]:h-14 [.x-ve_&]:bg-(--action) [.x-ve_&]:font-medium [.x-ve_&]:text-(--on-action) [.x-ve_&&]:no-underline [.x-ve_&]:cursor-pointer [.x-ve_&:hover]:opacity-86" data-part="continue" type="button">Continue here</button></div>', true); q("button").onclick = function () { ContentFirst.toast("You're in"); }; }
      wait(false);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
