<template>
  <el-menu
    v-if="!layoutStore.isMobile"
    active-text-color="#ffd04b"
    :default-active="currentRoute"
    router
  >
    <el-menu-item index="/">
      <el-icon><House /></el-icon>
      <span>Home</span>
    </el-menu-item>

    <el-menu-item index="/order">
      <el-icon><List /></el-icon>
      <span>Order</span>
    </el-menu-item>

    <el-menu-item index="/message">
      <el-icon><ChatLineSquare /></el-icon>
      <span>Message</span>
    </el-menu-item>
  </el-menu>
  <el-dropdown v-else trigger="click" hide-on-click="true">
    <span class="el-dropdown-link">
      <el-icon size="24"><Menu /></el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item index="/" @click.prevent="handleSelect('/')"
          >Home</el-dropdown-item
        >
        <el-dropdown-item index="/order" @click.prevent="handleSelect('/order')"
          >Order</el-dropdown-item
        >
        <el-dropdown-item
          index="/message"
          @click.prevent="handleSelect('/message')"
          >Message</el-dropdown-item
        >
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { House, List, ChatLineSquare, Menu } from "@element-plus/icons-vue";
import { useLayoutStore } from "../store/modules/layout";

const layoutStore = useLayoutStore();

const route = useRoute();
const router = useRouter();

// 计算当前激活的路由
const currentRoute = computed(() => route.path);

const handleSelect = (index: string) => {
  router.push(index);
};
</script>

<script lang="ts">
export default {
  name: "Menu",
};
</script>

<style scoped>
.el-menu-vertical-demo {
  height: 100%;
  border-right: none;
}
.el-menu {
  border-right: none;
}

.el-menu-item {
  height: 40px;
  line-height: 40px;
  border-radius: 10px;
  margin: 0px 20px;
}

.el-menu-item.is-active {
  color: #fff;
  background-color: #000;
}
</style>
