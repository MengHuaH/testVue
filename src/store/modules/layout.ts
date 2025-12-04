import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export interface LayoutState {
  screenWidth: number;
  screenHeight: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

export const useLayoutStore = defineStore('layout', () => {
  // 状态
  const screenWidth = ref<number>(0);
  const screenHeight = ref<number>(0);

  // 计算属性
  const isMobile = computed(() => screenWidth.value < 768);
  const isTablet = computed(() => screenWidth.value >= 768 && screenWidth.value < 1024);
  const isDesktop = computed(() => screenWidth.value >= 1024);

  // 断点常量
  const breakpoints = {
    mobile: 768,
    tablet: 1024,
    desktop: 1024
  };

  // 动作
  const updateScreenSize = (width: number, height: number) => {
    screenWidth.value = width;
    screenHeight.value = height;
  };

  const getCurrentBreakpoint = computed(() => {
    if (isMobile.value) return 'mobile';
    if (isTablet.value) return 'tablet';
    return 'desktop';
  });

  // 初始化屏幕尺寸
  const initScreenSize = () => {
    if (typeof window !== 'undefined') {
      updateScreenSize(window.innerWidth, window.innerHeight);
    }
  };

  return {
    // 状态
    screenWidth,
    screenHeight,
    
    // 计算属性
    isMobile,
    isTablet,
    isDesktop,
    getCurrentBreakpoint,
    
    // 动作
    updateScreenSize,
    initScreenSize,
    
    // 常量
    breakpoints
  };
});