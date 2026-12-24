// @ts-nocheck
"use client";
/* DummyBrowser from Okkernoot, https://okkernoot.dev/lib/#/c/DummyBrowser. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function DummyBrowser() {
  return (
    <div className="okk" data-okk="DummyBrowser">
      <div
        style={{ padding: "clamp(16px, 3vw, 28px)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "24px" }}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-6">
          <div>
            <div
              className="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
              style={{ height: "380px" }}
            >
              <div
                className="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-white text-[#0a0a0b] shadow-[0_0_0_1px_rgba(10,10,11,.06),0_30px_70px_-30px_rgba(10,10,11,.35)]"
              >
                <div
                  className="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#f6f6f7] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
                >
                  <div className="flex gap-[7px]">
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                  </div>
                  <div
                    className="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#ececee] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>lumen.studio
                  </div>
                  <div className="flex justify-self-end gap-3 text-[#8a8c91]">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                  >
                    <b className="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Lumen</b>
                    <span className="opacity-60 max-[480px]:hidden">Product</span>
                    <span className="opacity-60 max-[480px]:hidden">Prices</span>
                    <span className="opacity-60 max-[480px]:hidden">Customers</span>
                    <button
                      data-part="try-for-free"
                      className="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="busy:Trial started"
                    >
                      Try for free
                    </button>
                  </div>
                  <div className="grid grid-cols-[1.05fr_1fr] items-center gap-5.5 px-5.5 pt-5.5 pb-0">
                    <div>
                      <h4
                        className="mx-0 mt-0 mb-2 text-[30px]/[32px] font-medium tracking-[-.035em] [font-feature-settings:normal]"
                      >
                        Light that moves along with your day
                      </h4>
                      <p
                        className="mx-0 mt-0 mb-3.5 text-[12.5px]/[18px] font-normal opacity-65 [font-feature-settings:normal]"
                      >
                        Set up your home once. After that Lumen does it by itself, from morning to night.
                      </p>
                      <button
                        data-part="see-the-lamps"
                        className="inline-flex items-center gap-(--space-2) h-7.5 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                        data-do="toast:Opens the collection"
                      >
                        See the lamps
                      </button>
                    </div>
                    <div
                      className="h-50 rounded-t-[10px] rounded-b-none bg-cover [background-position:60%_30%]"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
              style={{ height: "380px", paddingTop: "28px", alignItems: "flex-start", background: "#f1f0ee" }}
            >
              <div
                className="flex-none w-57.5 h-117.5 p-[9px] rounded-[42px] bg-[#0d0d0f] shadow-[0_0_0_1px_#2a2a2e,0_40px_80px_-30px_rgba(10,10,11,.5)]"
              >
                <div
                  className="relative h-full overflow-hidden rounded-[34px] bg-white text-[#0a0a0b] before:rounded-[12px] before:absolute before:top-[9px] before:left-1/2 before:w-19 before:h-5.5 before:-ml-9.5 before:bg-[#0d0d0f] before:z-3"
                >
                  <div
                    style={{ height: "190px", background: "url(https://okkernoot.dev/lib/media/products/sneaker.jpg) center/cover" }}
                  />
                  <div style={{ padding: "16px 16px 0" }}>
                    <div
                      className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                    >
                      Running
                    </div>
                    <div
                      style={{ font: "500 19px/23px var(--font-sans)", letterSpacing: "-0.02em", margin: "4px 0 2px" }}
                    >
                      Runner Air
                    </div>
                    <div style={{ font: "400 13px/18px var(--font-sans)", color: "#6b6d72" }}>Light knit, springs back</div>
                    <div
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}
                    >
                      <b style={{ font: "500 18px/20px var(--font-sans)" }}>$139</b>
                      <button
                        data-part="add-to-bag"
                        className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                        data-do="busy:In your bag"
                      >
                        Add to bag
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-6">
          <div>
            <div
              className="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#0d0e10] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
              style={{ height: "330px" }}
            >
              <div
                className="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-[#16171a] text-[#f4f4f5] shadow-[0_0_0_1px_rgba(255,255,255,.08),0_30px_80px_-30px_rgba(0,0,0,.8)]"
              >
                <div
                  className="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#1e1f23] shadow-[inset_0_-1px_0_rgba(255,255,255,.06)]"
                >
                  <div className="flex gap-[7px]">
                    <i className="size-[11px] rounded-full bg-[#3a3b40]" />
                    <i className="size-[11px] rounded-full bg-[#3a3b40]" />
                    <i className="size-[11px] rounded-full bg-[#3a3b40]" />
                  </div>
                  <div
                    className="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#2a2b30] text-[12px]/[16px] font-normal text-[#a3a5ab] [font-feature-settings:normal]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>atelier.shop
                  </div>
                  <div className="flex justify-self-end gap-3 text-[#8a8c91]">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                  >
                    <b className="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Atelier</b>
                    <span className="opacity-60 max-[480px]:hidden">Living</span>
                    <span className="opacity-60 max-[480px]:hidden">Audio</span>
                    <span className="opacity-60 max-[480px]:hidden">Bags</span>
                    <button
                      data-part="bag"
                      className="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-white font-medium whitespace-nowrap no-underline text-[#111] text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-white [&&]:hover:opacity-90 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="toast:Your bag has 2 lamps"
                    >
                      Bag
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3 px-5.5 pt-1.5 pb-5.5">
                    <div>
                      <div
                        className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/chair.jpg)" }}
                      />
                      <small
                        className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                      >
                        <span>Lounge chair Oak</span>
                        <span style={{ opacity: "0.6" }}>$749</span>
                      </small>
                    </div>
                    <div>
                      <div
                        className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/headphones.jpg)" }}
                      />
                      <small
                        className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                      >
                        <span>Headphones Calm</span>
                        <span style={{ opacity: "0.6" }}>$229</span>
                      </small>
                    </div>
                    <div>
                      <div
                        className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                        style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/vase.jpg)" }}
                      />
                      <small
                        className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                      >
                        <span>Vase Dune</span>
                        <span style={{ opacity: "0.6" }}>$64</span>
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className="relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-cover bg-center max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
              style={{ height: "330px", backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)" }}
            >
              <div
                className="w-full overflow-hidden rounded-t-[12px] rounded-b-none bg-[rgba(255,255,255,.72)] text-[#0a0a0b] [backdrop-filter:blur(24px)_saturate(1.5)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.6),0_30px_70px_-30px_rgba(10,20,40,.45)]"
              >
                <div
                  className="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[rgba(255,255,255,.35)] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
                >
                  <div className="flex gap-[7px]">
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                    <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                  </div>
                  <div
                    className="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[rgba(255,255,255,.6)] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2.5" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>lumen.studio
                  </div>
                  <div className="flex justify-self-end gap-3 text-[#8a8c91]">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                  >
                    <b className="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Lumen</b>
                    <span className="opacity-60 max-[480px]:hidden">Product</span>
                    <span className="opacity-60 max-[480px]:hidden">Prices</span>
                    <span className="opacity-60 max-[480px]:hidden">Customers</span>
                    <button
                      data-part="try-for-free"
                      className="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                      data-do="busy:Trial started"
                    >
                      Try for free
                    </button>
                  </div>
                  <div className="grid grid-cols-[1.05fr_1fr] items-center gap-5.5 px-5.5 pt-5.5 pb-0">
                    <div>
                      <h4
                        className="mx-0 mt-0 mb-2 text-[30px]/[32px] font-medium tracking-[-.035em] [font-feature-settings:normal]"
                      >
                        Light that moves along with your day
                      </h4>
                      <p
                        className="mx-0 mt-0 mb-3.5 text-[12.5px]/[18px] font-normal opacity-65 [font-feature-settings:normal]"
                      >
                        Set up your home once. After that Lumen does it by itself, from morning to night.
                      </p>
                      <button
                        data-part="see-the-lamps"
                        className="inline-flex items-center gap-(--space-2) h-7.5 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                        data-do="toast:Opens the collection"
                      >
                        See the lamps
                      </button>
                    </div>
                    <div
                      className="h-50 rounded-t-[10px] rounded-b-none bg-cover [background-position:60%_30%]"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/sky-woman.jpg)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            className="cf-tilt relative flex items-end justify-center px-9 pt-9 pb-0 overflow-hidden rounded-[20px] bg-[#e9e9ec] [perspective:1400px] max-[480px]:px-4 max-[480px]:min-h-0 max-[480px]:items-start max-[480px]:pt-5 max-[480px]:pb-0 max-[480px]:h-auto!"
            style={{ height: "340px", padding: "40px 120px 0", alignItems: "flex-start", background: "#f4f1ec" }}
          >
            <div
              className="w-full overflow-hidden rounded-[12px] bg-white text-[#0a0a0b] transform-[rotateX(14deg)_rotateY(-16deg)_rotateZ(3deg)] origin-[60%_40%] shadow-[0_0_0_1px_rgba(10,10,11,.06),40px_50px_80px_-30px_rgba(10,10,11,.35)] transition-[transform] duration-800 ease-(--ease-out) [.cf-tilt:hover_&]:transform-[rotateX(6deg)_rotateY(-7deg)_rotateZ(1deg)]"
            >
              <div
                className="grid grid-cols-[80px_1fr_80px] items-center h-10 py-0 px-3.5 bg-[#f6f6f7] shadow-[inset_0_-1px_0_rgba(10,10,11,.06)]"
              >
                <div className="flex gap-[7px]">
                  <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                  <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                  <i className="size-[11px] rounded-full bg-[#dcdcdf]" />
                </div>
                <div
                  className="flex justify-self-center items-center justify-center gap-1.5 h-6.5 min-w-[46%] py-0 px-3.5 rounded-[8px] bg-[#ececee] text-[12px]/[16px] font-normal text-[#55575c] [font-feature-settings:normal]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="11"
                    height="11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2.5" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>atelier.shop
                </div>
                <div className="flex justify-self-end gap-3 text-[#8a8c91]">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
              </div>
              <div>
                <div
                  className="flex items-center gap-4.5 h-12 py-0 px-5.5 text-[12px]/[16px] font-normal text-inherit [font-feature-settings:normal]"
                >
                  <b className="mr-2 text-[15px]/[18px] font-semibold tracking-[-.02em]">Atelier</b>
                  <span className="opacity-60 max-[480px]:hidden">Living</span>
                  <span className="opacity-60 max-[480px]:hidden">Audio</span>
                  <span className="opacity-60 max-[480px]:hidden">Bags</span>
                  <button
                    data-part="bag"
                    className="inline-flex items-center gap-(--space-2) h-7 ml-auto py-0 px-3 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-(--on-action) text-[12px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    data-do="toast:Your bag has 2 lamps"
                  >
                    Bag
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3 px-5.5 pt-1.5 pb-5.5">
                  <div>
                    <div
                      className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/chair.jpg)" }}
                    />
                    <small
                      className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    >
                      <span>Lounge chair Oak</span>
                      <span style={{ opacity: "0.6" }}>$749</span>
                    </small>
                  </div>
                  <div>
                    <div
                      className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/headphones.jpg)" }}
                    />
                    <small
                      className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    >
                      <span>Headphones Calm</span>
                      <span style={{ opacity: "0.6" }}>$229</span>
                    </small>
                  </div>
                  <div>
                    <div
                      className="aspect-square rounded-[8px] [background:#efeeec_center/cover]"
                      style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/products/vase.jpg)" }}
                    />
                    <small
                      className="flex justify-between mt-1.5 text-[11px]/[14px] font-normal [font-feature-settings:normal]"
                    >
                      <span>Vase Dune</span>
                      <span style={{ opacity: "0.6" }}>$64</span>
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
