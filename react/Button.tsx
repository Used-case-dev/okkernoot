// @ts-nocheck
"use client";
/* Button from Okkernoot, https://okkernoot.dev/lib/#/c/Button. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Button.css";

export function Button() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#bt");
    w.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if ("busy" in b.dataset) {
        var t = b.textContent;
        b.classList.add("is-busy");
        b.insertAdjacentHTML("beforeend", '<span class="cf-spin size-3.5 rounded-full border-[length:1.5px] border-solid border-t-current border-r-transparent border-b-current border-l-current animate-[cf-spin_.7s_linear_infinite] [.cf-b.is-busy_&]:absolute [.cf-b.is-busy_&]:text-(--on-action)"></span>');
        setTimeout(function () {
          b.classList.remove("is-busy");
          b.textContent = "Sent";
          setTimeout(function () {
            b.textContent = t;
          }, 1500);
        }, 1400);
      } else if ("copy" in b.dataset) {
        var s = b.querySelector("span"),
          v = b.querySelector("svg"),
          o = v.outerHTML;
        s.textContent = "Copied";
        v.outerHTML =
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>';
        setTimeout(function () {
          s.textContent = "Copy link";
          b.querySelector("svg").outerHTML = o;
        }, 1500);
      } else if ("sure" in b.dataset) {
        if (b.dataset.sure) {
          b.dataset.sure = "";
          b.textContent = "Delete account";
          ContentFirst.toast("Account deleted", "Undo", function () {});
        } else {
          b.dataset.sure = "1";
          b.textContent = "Yes, delete it";
          setTimeout(function () {
            if (b.dataset.sure) {
              b.dataset.sure = "";
              b.textContent = "Delete account";
            }
          }, 2600);
        }
      } else ContentFirst.toast(b.textContent.trim() || b.getAttribute("aria-label"));
    });
  }), []);
  return (
    <div className="okk" data-okk="Button" ref={root}>
      <div
        className="grid gap-8.5 w-[min(860px,100%)] my-0 mx-auto py-9 px-6 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="bt"
      >
        <div
          className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
        >
          Weight{" "}<div className="flex flex-wrap items-center gap-3">
            <button
              data-part="save-changes"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Save changes
            </button>
            <button
              data-part="preview"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Preview
            </button>
            <button
              data-part="share"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] shadow-[inset_0_0_0_1px_var(--line)] active:scale-97 hover:shadow-[inset_0_0_0_1px_var(--ink-strong)] disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Share
            </button>
            <button
              data-part="cancel"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-2 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
        <div
          className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
        >
          Size{" "}<div className="flex flex-wrap items-center gap-3">
            <button
              data-part="add"
              className="cf-b relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-(--action) font-medium whitespace-nowrap text-(--on-action) text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Add
            </button>
            <button
              data-part="add-client"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Add client
            </button>
            <button
              data-part="add-first-client"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-14 py-0 px-7.5 rounded-full border-0 bg-(--action) font-medium whitespace-nowrap text-(--on-action) text-[17px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Add your first client
            </button>
          </div>
        </div>
        <div
          className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
        >
          With an icon{" "}<div className="flex flex-wrap items-center gap-3">
            <button
              data-part="new-booking"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>New booking
            </button>
            <button
              data-part="continue"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
            >
              Continue<svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button
              data-part="share"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] size-11.5 p-0 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              aria-label="Share"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 14V4M8.5 7 12 3.5 15.5 7M7 11H6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1"
                />
              </svg>
            </button>
            <button
              data-part="like"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] size-11.5 p-0 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] shadow-[inset_0_0_0_1px_var(--line)] active:scale-97 hover:shadow-[inset_0_0_0_1px_var(--ink-strong)] disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              aria-label="Like"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
                />
              </svg>
            </button>
          </div>
        </div>
        <div
          className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
        >
          State{" "}<div className="flex flex-wrap items-center gap-3">
            <button
              data-part="send-invoice"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              data-busy=""
            >
              Send invoice
            </button>
            <button
              data-part="copy-link"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              data-copy=""
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
              <span>Copy link</span>
            </button>
            <button
              data-part="sold-out"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              disabled
            >
              Sold out
            </button>
          </div>
        </div>
        <div
          className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-y-3.5 gap-x-6 max-[560px]:grid-cols-[1fr]"
        >
          Cannot be undone{" "}<div className="flex flex-wrap items-center gap-3">
            <button
              data-part="delete-account"
              className="cf-b relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 text-[15px]/[20px] font-medium whitespace-nowrap text-white cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [background:var(--danger-fill,var(--danger))] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none active:[transition-duration:.09s] [&.is-busy]:text-transparent!"
              type="button"
              data-sure=""
            >
              Delete account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
