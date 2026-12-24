// @ts-nocheck
"use client";
/* Checkbox from Okkernoot, https://okkernoot.dev/lib/#/c/Checkbox. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Checkbox.css";

export function Checkbox() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var a = query("#cka"),
      g = query("#ckg").querySelectorAll("input");
    function sync() {
      var n = [].filter.call(g, function (x) {
        return x.checked;
      }).length;
      a.checked = n === g.length;
      a.indeterminate = n > 0 && n < g.length;
    }
    a.addEventListener("change", function () {
      g.forEach(function (x) {
        x.checked = a.checked;
      });
      sync();
    });
    g.forEach(function (x) {
      x.addEventListener("change", sync);
    });
    sync();
  }), []);
  return (
    <div className="okk" data-okk="Checkbox" ref={root}>
      <div
        style={{ padding: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "40px", width: "100%", maxWidth: "585px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div>
          <div
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ marginBottom: "14px" }}
          >
            Mail me about
          </div>
          <div className="flex flex-col gap-2.5">
            <label
              className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="checkbox" id="cka" />All
            </label>
            <div className="flex flex-col gap-2.5 pl-6.5" id="ckg">
              <label
                className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
              >
                <input data-part="option" type="checkbox" defaultChecked />A new comment
              </label>
              <label
                className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
              >
                <input data-part="option" type="checkbox" defaultChecked />A task for me
              </label>
              <label
                className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
              >
                <input data-part="option" type="checkbox" />The weekly overview
              </label>
              <label
                className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
              >
                <input data-part="option" type="checkbox" />Product news
              </label>
            </div>
          </div>
        </div>
        <div>
          <div
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ marginBottom: "14px" }}
          >
            Who sees this project
          </div>
          <div className="flex flex-col gap-2.5" role="radiogroup">
            <label
              className="cf-check flex items-start gap-2.5 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal] cursor-pointer [&_input]:mx-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:mb-0 [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:mt-0.5 [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="radio" name="access" defaultChecked />
              <div>
                <b className="block text-[14px]/[20px] font-medium text-(--ink-strong)">Only you</b>
                <span className="text-[13px]/[18px] font-normal text-(--ink-muted)">Nobody else sees it.</span>
              </div>
            </label>
            <label
              className="cf-check flex items-start gap-2.5 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal] cursor-pointer [&_input]:mx-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:mb-0 [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:mt-0.5 [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="radio" name="access" />
              <div>
                <b className="block text-[14px]/[20px] font-medium text-(--ink-strong)">Your team</b>
                <span className="text-[13px]/[18px] font-normal text-(--ink-muted)">Everyone at Studio North.</span>
              </div>
            </label>
            <label
              className="cf-check flex items-start gap-2.5 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal] cursor-pointer [&_input]:mx-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:mb-0 [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:mt-0.5 [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="option" type="radio" name="access" />
              <div>
                <b className="block text-[14px]/[20px] font-medium text-(--ink-strong)">Everyone with the link</b>
                <span className="text-[13px]/[18px] font-normal text-(--ink-muted)">Also without an account.</span>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
