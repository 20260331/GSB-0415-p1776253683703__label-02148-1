<template>
  <el-aside :width="sidebarWidth" class="sidebar">
    <div class="sidebar-logo">
      <transition name="fade">
        <span v-show="!collapsed" class="logo-text">汽车大师</span>
      </transition>
    </div>

    <el-menu
      :default-active="activeMenu"
      :collapse="collapsed"
      :collapse-transition="false"
      background-color="#1d1e1f"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      router
      class="sidebar-menu"
    >
      <el-menu-item index="/dashboard">
        <el-icon><Odometer /></el-icon>
        <template #title>首页看板</template>
      </el-menu-item>

      <el-menu-item index="/garage">
        <el-icon><Van /></el-icon>
        <template #title>大师车库</template>
      </el-menu-item>

      <el-menu-item index="/vehicle-params">
        <el-icon><Setting /></el-icon>
        <template #title>车型参数</template>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/store/app'

const route = useRoute()
const appStore = useAppStore()

const collapsed = computed(() => appStore.sidebarCollapsed)
const sidebarWidth = computed(() => (collapsed.value ? '64px' : '220px'))
const activeMenu = computed(() => route.path)
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.sidebar {
  background-color: $bg-sidebar;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1001;
  overflow: hidden;
  transition: width 0.3s ease;
}

.sidebar-logo {
  height: $header-height;
  display: flex;
  align-items: center;
  padding: 0 25px;
  gap: $spacing-sm;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;

  .logo-img {
    width: 36px;
    height: 36px;
    border-radius: $radius-sm;
    flex-shrink: 0;
  }

  .logo-text {
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    white-space: nowrap;
    letter-spacing: 1px;
  }
}

.sidebar-menu {
  border-right: none;
  height: calc(100vh - #{$header-height});
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 0;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
