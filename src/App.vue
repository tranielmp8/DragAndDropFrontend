<script setup lang="ts">
import { ref } from 'vue'
import KanbanBoard from './components/KanbanBoard.vue'

const board = ref<InstanceType<typeof KanbanBoard> | null>(null)
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="header-inner">
        <div class="header-brand">
          <span class="header-icon">&#9776;</span>
          <h1 class="header-title">Task Board</h1>
        </div>
        <button class="btn-primary" @click="board?.openCreate()">+ New Task</button>
      </div>
    </header>

    <KanbanBoard ref="board" />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: #11111e;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  padding: 0 1.5rem;
  position: sticky;
  top: 0;
  z-index: 10;
}
.header-inner {
  max-width: 1400px;
  margin: 0 auto;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header-brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.header-icon {
  font-size: 1.2rem;
  color: #3b82f6;
}
.header-title {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #f1f5f9;
}

.btn-primary {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-primary:hover { background: #2563eb; }

@media (max-width: 480px) {
  .header { padding: 0 1rem; }
  .btn-primary { padding: 0.45rem 0.75rem; font-size: 0.8rem; }
}
</style>
