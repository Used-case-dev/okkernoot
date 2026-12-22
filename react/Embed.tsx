// @ts-nocheck
"use client";
/* Embed from Okkernoot, https://okkernoot.dev/lib/#/c/Embed. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Embed() {
  return (
    <div className="okk">
      <div
        style={{ padding: "16px 24px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div>
          <div
            className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 [&[hidden]]:hidden"
            style={{ minHeight: "48px", cursor: "pointer" }}
          >
            <svg
              className="block text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontWeight: "400" }}
              >
                Google Drive
              </div>
            </div>
            <span
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Embed
            </span>
          </div>
          <div
            className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
            style={{ minHeight: "48px", cursor: "pointer" }}
          >
            <svg
              className="block text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontWeight: "400" }}
              >
                Figma
              </div>
            </div>
            <span
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Embed
            </span>
          </div>
          <div
            className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
            style={{ minHeight: "48px", cursor: "pointer" }}
          >
            <svg
              className="block text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontWeight: "400" }}
              >
                GitHub
              </div>
            </div>
            <span
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Embed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
