<template>
  <div class="bg-[#fff] p-[20px] rounded-[10px] shadow-sm">
    <div class="title font-[900] text-[20px] mb-[20px]">
      <slot name="title">{{ title }}</slot>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: () => [],
  },
});
</script>

<script lang="ts">
export default {
  name: "Card",
};
</script>
