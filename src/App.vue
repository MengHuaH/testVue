<template>
  <Layout>
    <router-view />
  </Layout>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import Layout from "./Layout/Layout.vue";
import { useLayoutStore } from "./store/modules/layout";

const layoutStore = useLayoutStore();

// 窗口大小变化处理函数
const handleResize = () => {
  layoutStore.updateScreenSize(window.innerWidth, window.innerHeight);
};

// 防抖函数，避免频繁触发
const debounce = (func: Function, wait: number) => {
  let timeout: ReturnType<typeof setTimeout>;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const debouncedResize = debounce(handleResize, 100);

onMounted(() => {
  // 初始化屏幕尺寸
  layoutStore.initScreenSize();

  // 添加窗口大小变化监听器
  window.addEventListener("resize", debouncedResize);
});

onUnmounted(() => {
  // 移除监听器
  window.removeEventListener("resize", debouncedResize);
});
</script>

<style scoped></style>
