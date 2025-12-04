<template>
  <div class="flex flex-col justify-start md:flex-row" :key="index">
    <div class="title flex items-center">
      <div
        class="font-bold text-[13px] h-[20px] w-[20px] border border-[#b7b7b7] text-center rounded-full flex items-center justify-center"
      >
        {{ index }}
      </div>
      <span class="text-[16px] ml-[10px] font-bold">{{ title }}</span>
    </div>

    <div
      v-if="showLifeBorder"
      class="border-dashed border-l border-t-0 border-r-0 border-b-0 border-[#b7b7b7] ml-[10px] pl-[20px] py-[20px]"
    >
      <slot></slot>
    </div>
    <div v-else class="border-none ml-[10px] pl-[10px] py-[20px]">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  index: {
    type: Number,
    default: () => [],
  },
  title: {
    type: String,
    default: () => [],
  },
  showLifeBorder: {
    type: Boolean,
    default: () => [],
  },
});
</script>

<script lang="ts">
export default {
  name: "StepList", // 修复拼写错误：SetpList → StepList
};
</script>

<style scoped>
/* 可选：优化虚线边框的显示效果 */
.border-l-dashed {
  border-style: dashed;
}
</style>
