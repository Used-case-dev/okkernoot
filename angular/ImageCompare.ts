// @ts-nocheck
/* ImageCompare from Okkernoot, https://okkernoot.dev/lib/#/c/ImageCompare. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-image-compare",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ImageCompare" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding:24px 28px;width:100%;max-width:720px;margin:0 auto;box-sizing:border-box">
      <div
        data-part="compare-before-after"
        class="relative overflow-hidden rounded-(--radius-lg) bg-(--surface-sunk) select-none touch-none cursor-ew-resize"
        id="cmp"
        style="height:400px"
        role="slider"
        tabindex="0"
        aria-label="Compare before and after"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="50"
      >
        <img
          class="block size-full object-cover pointer-events-none"
          src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
          alt="After the light correction"
        >
        <div class="absolute inset-0 [clip-path:inset(0_calc(100%_-_var(--x,50%))_0_0)]">
          <img
            class="block size-full object-cover pointer-events-none"
            src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
            alt="Before the light correction"
            style="filter:grayscale(.55) brightness(.78) contrast(.88)"
          >
        </div>
        <span
          class="absolute top-3 py-1 px-[9px] rounded-[7px] bg-[rgba(255,255,255,.82)] text-[12px]/[16px] font-medium text-[#111] backdrop-blur-[8px] [font-feature-settings:normal]"
          style="left:12px"
        >Before</span>
        <span
          class="absolute top-3 py-1 px-[9px] rounded-[7px] bg-[rgba(255,255,255,.82)] text-[12px]/[16px] font-medium text-[#111] backdrop-blur-[8px] [font-feature-settings:normal]"
          style="right:12px"
        >After</span>
        <div
          class="absolute inset-y-0 left-[var(--x,50%)] w-0.5 -ml-px bg-white shadow-[0_0_12px_rgba(0,0,0,.25)]"
        >
          <span
            class="absolute top-1/2 left-1/2 grid items-center justify-items-center size-9 -mt-4.5 mr-0 mb-0 -ml-4.5 rounded-full bg-white text-[#111] shadow-[0_2px_10px_rgba(0,0,0,.2)]"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5"></path>
            </svg>
          </span>
        </div>
      </div>
    </div>
  `,
})
export class ImageCompare {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ byId }) => {
      (function(){var c=byId('cmp'),v=50;function set(x){v=Math.max(0,Math.min(100,x));c.style.setProperty('--x',v+'%');c.setAttribute('aria-valuenow',Math.round(v))}
      function at(e){var r=c.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
      c.addEventListener('pointerdown',function(e){c.setPointerCapture(e.pointerId);at(e);c.onpointermove=at});c.addEventListener('pointerup',function(){c.onpointermove=null});
      c.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();set(v+5)}if(e.key==='ArrowLeft'){e.preventDefault();set(v-5)}});
      var t0=performance.now();(function intro(t){var k=(t-t0)/1600;if(k>1)return;set(50+Math.sin(k*Math.PI*2)*14);requestAnimationFrame(intro)})(t0);})();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
