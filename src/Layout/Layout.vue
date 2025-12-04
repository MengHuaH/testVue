<template>
  <div class="common-layout">
    <el-container class="h-screen">
      <!-- 侧边栏菜单 -->
      <el-aside
        v-if="!layoutStore.isMobile"
        width="200px"
        class="bg-white shadow-sm !overflow-hidden"
      >
        <div class="p-4 h-[60px]">
          <h1 class="text-xl font-bold text-blue-600 text-center">Closr</h1>
        </div>
        <Menu />
      </el-aside>

      <!-- 主要内容区域 -->
      <el-container>
        <el-header class="bg-white shadow-sm">
          <div
            v-if="!layoutStore.isMobile"
            class="flex items-center justify-end h-full px-6"
          >
            <div class="flex items-center space-x-6">
              <UserAvatar />
            </div>
          </div>
          <div v-else class="flex items-center justify-between h-full px-6">
            <div class="flex items-center space-x-6 w-[70px]">
              <Menu />
            </div>
            <div>Become a creator</div>
            <div class="flex items-center space-x-6 w-[70px] justify-end">
              <el-button type="primary" size="small" @click="drawer = true">
                preview
              </el-button>
            </div>
          </div>
        </el-header>

        <el-main
          v-if="!layoutStore.isMobile"
          class="bg-gray-50 bg-[#f9f9f9] rounded-[10px_10px_0_0] mx-[10px]"
        >
          <div class="w-full flex justify-center">
            <div class="w-[80%] min-w-[600px]">
              <Breadcrumb v-if="!layoutStore.isMobile" />
              <slot></slot>
            </div>
          </div>
        </el-main>
        <el-main v-else>
          <div class="w-full flex justify-center">
            <div class="w-[80%] min-w-[335px]">
              <slot></slot>
            </div>
          </div>
        </el-main>
        <el-drawer
          v-model="drawer"
          direction="btt"
          :with-header="false"
          size="50%"
          body-class="w-full !p-[0px]"
          class="rounded-[12px_12px_0_0] w-full"
          resizable
        >
          <UserInfo />
        </el-drawer>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import Menu from "./Menu.vue";
import Breadcrumb from "./Breadcrumb.vue";
import UserAvatar from "./UserAvatar.vue";
import { watch } from "vue";
import { useLayoutStore } from "../store/modules/layout";
import UserInfo from "../viewComponents/Home/UserInfo.vue";

const layoutStore = useLayoutStore();

const route = useRoute();
const isMobileMenuOpen = ref(true);
const drawer = ref(false);

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false;
  }
);
</script>

<script lang="ts">
export default {
  name: "Layout",
};
</script>

<style scoped>
/* 自定义样式 */
.router-link-active {
  color: #2563eb;
  background-color: #eff6ff;
}

/* 平滑过渡效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
