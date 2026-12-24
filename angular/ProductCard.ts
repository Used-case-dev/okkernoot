// @ts-nocheck
/* ProductCard from Okkernoot, https://okkernoot.dev/lib/#/c/ProductCard. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-product-card",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ProductCard" },
  styleUrls: ["./okkernoot.css", "./ProductCard.css"],
  template: `
    <div
      class="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_img]:block"
    >
      <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-y-6.5 gap-x-4" id="pc"></div>
    </div>
  `,
})
export class ProductCard {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          ["headphones", "Calm headphones", "$229", "30 hours on one charge", ["#d8cdbd", "#1c1c1e", "#8a8f98"], "New"],
          ["chair", "Oak lounge chair", "$749", "Linen, washable cover", ["#d9cfbf", "#5b4636"]],
          ["backpack", "Field backpack", "$149", "Fits a 16 inch laptop", ["#3b4234", "#1c1c1e", "#a08a68"], "Was $189"],
          ["sneaker", "Runner Air", "$139", "240 grams a shoe", ["#f1f1f1", "#1c1c1e"]],
        ],
        g = query("#pc");
      g.innerHTML = D.map(function (d, i) {
        return (
          '<article class="cf-pcs2 relative [&_small]:py-0 [&_small]:px-0.5 [&_small]:text-[14px]/[20px] [&_small]:block [&_small]:font-normal [&:hover_img]:scale-104"><div class="cf-pcs2-i relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#ececee] [&_img]:size-full [&_img]:object-cover [&_img]:transition-[scale] [&_img]:duration-1100 [&_img]:ease-(--ease-out) [&>span]:py-1 [&>span]:px-2.5 [&>span]:rounded-full [&>span]:text-[12.5px]/[16px] [&>span]:absolute [&>span]:left-3 [&>span]:top-3 [&>span]:bg-[rgba(255,255,255,.88)] [&>span]:font-medium [&>span]:text-[#0a0a0b] [&_button]:p-0 [&_button]:size-11 [&_button]:rounded-full [&_button]:border-0 [&_button]:absolute [&_button]:right-3 [&_button]:bottom-3 [&_button]:bg-white [&_button]:text-[#0a0a0b] [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_button]:shadow-[0_6px_16px_-6px_rgba(10,10,11,.35)] [&_button]:[transition:background-color_.3s,color_.3s,scale_.4s_var(--spring)] [&_button_svg]:[grid-area:1_/_1] [&_button_svg]:[transition:opacity_.2s,scale_.5s_var(--spring)] [&_button:active]:scale-88 [&&_button.is-in]:bg-[#0a0a0b] [&_button.is-in]:text-white [&_button_svg:last-child]:opacity-0 [&_button_svg:last-child]:scale-30"><img src="https://okkernoot.dev/lib/media/products/' +
          d[0] +
          '.jpg" alt="' +
          d[1] +
          '">' +
          (d[5] ? "<span>" + d[5] + "</span>" : "") +
          '<button data-part=put type="button" aria-label="Put ' +
          d[1] +
          ' in the bag"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg></button></div><div class="cf-pcs2-t flex justify-between gap-2.5 px-0.5 pt-3 pb-0 text-[15px]/[21px] font-medium text-(--ink-strong)"><span>' +
          d[1] +
          "</span><span>" +
          d[2] +
          "</span></div><small>" +
          d[3] +
          '</small><div class="cf-pcs2-c flex gap-1.5 px-0.5 pt-[9px] pb-0 [&_button]:p-0 [&&_button]:size-4.5 [&_button]:rounded-full [&_button]:border-0 [&&_button]:[background:var(--c)] [&&_button]:shadow-[inset_0_0_0_1px_rgba(10,10,11,.12)] [&_button]:cursor-pointer [&_button]:[outline-offset:2px] [&_button[aria-checked=true]]:[outline:1px_solid_var(--ink-strong)]" role="radiogroup" aria-label="Color">' +
          d[4]
            .map(function (c, k) {
              return (
                '<button data-part=color type="button" role="radio" aria-checked="' +
                (k === 0) +
                '" aria-label="Color ' +
                (k + 1) +
                '" style="--c:' +
                c +
                '"></button>'
              );
            })
            .join("") +
          "</div></article>"
        );
      }).join("");
      var n = 0;
      g.addEventListener("click", function (e) {
        var b = e.target.closest(".cf-pcs2-i button"),
          c = e.target.closest(".cf-pcs2-c button");
        if (b && !b.classList.contains("is-in")) {
          b.classList.add("is-in");
          n++;
          setTimeout(function () {
            b.classList.remove("is-in");
          }, 1600);
        }
        if (c)
          [].forEach.call(c.parentNode.children, function (x) {
            x.setAttribute("aria-checked", x === c);
          });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
