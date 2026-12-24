// @ts-nocheck
/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-empty-state",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "EmptyState" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-es relative grid justify-items-center content-center w-full max-w-115 min-h-100 my-0 mx-auto py-8 px-6 text-[16px]/[25px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal] [&>div]:grid [&>div]:justify-items-center [&>div]:[transition:opacity_.3s,transform_.5s_var(--ease-out)] [&_ul]:p-0 [&_ul]:m-0 [&_ul]:inset-x-6 [&_ul]:gap-2 [&_ul]:absolute [&_ul]:top-10 [&_ul]:grid [&_ul]:list-none [&_ul]:text-left [&_li]:py-3 [&_li]:gap-3.5 [&_li]:rounded-[22px] [&_li]:grid [&_li]:grid-cols-[52px_1fr_auto] [&_li]:items-center [&_li]:pr-4.5 [&_li]:pl-3 [&_li]:bg-(--surface-raised) [&_li]:shadow-(--shadow-pop) [&_li]:animate-[x-es-in_.8s_var(--spring)_both] [&_li]:[animation-delay:calc(var(--i)_*_90ms)] [&_li_img]:size-13 [&_li_img]:rounded-[13px] [&_li_img]:object-cover [&_li_b]:text-[15px]/[20px] [&_li_b]:block [&_li_b]:font-medium [&_li_b]:tracking-[-.012em] [&_li_b]:text-(--ink-strong) [&_li_span]:text-[14px]/[20px] [&_ul_button]:justify-self-center [&_ul_button]:mt-3 [&.is-on>div]:opacity-0 [&.is-on>div]:transform-[translateY(-26px)_scale(.96)] [&.is-on>div]:pointer-events-none motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="x-es"
    >
      <div>
        <span
          class="relative w-43 h-39.5 mb-4.5 [&_img]:size-full [&_img]:absolute [&_img]:left-0 [&_img]:top-0 [&_img]:object-contain [&_img]:transition-[transform] [&_img]:duration-700 [&_img]:ease-(--spring) after:inset-x-[22%] after:rounded-[50%] after:absolute after:bottom-[-3px] after:h-3 after:bg-(--ink-strong) after:opacity-13 after:blur-[8px] after:[transition:opacity_.5s,transform_.7s_var(--spring)] [.x-es:has(button:hover)_&_img]:transform-[translateY(-9px)_rotate(-3deg)] [.x-es:has(button:hover)_&]:after:opacity-8 [.x-es:has(button:hover)_&]:after:transform-[scaleX(.8)]"
        >
          <img src="https://okkernoot.dev/lib/media/emoji3d/realistic/yoga-mat.webp" alt="">
        </span>
        <h2 class="m-0 text-[23px]/[30px] font-medium tracking-[-.034em] text-(--ink-strong)">The floor is still empty</h2>
        <p class="max-w-75 mx-0 mt-2 mb-6.5">Plan your first class. People can book it right away.</p>
        <button
          data-part="plan-class"
          class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
          type="button"
        >Plan a class</button>
      </div>
    </div>
  `,
})
export class EmptyState {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-es"), C = [["photos/yoga.jpg", "Morning flow", "Monday, 7:30", "12 places"], ["photos/meadow.jpg", "Outside by the water", "Wednesday, 18:00", "20 places"], ["photos/living-room.jpg", "Slow Sunday", "Sunday, 10:00", "8 places"]], u;
      C[0][0] = "photos/gym.jpg";
      w.querySelector("button").onclick = function () {
        w.classList.add("is-on"); u = document.createElement("ul");
        u.innerHTML = C.map(function (c, i) { return '<li style="--i:' + (i + 1) + '"><img src="https://okkernoot.dev/lib/media/' + c[0] + '" alt=""><div><b>' + c[1] + "</b><span>" + c[2] + "</span></div><span>" + c[3] + "</span></li>"; }).join("") + '<button data-part=start-over class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-2 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!" type="button">Start over</button>';
        w.append(u); u.querySelector("button").onclick = function () { u.remove(); w.classList.remove("is-on"); w.querySelector("button").focus({ preventScroll: true }); };
      };
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
