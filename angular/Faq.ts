// @ts-nocheck
/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-faq",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Faq" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-20 w-full max-w-260 my-0 mx-auto py-16 px-10 text-[16px]/[28px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[800px]:py-10 max-[800px]:px-5 max-[800px]:gap-8 max-[800px]:grid-cols-[minmax(0,1fr)] motion-reduce:[&_*]:transition-none!"
      id="x-fq"
    >
      <div>
        <h2
          class="mx-0 mt-0 mb-8 font-normal tracking-[-.04em] text-(--ink-strong) text-balance text-[length:clamp(32px,4.8vw,48px)]/[1.08] max-[800px]:mb-5"
        >What people ask before they start</h2>
        <a
          data-part="ask"
          class="x-fq-p flex items-center gap-3 w-fit text-[16px]/[24px] text-inherit no-underline"
          href="#"
        ><img
            class="size-13 rounded-full object-cover transition-[scale] duration-500 ease-(--spring) [.x-fq-p:hover_&]:scale-108"
            src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
            alt=""
          ><span><b class="block text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">Ask Sanne</b>Answers within ten minutes, until six</span></a>
      </div>
      <div
        class="x-fq-l [&>div]:my-0 [&>div]:-mx-5 [&>div]:rounded-[24px] [&>div]:transition-[background-color] [&>div]:duration-350 [&>div]:ease-[ease] [&_button]:py-3 [&_button]:px-5 [&_button]:border-0 [&_button]:text-[20px]/[32px] [&_button]:w-full [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:tracking-[-.02em] [&_button]:text-(--ink-strong) [&_button]:text-left [&_button]:cursor-pointer [&_p]:py-0 [&_p]:px-5 [&_p]:mx-0 [&_p]:overflow-hidden [&_p]:-mt-1 [&_p]:mb-0 [&_p]:max-w-130 [&_p]:text-(--ink) max-[800px]:[&>div]:my-0 max-[800px]:[&&>div]:-mx-2 max-[800px]:[&_button]:py-3 max-[800px]:[&&_button]:px-2 max-[800px]:[&&_button]:text-[16px] max-[800px]:[&_p]:py-0 max-[800px]:[&&_p]:px-2 [&>div>div]:grid [&>div>div]:grid-rows-[0fr] [&>div>div]:transition-[grid-template-rows] [&>div>div]:duration-550 [&>div>div]:ease-(--spring) [&_p]:after:block [&_p]:after:h-5 [&>.on]:bg-(--surface-chip) [&_button:active]:opacity-72 [&_button:focus-visible]:rounded-[24px] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:-2px]"
      ></div>
    </section>
  `,
})
export class Faq {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var l = query("#x-fq .x-fq-l"); [["Can I move my customers over?", "Yes. Send us the list you have now, a photo of a notebook is fine too. We put it in for you and you check it the next day."], ["What if I stop?", "You press stop and it ends that month. Your list stays yours: you download it as one file."], ["Do my customers need an account?", "No. They get a link, pick a time and that is it."], ["Does it work without internet?", "Reading works, changing waits. As soon as you are back online it catches up by itself."], ["Who can see my numbers?", "You and the people you name. We only look when you ask us to, and you see it when we do."]].forEach(function (x, i) { var d = document.createElement("div"); d.innerHTML = '<button data-part=question type="button" aria-expanded="' + !i + '">' + x[0] + "</button><div><p>" + x[1] + "</p></div>"; if (!i) showAs(d, "on", "on", "[.x-fq-l_&.on>div]:grid-rows-[1fr]"); d.firstChild.onclick = function () { var o = !d.classList.contains("on"); [].forEach.call(l.children, function (k) { var y = o && k === d; k.classList.toggle("on", y); k.firstChild.setAttribute("aria-expanded", y); }); }; l.append(d); });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
