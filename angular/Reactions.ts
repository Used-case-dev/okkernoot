// @ts-nocheck
/* Reactions from Okkernoot, https://okkernoot.dev/lib/#/c/Reactions. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-reactions",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Reactions" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 501px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; gap: 12px">
        <span class="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
          <img
            class="block size-full rounded-full object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
            alt=""
          >
        </span>
        <div style="flex: 1">
          <div style="font: 500 14px/20px var(--font-sans); color: var(--ink-strong)">Lina Bakker <span style="font-weight: 400; color: var(--ink-faint); font-size: 12px; margin-left: 4px">10:42</span></div>
          <p style="margin: 2px 0 12px; font: 400 14px/20px var(--font-sans); color: var(--ink)">The schedule for January is in. Two extra morning classes on Thursday, and yin on Sunday moves to 19:30.</p>
          <div
            class="cf-react flex flex-wrap items-center gap-1.5 [&>button]:py-0 [&>button]:px-2 [&>button]:gap-1.5 [&>button]:rounded-(--radius-pill) [&>button]:border-0 [&>button]:text-[12px]/none [&>button]:relative [&>button]:inline-flex [&>button]:items-center [&>button]:h-7 [&>button]:bg-(--surface-chip) [&>button]:font-medium [&>button]:text-(--ink-muted) [&>button]:cursor-pointer [&>button]:tabular-nums [&>button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring),scale_.3s_var(--spring)] [&>button]:[font-feature-settings:normal] [&>button:active]:scale-97 [&>button:hover]:bg-(--surface-hover) [&>button:hover]:text-(--ink-strong) [&>button[aria-pressed=true]]:bg-(--surface-raised) [&>button[aria-pressed=true]]:text-(--ink-strong) [&>button[aria-pressed=true]]:shadow-[0_0_0_1px_var(--ink-strong)] [&>button.pop]:animate-[cf-react-pop_360ms_var(--ease-spring)]"
            id="rx"
            style="position: relative"
          ></div>
        </div>
      </div>
    </div>
  `,
})
export class Reactions {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var I = {
        thumb: '<path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.3 20H7"/>',
        hart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
        check: '<path d="m5 12 4 4 10-10"/>',
        ster: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
        oog: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
        lach: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
      };
      var N = { thumb: "Thumb", hart: "Heart", check: "Ready", ster: "Star", oog: "Seen", lach: "Smile" },
        R = [
          ["thumb", 4, false, "Joris, Sanne, Emma and Arjun"],
          ["hart", 2, true, "You and David"],
          ["check", 1, false, "Sanne"],
        ];
      function svg(k, s) {
        return (
          '<svg viewBox="0 0 24 24" width="' +
          (s || 15) +
          '" height="' +
          (s || 15) +
          '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          I[k] +
          "</svg>"
        );
      }
      var w = query("#rx");
      function draw(pop) {
        w.innerHTML =
          R.map(function (r) {
            return (
              '<button data-part=reaction type="button" class="cf-tip relative data-tip:after:py-1 data-tip:after:px-2 data-tip:after:overflow-hidden data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:max-w-[min(280px,80vw)] data-tip:after:text-ellipsis data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] data-tip:after:z-30 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:350ms] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden' +
              (r[0] === pop ? " pop" : "") +
              '" data-k="' +
              r[0] +
              '" aria-pressed="' +
              r[2] +
              '" data-tip="' +
              r[3] +
              '" data-tip-align="start" aria-label="' +
              N[r[0]] +
              ", " +
              r[1] +
              '">' +
              svg(r[0]) +
              r[1] +
              "</button>"
            );
          }).join("") +
          '<button data-part=add-reaction class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) [.cf-react-pick_&]:rounded-[50%] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [.cf-react>&]:p-0 [.cf-react>&]:size-7 [.cf-react>&]:justify-center [.cf-react>&&]:bg-transparent [.cf-react>&]:bg-none hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [.cf-react>&:active]:scale-97 [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-add data-tip="React" aria-label="Add a reaction"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12.5A7.5 7.5 0 1 1 11.5 5"/><path d="M8.5 14a4 4 0 0 0 6 .8M9 9.5h.01M14 9.5h.01M19 3v5M16.5 5.5h5"/></svg></button><div class="cf-react-pick absolute left-0 bottom-[calc(100%_+_6px)] z-20 flex gap-0.5 p-1 rounded-(--radius-pill) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[bottom_left] [&[hidden]]:hidden" hidden>' +
          Object.keys(I)
            .map(function (k) {
              return (
                '<button data-part=pick class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) [.cf-react-pick_&]:rounded-[50%] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [.cf-react>&]:p-0 [.cf-react>&]:size-7 [.cf-react>&]:justify-center [.cf-react>&&]:bg-transparent [.cf-react>&]:bg-none hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [.cf-react>&:active]:scale-97 [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-pick="' +
                k +
                '" data-tip="' +
                N[k] +
                '" aria-label="' +
                N[k] +
                '">' +
                svg(k, 17) +
                "</button>"
              );
            })
            .join("") +
          "</div>";
      }
      function tog(k) {
        var r = R.filter(function (x) {
          return x[0] === k;
        })[0];
        if (!r) {
          R.push([k, 1, true, "You"]);
          return;
        }
        r[2] = !r[2];
        r[1] += r[2] ? 1 : -1;
        r[3] = r[2] ? "You and " + r[3] : r[3].replace(/^Jij en /, "").replace(/^Jij$/, "");
        if (!r[1]) R.splice(R.indexOf(r), 1);
      }
      w.addEventListener("click", function (e) {
        var p = e.target.closest("[data-pick]"),
          b = e.target.closest("[data-k]"),
          a = e.target.closest("[data-add]");
        if (p) {
          tog(p.dataset.pick);
          draw(p.dataset.pick);
          return;
        }
        if (b) {
          tog(b.dataset.k);
          draw(b.dataset.k);
          return;
        }
        if (a) {
          var pk = w.querySelector(".cf-react-pick");
          pk.hidden = !pk.hidden;
        }
      });
      onPage(document, "click", function (e) {
        if (!w.contains(e.target)) {
          var pk = w.querySelector(".cf-react-pick");
          if (pk) pk.hidden = true;
        }
      });
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
