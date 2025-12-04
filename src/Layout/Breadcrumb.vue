<template>
  <el-breadcrumb class="breadcrumb" separator="/">
    <el-breadcrumb-item
      v-for="(item, index) in breadcrumbItems"
      :key="index"
      :to="item.path"
      :class="{ 'is-last': index === breadcrumbItems.length - 1 }"
    >
      {{ item.title }}
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { House, InfoFilled, Message } from "@element-plus/icons-vue";

const route = useRoute();

// 定义面包屑数据结构
interface BreadcrumbItem {
  title: string;
  path?: string;
  icon?: any;
}

// 根据当前路由生成面包屑
const breadcrumbItems = computed((): BreadcrumbItem[] => {
  const items: BreadcrumbItem[] = [];

  // 首页面包屑
  items.push({
    title: "Home",
    path: "/",
    icon: House,
  });

  // 根据当前路由添加对应的面包屑
  const routeName = route.name?.toString();

  switch (routeName) {
    case "Order":
      items.push({
        title: "Order",
        path: "/order",
        icon: InfoFilled,
      });
      break;
    case "Message":
      items.push({
        title: "Message",
        path: "/message",
        icon: Message,
      });
      break;
    default:
      // 如果是首页，移除首页的路径（避免重复点击）
      if (route.path === "/" && items.length > 0) {
        items[0].path = undefined;
      }
      break;
  }

  return items;
});
</script>

<script lang="ts">
export default {
  name: "Breadcrumb",
};
</script>

<style scoped>
.breadcrumb {
  padding: 12px 0;
}

.el-breadcrumb {
  font-size: 14px;
}

.el-breadcrumb__item:last-child .el-breadcrumb__inner {
  color: #409eff;
  font-weight: 500;
}

.el-breadcrumb__item:not(:last-child) .el-breadcrumb__inner {
  color: #606266;
  cursor: pointer;
  transition: color 0.2s;
}

.el-breadcrumb__item:not(:last-child) .el-breadcrumb__inner:hover {
  color: #409eff;
}

.el-icon {
  vertical-align: -0.125em;
}

.mr-1 {
  margin-right: 0.25rem;
}
</style>
