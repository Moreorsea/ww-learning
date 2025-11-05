<template>
  <Transition name="fade">
    <div :key="router.getPath()">
      <component :is="currentComponent" />
    </div>
</Transition>
</template>

<script lang="ts" setup>
import { inject, computed } from 'vue'

const router = inject('router')

const currentComponent = computed(() => {
  const path = router.getPath();

  return router.getComponent(path)
});
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
