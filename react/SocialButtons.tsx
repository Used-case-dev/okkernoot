// @ts-nocheck
"use client";
/* SocialButtons from Okkernoot, https://okkernoot.dev/lib/#/c/SocialButtons. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./SocialButtons.css";

export function SocialButtons() {
  return (
    <div className="okk" data-okk="SocialButtons">
      <div
        className="x-so grid grid-cols-[300px_auto] justify-center items-center gap-y-6.5 gap-x-16 py-8.5 px-5 max-[700px]:grid-cols-[minmax(0,320px)]"
      >
        <div className="grid gap-2">
          <button
            className="flex items-center justify-center gap-[11px] h-12.5 py-0 px-5 rounded-[16px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
            data-part="continue-with-google"
            type="button"
            data-do="toast:Google opens"
          >
            <img
              className="size-[19px] object-contain"
              src="https://okkernoot.dev/lib/media/brands/google-color.svg"
              alt=""
            />Continue with Google
          </button>{" "}
          <button
            data-part="continue-with-apple"
            type="button"
            className="flex items-center justify-center gap-[11px] h-12.5 py-0 px-5 rounded-[16px] border-0 bg-[#0a0a0b] text-[15.5px]/[20px] font-medium tracking-[-.01em] text-white cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] hover:bg-[#2c2c31]"
            data-do="toast:Apple opens"
          >
            <img
              className="size-[19px] object-contain [filter:invert(1)]"
              src="https://okkernoot.dev/lib/media/brands/apple.svg"
              alt=""
            />Continue with Apple
          </button>{" "}
          <button
            data-part="continue-with-github"
            type="button"
            className="flex items-center justify-center gap-[11px] h-12.5 py-0 px-5 rounded-[16px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
            data-do="toast:GitHub opens"
          >
            <img
              className="size-[19px] object-contain [[data-theme=dark]_&]:[filter:invert(1)]"
              src="https://okkernoot.dev/lib/media/brands/github.svg"
              alt=""
            />Continue with GitHub
          </button>{" "}
          <button
            className="flex items-center justify-center gap-[11px] h-12.5 py-0 px-5 rounded-[16px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
            data-part="use-passkey"
            type="button"
            data-do="toast:Your passkey opens"
          >
            <svg
              className="ok-key"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="15.5"
                r="4"
                className="w origin-[12px_12px] [button:hover_&]:animate-[ok-w_0.7s_cubic-bezier(.4,0,.2,1)_both] motion-reduce:animate-none!"
                style={{ transformOrigin: "8px 15.500px" }}
              />
              <path
                d="M11 12.5 19.5 4M16 7.5l3 3"
                className="w origin-[12px_12px] [button:hover_&]:animate-[ok-w_0.7s_cubic-bezier(.4,0,.2,1)_both] motion-reduce:animate-none!"
                style={{ transformOrigin: "8px 15.500px" }}
              />
            </svg>Use a passkey
          </button>
        </div>
        <div className="grid grid-cols-[repeat(3,58px)] gap-2 max-[700px]:grid-cols-[repeat(3,1fr)]">
          <button
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            data-part="google"
            type="button"
            aria-label="Google"
            data-tip="Google"
          >
            <img
              className="size-5.5 object-contain"
              src="https://okkernoot.dev/lib/media/brands/google-color.svg"
              alt=""
            />
          </button>{" "}
          <button
            data-part="apple"
            type="button"
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            aria-label="Apple"
            data-tip="Apple"
          >
            <img
              className="size-5.5 object-contain [[data-theme=dark]_&]:[filter:invert(1)]"
              src="https://okkernoot.dev/lib/media/brands/apple.svg"
              alt=""
            />
          </button>{" "}
          <button
            data-part="github"
            type="button"
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            aria-label="GitHub"
            data-tip="GitHub"
          >
            <img
              className="size-5.5 object-contain [[data-theme=dark]_&]:[filter:invert(1)]"
              src="https://okkernoot.dev/lib/media/brands/github.svg"
              alt=""
            />
          </button>{" "}
          <button
            data-part="x"
            type="button"
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            aria-label="X"
            data-tip="X"
          >
            <img
              className="size-5.5 object-contain [[data-theme=dark]_&]:[filter:invert(1)]"
              src="https://okkernoot.dev/lib/media/brands/x.svg"
              alt=""
            />
          </button>{" "}
          <button
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            data-part="slack"
            type="button"
            aria-label="Slack"
            data-tip="Slack"
          >
            <img
              className="size-5.5 object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
              alt=""
            />
          </button>{" "}
          <button
            className="flex items-center justify-center gap-[11px] size-14.5 p-0 rounded-[20px] border-0 bg-(--surface-chip) text-[15.5px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) cursor-pointer [transition:background-color_.2s,transform_.16s] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.97)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] max-[700px]:w-full"
            data-part="email"
            type="button"
            aria-label="Email"
            data-tip="Email"
          >
            <svg
              className="ok-mail"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <rect
                className="origin-[12px_12px] motion-reduce:animate-none!"
                x="3.5"
                y="5"
                width="17"
                height="14"
                rx="2.8"
              />
              <path
                d="M4 7.5l8 6 8-6"
                className="o origin-[12px_12px] [button:hover_&]:animate-[ok-o_0.6s_cubic-bezier(.4,0,.2,1)_both] motion-reduce:animate-none!"
                style={{ "--m": "0 2px" }}
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
