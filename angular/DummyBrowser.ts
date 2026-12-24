// @ts-nocheck
/* DummyBrowser from Okkernoot, https://okkernoot.dev/lib/#/c/DummyBrowser. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";
import "./okkernoot.js";

@Component({
  selector: "okk-dummy-browser",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DummyBrowser" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="padding: clamp(16px, 3vw, 28px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px"
    >
      <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-6">
        <div>
          <div
            class="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
            style="height: 380px"
          >
            <div
              class="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-white text-[#0a0a0b] shadow-[0_0_0_1px_rgba(10,10,11,.06),0_30px_70px_-30px_rgba(10,10,11,.35)]"
            >
              <div
                class="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#f6f6f7] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
              >
                <div class="flex gap-[7px]"><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i></div>
                <div
                  class="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#ececee] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
                ><svg
                    viewBox="0 0 24 24"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                  </svg>lumen.studio</div>
                <div class="flex justify-self-end gap-3 text-[#8a8c91]">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                </div>
              </div>
              <div>
                <div
                  class="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                >
                  <b class="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Lumen</b>
                  <span class="opacity-60 max-[480px]:hidden">Product</span>
                  <span class="opacity-60 max-[480px]:hidden">Prices</span>
                  <span class="opacity-60 max-[480px]:hidden">Customers</span>
                  <button
                    data-part="try-for-free"
                    class="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    data-do="busy:Trial started"
                  >Try for free</button>
                </div>
                <div class="grid grid-cols-[1.05fr_1fr] items-center gap-5.5 px-5.5 pt-5.5 pb-0">
                  <div>
                    <h4
                      class="mx-0 mt-0 mb-2 text-[30px]/[32px] font-medium tracking-[-.035em] [font-feature-settings:normal]"
                    >Light that moves along with your day</h4>
                    <p
                      class="mx-0 mt-0 mb-3.5 text-[12.5px]/[18px] font-normal opacity-65 [font-feature-settings:normal]"
                    >Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                    <button
                      data-part="see-the-lamps"
                      class="inline-flex items-center gap-(--space-2) h-7.5 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="toast:Opens the collection"
                    >See the lamps</button>
                  </div>
                  <div
                    class="h-50 rounded-t-[10px] rounded-b-none bg-cover [background-position:60%_30%]"
                    style="background-image: url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            class="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
            style="height: 380px; padding-top: 28px; align-items: flex-start; background: #f1f0ee"
          >
            <div
              class="flex-none w-57.5 h-117.5 p-[9px] rounded-[42px] bg-[#0d0d0f] shadow-[0_0_0_1px_#2a2a2e,0_40px_80px_-30px_rgba(10,10,11,.5)]"
            >
              <div
                class="relative h-full overflow-hidden rounded-[34px] bg-white text-[#0a0a0b] before:rounded-[12px] before:absolute before:top-[9px] before:left-1/2 before:w-19 before:h-5.5 before:-ml-9.5 before:bg-[#0d0d0f] before:z-3"
              >
                <div
                  style="height: 190px; background: url(https://okkernoot.dev/lib/media/products/sneaker.jpg) center/cover"
                ></div>
                <div style="padding: 16px 16px 0">
                  <div
                    class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >Running</div>
                  <div
                    style="font: 500 19px/23px var(--font-sans); letter-spacing: -0.02em; margin: 4px 0 2px"
                  >Runner Air</div>
                  <div style="font: 400 13px/18px var(--font-sans); color: #6b6d72">Light knit, springs back</div>
                  <div
                    style="display: flex; align-items: center; justify-content: space-between; margin-top: 16px"
                  >
                    <b style="font: 500 18px/20px var(--font-sans)">$139</b>
                    <button
                      data-part="add-to-bag"
                      class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="busy:In your bag"
                    >Add to bag</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-6">
        <div>
          <div
            class="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#0d0e10] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
            style="height: 330px"
          >
            <div
              class="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-[#16171a] text-[#f4f4f5] shadow-[0_0_0_1px_rgba(255,255,255,.08),0_30px_80px_-30px_rgba(0,0,0,.8)]"
            >
              <div
                class="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#1e1f23] shadow-[inset_0_-1px_0_rgba(255,255,255,.06)]"
              >
                <div class="flex gap-[7px]"><i class="size-[11px] rounded-full bg-[#3a3b40]"></i><i class="size-[11px] rounded-full bg-[#3a3b40]"></i><i class="size-[11px] rounded-full bg-[#3a3b40]"></i></div>
                <div
                  class="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#2a2b30] text-[12px]/[16px] font-normal text-[#a3a5ab] [font-feature-settings:normal]"
                ><svg
                    viewBox="0 0 24 24"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                  </svg>atelier.shop</div>
                <div class="flex justify-self-end gap-3 text-[#8a8c91]">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                </div>
              </div>
              <div>
                <div
                  class="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                >
                  <b class="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Atelier</b>
                  <span class="opacity-60 max-[480px]:hidden">Living</span>
                  <span class="opacity-60 max-[480px]:hidden">Audio</span>
                  <span class="opacity-60 max-[480px]:hidden">Bags</span>
                  <button
                    data-part="bag"
                    class="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-white font-medium whitespace-nowrap no-underline text-[#111] text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-white [&&]:hover:opacity-90 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    data-do="toast:Your bag has 2 lamps"
                  >Bag</button>
                </div>
                <div class="grid grid-cols-3 gap-3 px-5.5 pt-1.5 pb-5.5">
                  <div>
                    <div
                      class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style="background-image: url(https://okkernoot.dev/lib/media/products/chair.jpg)"
                    ></div>
                    <small
                      class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    ><span>Lounge chair Oak</span><span style="opacity: 0.6">$749</span></small>
                  </div>
                  <div>
                    <div
                      class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style="background-image: url(https://okkernoot.dev/lib/media/products/headphones.jpg)"
                    ></div>
                    <small
                      class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    ><span>Headphones Calm</span><span style="opacity: 0.6">$229</span></small>
                  </div>
                  <div>
                    <div
                      class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style="background-image: url(https://okkernoot.dev/lib/media/products/vase.jpg)"
                    ></div>
                    <small
                      class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    ><span>Vase Dune</span><span style="opacity: 0.6">$64</span></small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            class="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-cover bg-center max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
            style="height: 330px; background-image: url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)"
          >
            <div
              class="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-[rgba(255,255,255,.72)] text-[#0a0a0b] [backdrop-filter:blur(24px)_saturate(1.5)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.6),0_30px_70px_-30px_rgba(10,20,40,.45)]"
            >
              <div
                class="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[rgba(255,255,255,.35)] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
              >
                <div class="flex gap-[7px]"><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i></div>
                <div
                  class="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[rgba(255,255,255,.6)] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
                ><svg
                    viewBox="0 0 24 24"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                  </svg>lumen.studio</div>
                <div class="flex justify-self-end gap-3 text-[#8a8c91]">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                </div>
              </div>
              <div>
                <div
                  class="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                >
                  <b class="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Lumen</b>
                  <span class="opacity-60 max-[480px]:hidden">Product</span>
                  <span class="opacity-60 max-[480px]:hidden">Prices</span>
                  <span class="opacity-60 max-[480px]:hidden">Customers</span>
                  <button
                    data-part="try-for-free"
                    class="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    data-do="busy:Trial started"
                  >Try for free</button>
                </div>
                <div class="grid grid-cols-[1.05fr_1fr] items-center gap-5.5 px-5.5 pt-5.5 pb-0">
                  <div>
                    <h4
                      class="mx-0 mt-0 mb-2 text-[30px]/[32px] font-medium tracking-[-.035em] [font-feature-settings:normal]"
                    >Light that moves along with your day</h4>
                    <p
                      class="mx-0 mt-0 mb-3.5 text-[12.5px]/[18px] font-normal opacity-65 [font-feature-settings:normal]"
                    >Set up your home once. After that Lumen does it by itself, from morning to night.</p>
                    <button
                      data-part="see-the-lamps"
                      class="inline-flex items-center gap-(--space-2) h-7.5 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="toast:Opens the collection"
                    >See the lamps</button>
                  </div>
                  <div
                    class="h-50 rounded-t-[10px] rounded-b-none bg-cover [background-position:60%_30%]"
                    style="background-image: url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div
          class="cf-tilt relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] [perspective:1400px] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
          style="height: 340px; padding: 40px 120px 0; align-items: flex-start; background: #f4f1ec"
        >
          <div
            class="w-full overflow-hidden rounded-[12px] bg-white text-[#0a0a0b] transform-[rotateX(14deg)_rotateY(-16deg)_rotateZ(3deg)] origin-[60%_40%] shadow-[0_0_0_1px_rgba(10,10,11,.06),40px_50px_80px_-30px_rgba(10,10,11,.35)] transition-[transform] duration-800 ease-(--ease-out) [.cf-tilt:hover_&]:transform-[rotateX(6deg)_rotateY(-7deg)_rotateZ(1deg)]"
          >
            <div
              class="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#f6f6f7] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
            >
              <div class="flex gap-[7px]"><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i><i class="size-[11px] rounded-full bg-[#dcdcdf]"></i></div>
              <div
                class="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#ececee] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
              ><svg
                  viewBox="0 0 24 24"
                  width="11"
                  height="11"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="10" rx="2.5"></rect>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                </svg>atelier.shop</div>
              <div class="flex justify-self-end gap-3 text-[#8a8c91]">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
            </div>
            <div>
              <div
                class="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
              >
                <b class="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Atelier</b>
                <span class="opacity-60 max-[480px]:hidden">Living</span>
                <span class="opacity-60 max-[480px]:hidden">Audio</span>
                <span class="opacity-60 max-[480px]:hidden">Bags</span>
                <button
                  data-part="bag"
                  class="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                  data-do="toast:Your bag has 2 lamps"
                >Bag</button>
              </div>
              <div class="grid grid-cols-3 gap-3 px-5.5 pt-1.5 pb-5.5">
                <div>
                  <div
                    class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                    style="background-image: url(https://okkernoot.dev/lib/media/products/chair.jpg)"
                  ></div>
                  <small
                    class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                  ><span>Lounge chair Oak</span><span style="opacity: 0.6">$749</span></small>
                </div>
                <div>
                  <div
                    class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                    style="background-image: url(https://okkernoot.dev/lib/media/products/headphones.jpg)"
                  ></div>
                  <small
                    class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                  ><span>Headphones Calm</span><span style="opacity: 0.6">$229</span></small>
                </div>
                <div>
                  <div
                    class="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                    style="background-image: url(https://okkernoot.dev/lib/media/products/vase.jpg)"
                  ></div>
                  <small
                    class="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                  ><span>Vase Dune</span><span style="opacity: 0.6">$64</span></small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class DummyBrowser {}
