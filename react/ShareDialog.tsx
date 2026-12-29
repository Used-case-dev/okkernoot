// @ts-nocheck
"use client";
/* ShareDialog from Okkernoot, https://okkernoot.dev/lib/#/c/ShareDialog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ShareDialog.css";

export function ShareDialog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var dlg = query(".cf-share"),
      m = query("#shm"),
      cur = null;
    var CH =
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    dlg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-role]");
      if (b) {
        cur = b;
        var r = b.getBoundingClientRect(),
          d = dlg.getBoundingClientRect();
        m.hidden = false;
        m.style.left = Math.min(r.right - d.left - 190, d.width - 198) + "px";
        m.style.top = r.bottom - d.top + 4 + "px";
        m.querySelector(".is-danger").style.display = b.closest(".cf-share-p") ? "" : "none";
        e.stopPropagation();
        return;
      }
      var it = e.target.closest("[data-r]");
      if (it && cur) {
        if (it.dataset.r === "x") {
          var p = cur.closest(".cf-share-p");
          if (p) p.remove();
        } else cur.innerHTML = it.dataset.r + CH;
        m.hidden = true;
        cur = null;
        return;
      }
      if (!m.contains(e.target)) m.hidden = true;
    });
    query("#shb").onclick = function () {
      var i = query("#shi");
      if (!/^\S+@\S+\.\S+$/.test(i.value)) {
        i.focus();
        return;
      }
      document
        .getElementById("shp")
        .insertAdjacentHTML(
          "beforeend",
          '<div class="cf-share-p flex items-center gap-3 min-h-12 [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&&_span]:text-[12px]/[16px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&>:last-child]:flex-none"><span class="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) [&_img]:size-full [&_img]:object-cover [&_img]:block before:size-[34%] before:rounded-full before:absolute before:left-1/2 before:top-[22%] before:transform-[translateX(-50%)] before:bg-[#a9a9b3] before:opacity-80 after:rounded-t-[50%] after:rounded-b-none after:absolute after:left-1/2 after:bottom-[-18%] after:w-[72%] after:h-[52%] after:transform-[translateX(-50%)] after:bg-[#a9a9b3] after:opacity-80 [&_img]:rounded-full"></span><div><b style="color:var(--ink-muted);font-weight:400">' +
            i.value.replace(/</g, "&lt;") +
            '</b><span>Invited, just now</span></div><button data-part=send-again class="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)" type="button">Send again</button></div>',
        );
      i.value = "";
    };
    var l = query("#shl"),
      t = l.innerHTML;
    l.onclick = function () {
      try {
        navigator.clipboard.writeText("https://studionorth.okkernoot.dev/r/january");
      } catch (x) {}
      l.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>Copied';
      setTimeout(function () {
        l.innerHTML = t;
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="ShareDialog" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(540px, 100vh)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", placeItems: "center", padding: "clamp(12px, 5vw, 20px)" }}
      >
        <div
          className="absolute inset-0 bg-[rgba(10,10,11,.18)] backdrop-blur-[2px] animate-[cf-fade_var(--dur-base)_ease_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
        />
        <div
          className="cf-share relative w-[min(480px,100%)] p-6 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] max-[480px]:w-[calc(100%_-_32px)] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
          role="dialog"
          aria-label="Share"
        >
          <div
            className="mx-0 mt-0 mb-1.5 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Share the January schedule
          </div>
          <div className="flex gap-2 mx-0 mt-3 mb-1.5 max-[480px]:flex-wrap">
            <div
              className="cf-affix flex flex-1 items-center h-(--control-height) min-w-0 overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>span]:py-0 [&>span]:text-[14px]/[20px] [&>span]:pr-0 [&>span]:pl-3 [&>span]:font-normal [&>span]:text-(--ink-muted) [&>span]:whitespace-nowrap [&>span]:[font-feature-settings:normal] focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] max-[480px]:[flex-basis:100%] [&[hidden]]:hidden [&>span:last-child]:py-0 [&>span:last-child]:pr-3 [&>span:last-child]:pl-0"
            >
              <input
                className="flex-1 min-w-0 h-full py-0 pr-3 pl-1.5 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-strong) tabular-nums outline-none [font-feature-settings:normal] [.cf-affix>span+&]:pl-1"
                data-part="mail-address"
                type="email"
                placeholder="Mail address"
                aria-label="Mail address"
                id="shi"
              />
              <button
                data-part="can-edit"
                className="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)"
                type="button"
                data-role=""
              >
                Can edit<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <button
              data-part="invite"
              className="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              id="shb"
            >
              Invite
            </button>
          </div>
          <div className="mx-0 mt-2 mb-1" id="shp">
            <div
              className="cf-share-p flex items-center gap-3 min-h-12 [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:text-[12px]/[16px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&>:last-child]:flex-none"
            >
              <span
                className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  className="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                  alt=""
                />
              </span>
              <div>
                <b>Nora de Wit (you)</b>
                <span>nora@studionorth.com</span>
              </div>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ paddingRight: "8px" }}
              >
                Owner
              </span>
            </div>
            <div
              className="cf-share-p flex items-center gap-3 min-h-12 [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:text-[12px]/[16px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&>:last-child]:flex-none"
            >
              <span
                className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  className="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
                  alt=""
                />
              </span>
              <div>
                <b>Joris de Vries</b>
                <span>joris@studionorth.com</span>
              </div>
              <button
                data-part="can-edit"
                className="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)"
                type="button"
                data-role=""
              >
                Can edit<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div
              className="cf-share-p flex items-center gap-3 min-h-12 [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:text-[12px]/[16px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&>:last-child]:flex-none"
            >
              <span
                className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  className="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                  alt=""
                />
              </span>
              <div>
                <b>Lina Bakker</b>
                <span>lina@studionorth.com</span>
              </div>
              <button
                data-part="can-comment"
                className="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)"
                type="button"
                data-role=""
              >
                Can comment<svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div
              className="cf-share-p flex items-center gap-3 min-h-12 [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:text-[12px]/[16px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&>:last-child]:flex-none"
            >
              <span
                className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) before:size-[34%] before:rounded-full before:absolute before:left-1/2 before:top-[22%] before:transform-[translateX(-50%)] before:bg-[#a9a9b3] before:opacity-80 after:rounded-t-[50%] after:rounded-b-none after:absolute after:left-1/2 after:bottom-[-18%] after:w-[72%] after:h-[52%] after:transform-[translateX(-50%)] after:bg-[#a9a9b3] after:opacity-80"
              />
              <div>
                <b style={{ color: "var(--ink-muted)", fontWeight: "400" }}>emma@lightroom.com</b>
                <span>Invited, 2 days ago</span>
              </div>
              <button
                data-part="send-again"
                className="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)"
                type="button"
              >
                Send again
              </button>
            </div>
          </div>
          <div
            className="flex items-center gap-3 mt-2 pt-3 shadow-[0_-1px_0_var(--line)] [&>div>*]:overflow-hidden [&>div>*]:text-ellipsis [&>div>*]:whitespace-nowrap [&>div]:flex-1 [&>div]:min-w-0 [&>:last-child]:flex-none"
          >
            <i className="flex-none grid items-center justify-items-center size-8 text-(--ink-muted)">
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
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </i>
            <div style={{ flex: "1" }}>
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontSize: "14px" }}
              >
                Everyone with the link
              </div>
              <div
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Also without an account
              </div>
            </div>
            <button
              data-part="can-view"
              className="cf-rolebtn inline-flex items-center gap-1 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)"
              type="button"
              data-role=""
            >
              Can view<svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          <div className="flex items-center justify-between mt-5">
            <button
              data-part="copy-link"
              className="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              id="shl"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
                />
              </svg>Copy link
            </button>
            <button
              data-part="ready"
              className="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
            >
              Ready
            </button>
          </div>
          <div
            className="w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            id="shm"
            hidden
            style={{ position: "absolute", width: "190px", zIndex: "30" }}
          >
            <div
              data-part="menu-item"
              className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] [&_svg]:text-(--ink-muted) hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              data-r="Can edit"
            >
              Can edit
            </div>
            <div
              data-part="menu-item"
              className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] [&_svg]:text-(--ink-muted) hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              data-r="Can comment"
            >
              Can comment
            </div>
            <div
              data-part="menu-item"
              className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] [&_svg]:text-(--ink-muted) hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
              data-r="Can view"
            >
              Can view
            </div>
            <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
            <div
              data-part="menu-item"
              className="is-danger flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--danger) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none [&_svg]:text-(--danger)"
              data-r="x"
            >
              Remove access
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
