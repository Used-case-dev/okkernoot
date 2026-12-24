// @ts-nocheck
"use client";
/* ButtonKinds from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonKinds. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./ButtonKinds.css";

export function ButtonKinds() {
  return (
    <div className="okk" data-okk="ButtonKinds">
      <div
        className="x-bk grid grid-cols-[repeat(4,auto)] justify-center justify-items-center items-center gap-y-8.5 gap-x-10 py-9 px-6 text-[16px]/[20px] font-medium [font-feature-settings:normal] max-[760px]:py-6 max-[760px]:px-3 max-[760px]:grid-cols-[repeat(2,auto)] max-[760px]:gap-y-6.5 max-[760px]:gap-x-4"
      >
        <button
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[25px] border-0 bg-(--action) tracking-[-.012em] text-(--on-action) whitespace-nowrap [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
          data-part="save-changes"
          type="button"
        >
          Save changes
        </button>{" "}
        <button
          data-part="preview"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[25px] border-0 bg-(--surface-chip) tracking-[-.012em] whitespace-nowrap text-(--ink-strong) [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:bg-(--surface-hover)"
        >
          Preview
        </button>{" "}
        <button
          data-part="share"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[25px] border-0 bg-transparent bg-none tracking-[-.012em] whitespace-nowrap text-(--ink-strong) [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] shadow-[inset_0_0_0_1px_var(--line)] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:shadow-[inset_0_0_0_1px_var(--ink-strong)]"
        >
          Share
        </button>{" "}
        <button
          data-part="read-the-rest"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-1 rounded-none border-0 tracking-[-.012em] whitespace-nowrap text-(--ink-strong) [font:inherit] [--h:50px] cursor-pointer [background:linear-gradient(currentColor,currentColor)_0_72%_/_100%_1px_no-repeat] transition-[background-size] duration-350 ease-(--ease-out) active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:[background-size:0_1px] hover:[background-position:100%_72%]"
        >
          Read the rest
        </button>{" "}
        <button
          data-part="press-me"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[14px] border-0 bg-[linear-gradient(#fff,#f3f3f5)] bg-transparent tracking-[-.012em] whitespace-nowrap text-[#0a0a0b] [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] shadow-[0_0_0_1px_rgba(10,10,11,.1),0_5px_0_#d3d3d9,0_12px_18px_-8px_rgba(10,10,11,.3)] [translate:0_-3px] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] active:transform-[translateY(5px)] active:shadow-[0_0_0_1px_rgba(10,10,11,.1),0_0_0_#d3d3d9,0_3px_6px_-2px_rgba(10,10,11,.3)]"
        >
          Press me
        </button>{" "}
        <button
          data-part="turn"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[25px] border-0 bg-[linear-gradient(#3a3a40,#17171a)] bg-transparent tracking-[-.012em] whitespace-nowrap text-white [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] shadow-[inset_0_1px_0_rgba(255,255,255,.26),inset_0_-1px_0_rgba(0,0,0,.5),0_8px_18px_-8px_rgba(10,10,11,.6)] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:bg-[linear-gradient(#47474e,#1d1d21)] hover:bg-transparent"
        >
          Turn it on
        </button>{" "}
        <button
          data-part="order-now"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-6 rounded-[8px] border-0 bg-[#d9481c] tracking-[-.012em] whitespace-nowrap text-white [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:bg-[#c03d15]"
        >
          Order now
        </button>{" "}
        <button
          data-part="get-ticket"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 px-7.5 rounded-none border-0 bg-[#ffd23f] tracking-[-.012em] whitespace-nowrap text-[#0a0a0b] [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] [clip-path:polygon(14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_14px)] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:bg-[#f5c420]"
        >
          Get a ticket
        </button>{" "}
        <button
          data-part="start"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 pr-2 pl-6 rounded-[25px] border-0 bg-(--action) tracking-[-.012em] text-(--on-action) whitespace-nowrap [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
        >
          Start<i
            className="grid items-center justify-items-center size-8.5 ml-1.5 rounded-[17px] bg-(--on-action) text-(--action)"
          >
            <svg
              className="ok-arrow-right"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <path
                d="M4 12h15M13 6l6 6-6 6"
                className="o origin-[12px_12px] [button:hover_&]:animate-[ok-o_0.6s_cubic-bezier(.4,0,.2,1)_both] motion-reduce:animate-none!"
                style={{ "--m": "3px 0" }}
              />
            </svg>
          </i>
        </button>{" "}
        <button
          data-part="book-table-tonight"
          type="button"
          className="relative inline-flex flex-col items-center justify-center gap-0 h-14.5 py-0 px-6.5 rounded-[29px] border-0 bg-(--action) tracking-[-.012em] text-(--on-action) whitespace-nowrap [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
        >
          Book a table<small className="text-[13px]/[16px] font-normal opacity-68">Tonight at 19:30</small>
        </button>{" "}
        <button
          data-part="call"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-(--h) py-0 pr-5.5 pl-[7px] rounded-[25px] border-0 bg-(--surface-chip) tracking-[-.012em] whitespace-nowrap text-(--ink-strong) [font:inherit] [--h:50px] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:bg-(--surface-hover)"
        >
          <img
            className="size-9 rounded-full object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
            alt=""
          />Call Emma
        </button>{" "}
        <button
          data-part="begin"
          type="button"
          className="relative inline-flex items-center justify-center gap-[9px] h-16 py-0 px-8.5 rounded-[32px] border-0 bg-(--action) text-(--on-action) whitespace-nowrap text-[20px]/[inherit] tracking-[-.025em] [--h:50px] [font-weight:inherit] [font-family:inherit] cursor-pointer [transition:transform_.16s_var(--ease-out),background-color_.2s,box-shadow_.2s,color_.2s] active:transform-[scale(.965)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
        >
          Begin
        </button>
      </div>
    </div>
  );
}
