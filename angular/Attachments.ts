// @ts-nocheck
/* Attachments from Okkernoot, https://okkernoot.dev/lib/#/c/Attachments. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-attachments",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Attachments" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-at w-[min(560px,100%)] my-0 mx-auto p-6 text-[16px]/[20px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal] [&_ul]:p-0 [&_ul]:m-0 [&_ul]:gap-2 [&_ul]:flex [&_ul]:flex-wrap [&_ul]:list-none [&_li]:py-2 [&_li]:gap-3 [&_li]:rounded-[16px] [&_li]:relative [&_li]:flex [&_li]:items-center [&_li]:w-58 [&_li]:h-16 [&_li]:pr-10 [&_li]:pl-2 [&_li]:bg-(--surface-sunk) [&_li]:[transition:opacity_.25s,scale_.25s,width_.35s_cubic-bezier(.32,.72,0,1)] [&_i]:size-12 [&_i]:rounded-[12px] [&_i]:text-[12px]/[16px] [&_i]:relative [&_i]:grid [&_i]:flex-none [&_i]:items-end [&_i]:justify-items-center [&_i]:pb-1.5 [&_i]:[background:var(--c)] [&_i]:font-semibold [&_i]:tracking-normal [&_i]:not-italic [&_i]:text-white [&_div]:min-w-0 [&_b]:overflow-hidden [&_b]:block [&_b]:font-medium [&_b]:text-ellipsis [&_b]:whitespace-nowrap [&_small]:text-[14px]/[20px] [&_small]:text-(--ink-muted) [&_small]:tabular-nums [&_svg]:size-3.5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2 [&_svg]:[stroke-linecap:round] [&_li_button]:p-0 [&_li_button]:size-7 [&_li_button]:rounded-full [&_li_button]:border-0 [&_li_button]:absolute [&_li_button]:top-1.5 [&_li_button]:right-1.5 [&_li_button]:grid [&_li_button]:items-center [&_li_button]:justify-items-center [&_li_button]:bg-transparent [&_li_button]:bg-none [&_li_button]:text-(--ink-muted) [&_li_button]:cursor-pointer [&_li]:after:rounded-full [&_li]:after:absolute [&_li]:after:left-17 [&_li]:after:right-3.5 [&_li]:after:bottom-[7px] [&_li]:after:h-px [&_li]:after:[background:linear-gradient(var(--ink-strong)_0_0)_0_/_var(--v,0%)_100%_no-repeat,var(--surface-chip)] [&_li]:after:opacity-0 [&_li]:after:transition-opacity [&_li]:after:duration-300 [&_li]:after:ease-[ease] max-[520px]:[&&_li_button]:size-8 [&_li.go]:overflow-hidden [&_li.go]:opacity-0 [&_li.go]:scale-90 [&_li.go]:w-0 [&_li.go]:-mr-2 [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px] max-[520px]:[&_li:not(.pic)]:w-full [&_li_button:active]:scale-97 [&_li_button:hover]:bg-(--surface-chip) [&_li_button:hover]:text-(--ink-strong) [&_li.up]:after:opacity-100"
    >
      <ul aria-label="Attached"></ul>
    </div>
  `,
})
export class Attachments {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ repeat }) => {
      var w = document.currentScript.previousElementSibling, u = w.querySelector("ul"), X = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg>';
      /* name, size, kind, color. A photo has the address of its picture as kind. */
      var F = [["kitchen.jpg", "", "https://okkernoot.dev/lib/media/photos/living-room.jpg"], ["terrace.jpg", "", "https://okkernoot.dev/lib/media/photos/table.jpg"], ["Offer, signed.pdf", "1.2 MB", "PDF", "#d2412e"], ["Prices 2027.xlsx", "84 KB", "XLS", "#1f7a4d"], ["Floor plan.zip", "38 MB", "ZIP", "#5a5cd6"]];
      u.innerHTML = F.map(function (f, i) { var x = '<button data-part="remove" type="button" aria-label="Remove ' + f[0] + '">' + X + "</button>"; return f[3] ? '<li style="--c:' + f[3] + '"' + (i === 4 ? ' class="up [.x-at_&.up:is(li)_div]:[translate:0_-4px]"' : "") + "><i>" + f[2] + "</i><div><b>" + f[0] + "</b><small>" + f[1] + "</small></div>" + x + "</li>" : '<li class="pic [.x-at_&]:p-0 [.x-at_&]:w-16 [.x-at_&_img]:size-16 [.x-at_&_img]:rounded-[16px] [.x-at_&_img]:object-cover [.x-at_&&_button]:size-5.5 [.x-at_&_button]:top-1 [.x-at_&_button]:right-1 [.x-at_&&_button]:bg-[rgba(10,10,12,.62)] [.x-at_&&_button]:text-white [.x-at_&_button:active]:scale-97"><img src="' + f[2] + '" alt="' + f[0] + '">' + x + "</li>"; }).join("");
      u.addEventListener("click", function (e) { var b = e.target.closest("button"), l = b && b.closest("li"); if (!l) return; l.classList.add("go"); setTimeout(function () { l.remove(); }, 350); });
      /* The last one is still on its way. Put the real progress of your upload in v. */
      var l = u.lastElementChild, s = l.querySelector("small"), v = 12, t = repeat(function () { v = Math.min(100, v + 2.500); l.style.setProperty("--v", v + "%"); s.textContent = v < 100 ? Math.round(38 * v / 100) + " of 38 MB" : "38 MB"; if (v >= 100) { clearInterval(t); l.classList.remove("up"); } }, 160);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
