<template>
  <el-container class="layout-container">
    <Sidebar />
    <el-container class="main-container" :style="{ marginLeft: sidebarWidth }">
      <Header />
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/store/app'
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'

const appStore = useAppStore()
const sidebarWidth = computed(() =>
  appStore.sidebarCollapsed ? '64px' : '220px'
)
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.layout-container {
  height: 100vh;
  overflow: hidden;
}

.main-container {
  flex-direction: column;
  transition: margin-left 0.3s ease;
  overflow: hidden;
}

.main-content {
  background-color: $bg-page;
  padding: $spacing-lg;
  overflow-y: auto;
  height: calc(100vh - #{$header-height});
}

// 路由切换动画
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.25s ease;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
