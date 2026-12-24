// @ts-nocheck
"use client";
/* ReviewScore from Okkernoot, https://okkernoot.dev/lib/#/c/ReviewScore. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function ReviewScore() {
  return (
    <div className="okk" data-okk="ReviewScore">
      <section className="w-full max-w-190 my-0 mx-auto px-7 pt-8.5 pb-9.5">
        <div className="flex items-center justify-center gap-1">
          <img
            className="size-23 object-contain"
            src="https://okkernoot.dev/lib/media/emoji3d/realistic/medal.webp"
            alt=""
          />
          <b
            className="text-[84px]/[92px] font-light tracking-[-.042em] tabular-nums text-(--ink-strong) [font-feature-settings:normal]"
          >
            4.92
          </b>
        </div>
        <p
          className="max-w-90 mx-auto mt-1.5 mb-0 text-[15px]/[22px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          A favorite of guests, from 214 reviews in the last twelve months.
        </p>
        <div
          className="grid grid-cols-3 gap-y-4.5 gap-x-8.5 mx-0 mt-8.5 mb-9 max-[760px]:grid-cols-[1fr_1fr] max-[760px]:gap-y-4 max-[760px]:gap-x-5.5"
        >
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "98", "--i": "0" }}
          >
            <span>Clean</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">4.9</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "98", "--i": "1" }}
          >
            <span>As described</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">4.9</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "100", "--i": "2" }}
          >
            <span>Checking in</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">5.0</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "98", "--i": "3" }}
          >
            <span>Contact</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">4.9</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "94", "--i": "4" }}
          >
            <span>Location</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">4.7</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
          <div
            className="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
            style={{ "--v": "96", "--i": "5" }}
          >
            <span>Value</span>
            <b className="font-medium tabular-nums text-(--ink-strong)">4.8</b>
            <i
              className="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-[1fr_1fr] gap-y-7 gap-x-8.5 max-[760px]:grid-cols-[1fr]">
          <figure className="m-0">
            <blockquote
              className="mx-0 mt-0 mb-3 text-[15px]/[23px] font-normal text-(--ink) [font-feature-settings:normal]"
            >
              The house is quiet at night and the bakery around the corner opens at seven. We cooked every evening, the kitchen has everything.
            </blockquote>
            <figcaption
              className="flex items-center gap-2.5 text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              <img
                className="size-9 rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
              <span><b className="block text-[14px]/[19px] font-medium text-(--ink-strong)">Emma</b>Stayed four nights in October</span>
            </figcaption>
          </figure>
          <figure className="m-0">
            <blockquote
              className="mx-0 mt-0 mb-3 text-[15px]/[23px] font-normal text-(--ink) [font-feature-settings:normal]"
            >
              Lina left a note with the bus times and two places to eat. Both were good. The stairs are steep, so pack light.
            </blockquote>
            <figcaption
              className="flex items-center gap-2.5 text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              <img
                className="size-9 rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
                alt=""
              />
              <span><b className="block text-[14px]/[19px] font-medium text-(--ink-strong)">David</b>Stayed a week in September</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
