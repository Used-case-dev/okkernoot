// @ts-nocheck
"use client";
/* Team from Okkernoot, https://okkernoot.dev/lib/#/c/Team. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Team.css";

export function Team() {
  return (
    <div className="okk" data-okk="Team">
      <div
        style={{ padding: "16px 28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          <input
            data-part="mail-address"
            className="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
            placeholder="Mail address"
          />
          <button
            data-part="invite"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            data-do="busy:Invited"
          >
            Invite
          </button>
        </div>
        <button
          data-part="team-login"
          className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          style={{ marginBottom: "10px" }}
          data-do="busy:3 people found"
        >
          <svg
            className="cf-logo block"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
            />
          </svg>Team from Google Workspace
        </button>
        <div>
          <div className="cf-item flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 [&[hidden]]:hidden">
            <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Nora
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                nora@studionorth.com
              </div>
            </div>
            <button
              data-part="role"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2.5 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Owner<svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
          <div
            className="cf-item flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
          >
            <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                alt=""
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Mila de Vries
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                mila@example.com
              </div>
            </div>
            <button
              data-part="role"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2.5 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Admin<svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
          <div
            className="cf-item flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
          >
            <span
              className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) before:size-[34%] before:rounded-full before:absolute before:left-1/2 before:top-[22%] before:transform-[translateX(-50%)] before:bg-[#a9a9b3] before:opacity-80 after:rounded-t-[50%] after:rounded-b-none after:absolute after:left-1/2 after:bottom-[-18%] after:w-[72%] after:h-[52%] after:transform-[translateX(-50%)] after:bg-[#a9a9b3] after:opacity-80"
            />
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Invited
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                sam@example.com
              </div>
            </div>
            <button
              data-part="role"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2.5 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Member<svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
