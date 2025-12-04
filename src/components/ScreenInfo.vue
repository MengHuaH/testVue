<template>
  <div class="screen-info">
    <el-card class="box-card" header="屏幕信息">
      <div class="info-grid">
        <div class="info-item">
          <span class="label">屏幕宽度:</span>
          <span class="value">{{ layoutStore.screenWidth }}px</span>
        </div>
        <div class="info-item">
          <span class="label">屏幕高度:</span>
          <span class="value">{{ layoutStore.screenHeight }}px</span>
        </div>
        <div class="info-item">
          <span class="label">当前断点:</span>
          <span class="value">{{ layoutStore.getCurrentBreakpoint }}</span>
        </div>
        <div class="info-item">
          <span class="label">设备类型:</span>
          <span class="value">
            <el-tag v-if="layoutStore.isMobile" type="success">移动端</el-tag>
            <el-tag v-else-if="layoutStore.isTablet" type="warning"
              >平板</el-tag
            >
            <el-tag v-else type="info">桌面端</el-tag>
          </span>
        </div>
      </div>
      <div class="breakpoint-info">
        <h4>断点设置:</h4>
        <ul>
          <li>移动端: &lt; {{ layoutStore.breakpoints.mobile }}px</li>
          <li>
            平板: {{ layoutStore.breakpoints.mobile }}px -
            {{ layoutStore.breakpoints.tablet - 1 }}px
          </li>
          <li>桌面端: ≥ {{ layoutStore.breakpoints.desktop }}px</li>
        </ul>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useLayoutStore } from "../store/modules/layout";

const layoutStore = useLayoutStore();
</script>

<style scoped>
.screen-info {
  margin: 20px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.label {
  font-weight: 500;
  color: #666;
}

.value {
  font-weight: 600;
  color: #333;
}

.breakpoint-info {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.breakpoint-info h4 {
  margin-bottom: 10px;
  color: #333;
}

.breakpoint-info ul {
  list-style: none;
  padding: 0;
}

.breakpoint-info li {
  padding: 4px 0;
  color: #666;
}

@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
