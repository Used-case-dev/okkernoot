// @ts-nocheck
"use client";
/* Avatars from Okkernoot, https://okkernoot.dev/lib/#/c/Avatars. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Avatars() {
  return (
    <div className="okk" data-okk="Avatars">
      <div className="grid gap-8 p-7">
        <section
          className="grid grid-cols-[170px_minmax(0,1fr)] items-start gap-5 max-[760px]:gap-3 max-[760px]:grid-cols-[minmax(0,1fr)]"
        >
          <h3
            className="mx-0 mt-1 mb-0 text-[17px]/[23px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Green<span className="block text-[13.5px]/[20px] font-normal tracking-normal text-(--ink-muted)">close, from the front</span>
          </h3>
          <div className="grid grid-cols-4 gap-3 max-[760px]:gap-2">
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/green/1.webp"
              alt="Man with cropped hair, in green"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/green/2.webp"
              alt="Woman with a round afro, in green"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/green/3.webp"
              alt="Man with a beard, in green"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/green/4.webp"
              alt="Woman with a fringe, in green"
            />
          </div>
        </section>
        <section
          className="grid grid-cols-[170px_minmax(0,1fr)] items-start gap-5 max-[760px]:gap-3 max-[760px]:grid-cols-[minmax(0,1fr)]"
        >
          <h3
            className="mx-0 mt-1 mb-0 text-[17px]/[23px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Purple<span className="block text-[13.5px]/[20px] font-normal tracking-normal text-(--ink-muted)">without a face</span>
          </h3>
          <div className="grid grid-cols-4 gap-3 max-[760px]:gap-2">
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/purple/1.webp"
              alt="Man with a beard and no face, in purple"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/purple/2.webp"
              alt="Woman with an afro and no face, in purple"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/purple/3.webp"
              alt="Man in a hoodie with no face, in purple"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/purple/4.webp"
              alt="Woman with a bun and no face, in purple"
            />
          </div>
        </section>
        <section
          className="grid grid-cols-[170px_minmax(0,1fr)] items-start gap-5 max-[760px]:gap-3 max-[760px]:grid-cols-[minmax(0,1fr)]"
        >
          <h3
            className="mx-0 mt-1 mb-0 text-[17px]/[23px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Black and red<span className="block text-[13.5px]/[20px] font-normal tracking-normal text-(--ink-muted)">only an edge of light</span>
          </h3>
          <div className="grid grid-cols-4 gap-3 max-[760px]:gap-2">
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/noir/1.webp"
              alt="Woman from the side in the dark, white shirt"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/noir/2.webp"
              alt="Man with a beanie in the dark, white shirt"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/noir/3.webp"
              alt="Woman from the front in the dark, white shirt"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/noir/4.webp"
              alt="Man with glasses in the dark, white shirt"
            />
          </div>
        </section>
        <section
          className="grid grid-cols-[170px_minmax(0,1fr)] items-start gap-5 max-[760px]:gap-3 max-[760px]:grid-cols-[minmax(0,1fr)]"
        >
          <h3
            className="mx-0 mt-1 mb-0 text-[17px]/[23px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            Blurred<span className="block text-[13.5px]/[20px] font-normal tracking-normal text-(--ink-muted)">hard to recognise</span>
          </h3>
          <div className="grid grid-cols-4 gap-3 max-[760px]:gap-2">
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/blur/1.webp"
              alt="Blurred woman with a bun, from the side"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/blur/2.webp"
              alt="Blurred man with a beard, from the side"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/blur/3.webp"
              alt="Blurred woman with glasses"
            />{" "}
            <img
              className="block w-full aspect-square rounded-[22px] object-cover max-[760px]:rounded-[16px]"
              src="https://okkernoot.dev/lib/media/avatars/blur/4.webp"
              alt="Blurred man in a dark coat, from the side"
            />
          </div>
        </section>
        <section
          className="grid grid-cols-[170px_minmax(0,1fr)] items-start gap-5 max-[760px]:gap-3 max-[760px]:grid-cols-[minmax(0,1fr)]"
        >
          <h3
            className="mx-0 mt-1 mb-0 text-[17px]/[23px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          >
            In an app
          </h3>
          <div
            className="grid grid-cols-4 items-center gap-3 max-[760px]:gap-3.5 max-[760px]:grid-cols-[1fr_1fr]"
          >
            <span
              className="grid grid-cols-[40px_1fr] items-center gap-x-2.5 text-[14px]/[19px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              <span
                className="relative inline-grid flex-none row-span-2 items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
                style={{ "--s": "40px" }}
              >
                <img
                  className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                  src="https://okkernoot.dev/lib/media/avatars/green/2.webp"
                  alt=""
                />
              </span>Amara<small className="text-[12.5px]/[17px] font-normal text-(--ink-muted)">Owner</small>
            </span>{" "}
            <span
              className="grid grid-cols-[40px_1fr] items-center gap-x-2.5 text-[14px]/[19px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              <span
                className="relative inline-grid flex-none row-span-2 items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
                style={{ "--s": "40px" }}
              >
                <img
                  className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                  src="https://okkernoot.dev/lib/media/avatars/purple/3.webp"
                  alt=""
                />
              </span>Guest 14<small className="text-[12.5px]/[17px] font-normal text-(--ink-muted)">No account</small>
            </span>{" "}
            <span
              className="grid grid-cols-[40px_1fr] items-center gap-x-2.5 text-[14px]/[19px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              <span
                className="relative inline-grid flex-none row-span-2 items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
                style={{ "--s": "40px" }}
              >
                <img
                  className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                  src="https://okkernoot.dev/lib/media/avatars/noir/2.webp"
                  alt=""
                />
              </span>Bram<small className="text-[12.5px]/[17px] font-normal text-(--ink-muted)">Admin</small>
            </span>{" "}
            <span
              className="grid grid-cols-[40px_1fr] items-center gap-x-2.5 text-[14px]/[19px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              <span
                className="relative inline-grid flex-none row-span-2 items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
                style={{ "--s": "40px" }}
              >
                <img
                  className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                  src="https://okkernoot.dev/lib/media/avatars/blur/3.webp"
                  alt=""
                />
              </span>Anonymous<small className="text-[12.5px]/[17px] font-normal text-(--ink-muted)">Left a review</small>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
