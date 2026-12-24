// @ts-nocheck
"use client";
/* Menu from Okkernoot, https://okkernoot.dev/lib/#/c/Menu. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Menu() {
  return (
    <div className="okk" data-okk="Menu">
      <div
        style={{ padding: "20px 24px", width: "100%", maxWidth: "288px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
        >
          <div
            data-part="menu-item"
            className="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          >
            <svg
              className="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
            </svg>Rename<span
              className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >
              R
            </span>
          </div>
          <div
            data-part="menu-item"
            className="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) bg-(--surface-hover) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          >
            <svg
              className="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>Duplicate<span
              className="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >
              ⌘D
            </span>
          </div>
          <div
            data-part="menu-item"
            className="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          >
            <svg
              className="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
            </svg>Share
          </div>
          <div
            data-part="menu-item"
            className="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          >
            <svg
              className="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>Move to
          </div>
          <hr className="h-px my-1.5 mx-1 border-0 [background:var(--line)]" />
          <div
            data-part="menu-item"
            className="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--danger) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          >
            <svg
              className="text-(--danger)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
            </svg>Delete
          </div>
        </div>
      </div>
    </div>
  );
}
