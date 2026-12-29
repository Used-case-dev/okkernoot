// @ts-nocheck
/* Spinner from Okkernoot, https://okkernoot.dev/lib/#/c/Spinner. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-spinner",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Spinner" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[repeat(4,64px)] justify-center gap-y-8 gap-x-10 p-10 text-(--ink-strong) max-[420px]:p-5 max-[420px]:gap-y-5 max-[420px]:gap-x-2"
      role="status"
    ><b
        class="absolute size-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)] motion-reduce:[animation-duration:3s]!"
      >Loading</b> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <svg
          class="size-8.5 overflow-visible fill-none stroke-current stroke-1 [stroke-linecap:round] animate-[spR_1s_linear_infinite] motion-reduce:[animation-duration:3s]!"
          viewBox="0 0 34 34"
          aria-hidden="true"
        >
          <circle
            class="opacity-14 [stroke-dasharray:56_100] animate-[spA_1.5s_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            cx="17"
            cy="17"
            r="15"
            style="stroke-dasharray:none;animation:none"
          ></circle>
          <circle
            class="[stroke-dasharray:56_100] animate-[spA_1.5s_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            cx="17"
            cy="17"
            r="15"
          ></circle>
        </svg>
      </span> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <svg
          class="size-8.5 overflow-visible fill-none stroke-current stroke-1 [stroke-linecap:round] motion-reduce:[animation-duration:3s]!"
          viewBox="0 0 34 34"
          aria-hidden="true"
        >
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:0"
            d="M17 2v7"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:1"
            d="M27.600 6.400 22.700 11.300"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:2"
            d="M32 17h-7"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:3"
            d="m27.600 27.600-4.900-4.900"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:4"
            d="M17 32v-7"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:5"
            d="m6.400 27.600 4.900-4.900"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:6"
            d="M2 17h7"
          ></path>
          <path
            class="animate-[spF_.96s_calc(var(--i)_*_.12s)_linear_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:7"
            d="m6.400 6.400 4.900 4.900"
          ></path>
        </svg>
      </span> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b class="motion-reduce:[animation-duration:3s]!"><i
            class="inline-block size-2 my-0 mx-0.5 rounded-full bg-current animate-[spD_1.1s_calc(var(--i)_*_.14s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:0"
          ></i><i
            class="inline-block size-2 my-0 mx-0.5 rounded-full bg-current animate-[spD_1.1s_calc(var(--i)_*_.14s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:1"
          ></i><i
            class="inline-block size-2 my-0 mx-0.5 rounded-full bg-current animate-[spD_1.1s_calc(var(--i)_*_.14s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:2"
          ></i></b>
      </span> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b class="motion-reduce:[animation-duration:3s]!"><i
            class="inline-block w-px h-6.5 my-0 mx-0.5 rounded-[4px] bg-current animate-[spB_.9s_calc(var(--i)_*_-.15s)_ease-in-out_infinite_alternate] motion-reduce:[animation-duration:3s]!"
            style="--i:0"
          ></i><i
            class="inline-block w-px h-6.5 my-0 mx-0.5 rounded-[4px] bg-current animate-[spB_.9s_calc(var(--i)_*_-.15s)_ease-in-out_infinite_alternate] motion-reduce:[animation-duration:3s]!"
            style="--i:1"
          ></i><i
            class="inline-block w-px h-6.5 my-0 mx-0.5 rounded-[4px] bg-current animate-[spB_.9s_calc(var(--i)_*_-.15s)_ease-in-out_infinite_alternate] motion-reduce:[animation-duration:3s]!"
            style="--i:2"
          ></i><i
            class="inline-block w-px h-6.5 my-0 mx-0.5 rounded-[4px] bg-current animate-[spB_.9s_calc(var(--i)_*_-.15s)_ease-in-out_infinite_alternate] motion-reduce:[animation-duration:3s]!"
            style="--i:3"
          ></i></b>
      </span> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b class="grid grid-cols-[repeat(3,8px)] gap-0.5 motion-reduce:[animation-duration:3s]!"><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:0"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:1"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:2"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:7"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:8"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:3"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:6"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:5"
          ></i><i
            class="h-2 rounded-[2.5px] bg-current animate-[spG_1.2s_calc(var(--i)_*_.09s)_ease-in-out_infinite] motion-reduce:[animation-duration:3s]!"
            style="--i:4"
          ></i></b>
      </span> <span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b
          class="size-8 rounded-full bg-[conic-gradient(transparent_10%,currentColor)] [mask:radial-gradient(circle,transparent_11.5px,#000_12.5px)] animate-[spR_.9s_linear_infinite] motion-reduce:[animation-duration:3s]!"
        ></b>
      </span><span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b
          class="relative size-8.5 animate-[spR_1.6s_cubic-bezier(.6,0,.3,1)_infinite] motion-reduce:[animation-duration:3s]!"
        ><i class="absolute size-3.5 rounded-full bg-current motion-reduce:[animation-duration:3s]!"></i><i
            class="absolute right-0 bottom-0 size-3.5 rounded-full bg-current opacity-30 motion-reduce:[animation-duration:3s]!"
          ></i></b>
      </span><span class="grid items-center justify-items-center h-16 motion-reduce:[animation-duration:3s]!">
        <b
          class="w-11 h-px rounded-full [background:linear-gradient(currentColor_0_0)_0_/_40%_100%_no-repeat,color-mix(in_srgb,currentColor_14%,transparent)] animate-[spL_1.3s_cubic-bezier(.6,0,.3,1)_infinite_alternate] motion-reduce:[animation-duration:3s]!"
        ></b>
      </span></div>
  `,
})
export class Spinner {}
