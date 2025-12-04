<template>
  <div class="user-avatar flex items-center space-x-3">
    <!-- 用户头像 -->
    <el-avatar
      :size="40"
      :src="userStore.getUserAvatar"
      :alt="userStore.getUserName"
      class="border-2 border-blue-100"
    />

    <!-- 用户信息 -->
    <div class="user-info md:block flex flex-col">
      <div class="user-name flex items-center justify-center">
        <span class="text-sm font-medium text-gray-800">{{
          userStore.getUserName
        }}</span>
      </div>
      <span class="text-xs text-[#b7b7b7] text-[12px]"
        >ID:{{ userStore.getUserId }}</span
      >
    </div>

    <!-- 下拉图标 -->
    <div class="ml-[10px]">
      <el-icon><ArrowDown class="text-[#b7b7b7]"/></el-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from "@/store/modules/user";
import { ArrowDown } from "@element-plus/icons-vue";
const userStore = useUserStore();
</script>

<script lang="ts">
export default {
  name: "UserAvatar",
};
</script>

<style scoped>
.user-avatar {
  transition: all 0.3s ease;
}

.user-avatar:hover {
  transform: translateY(-1px);
}

.el-avatar {
  transition: all 0.3s ease;
}

.el-avatar:hover {
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}
</style>
