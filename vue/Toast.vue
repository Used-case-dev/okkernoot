<!-- Toast from Okkernoot, https://okkernoot.dev/lib/#/c/Toast. Text, data and pictures are samples: put in your own. -->
<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

const root = ref(null);
let stop;
onMounted(() => {
  stop = mount(root.value, ({ query }) => {
    query('.cf-toast button').addEventListener('click',function(){this.parentNode.firstChild.data='Task restored';this.remove()});
  });
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <div class="okk" data-okk="Toast" ref="root">
    <div
      style="padding:32px 24px;display:flex;gap:12px;flex-wrap:wrap;width:100%;max-width:320px;margin:0 auto;box-sizing:border-box"
    >
      <div
        class="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
      >Task archived<button
          class="h-7 py-0 px-2 rounded-[4px] border-0 bg-transparent text-[14px]/[20px] font-medium text-(--on-action) opacity-70 cursor-pointer active:scale-97 hover:opacity-100 hover:bg-[rgba(127,127,127,.18)]"
          data-part="undo"
          type="button"
        >Undo</button></div>
      <div
        class="cf-toast inline-flex items-center justify-center gap-3 h-10 py-0 px-4 rounded-(--radius-md) bg-(--action) text-[14px]/[20px] text-(--on-action) font-normal shadow-(--shadow-pop) animate-[cf-toast-in_var(--dur-slow)_var(--ease-out)_backwards] [font-feature-settings:normal] [&:has(button)]:pr-1.5"
        style="animation-delay:.2s"
      >Link copied</div>
    </div>
  </div>
</template>
