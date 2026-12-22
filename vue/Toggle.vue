<!-- Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own. -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

const root = ref(null);
let stop;
onMounted(() => {
  stop = mount(root.value, ({ queryAll }) => {
    queryAll(".cf-toggle").forEach(function (t) {
      t.addEventListener("click", function () {
        t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
      });
    });
  });
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <div class="okk" ref="root">
    <div
      class="flex flex-wrap items-center gap-(--space-2) p-(--space-6)"
      style="gap: 16px; width: 100%; max-width: 200px; margin: 0 auto; box-sizing: border-box"
    >
      <button
        class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
        role="switch"
        aria-checked="true"
        aria-label="Notifications"
      ></button>
      <button
        class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]"
        role="switch"
        aria-checked="false"
        aria-label="Sound"
      ></button>
    </div>
  </div>
</template>
