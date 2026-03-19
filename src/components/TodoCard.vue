<script setup lang="ts">
import type { Todo } from "../types";

const props = defineProps<{
  todo: Todo;
  accent: string;
  isDragging: boolean;
}>();

const emit = defineEmits<{
  edit: [todo: Todo];
  delete: [id: string];
  dragstart: [todo: Todo];
  dragend: [];
}>();

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
</script>

<template>
  <div
    class="card"
    :class="{ dragging: isDragging }"
    :style="{ '--card-accent': accent }"
    draggable="true"
    @dragstart="emit('dragstart', todo)"
    @dragend="emit('dragend')"
  >
    <div class="card-grip">&#8942;&#8942;</div>
    <div class="card-content">
      <p class="card-title">{{ todo.title }}</p>
      <p v-if="todo.description" class="card-desc">{{ todo.description }}</p>
      <span class="card-date">{{ formatDate(todo.created_at) }}</span>
    </div>
    <div class="card-actions">
      <button
        class="icon-btn edit-btn"
        @click="emit('edit', todo)"
        title="Edit"
      >
        &#9998;
      </button>
      <button
        class="icon-btn delete-btn"
        @click="emit('delete', todo.id)"
        title="Delete"
      >
        &#10005;
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #1a1a2e;
  border: 2px solid
    color-mix(in srgb, var(--card-accent, white) 30%, transparent);
  border-radius: 8px;
  padding: 0.75rem;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: grab;
  transition:
    background 0.15s,
    border-color 0.15s,
    box-shadow 0.15s,
    transform 0.15s,
    opacity 0.15s;
  user-select: none;
}
.card:hover {
  background: #1e2035;
  border-color: color-mix(in srgb, var(--card-accent, white) 70%, transparent);
  box-shadow: 0 0 12px
    color-mix(in srgb, var(--card-accent, white) 15%, transparent);
}
.card:active {
  cursor: grabbing;
}
.card.dragging {
  opacity: 0.4;
  transform: scale(0.97);
}

.card-grip {
  color: #475569;
  font-size: 0.85rem;
  line-height: 1;
  padding-top: 2px;
  flex-shrink: 0;
  letter-spacing: -2px;
}

.card-content {
  flex: 1;
  min-width: 0;
}
.card-title {
  font-size: 0.9rem;
  font-weight: 500;
  color: #e2e8f0;
  margin-bottom: 0.25rem;
  word-break: break-word;
}
.card-desc {
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 0.4rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.card-date {
  font-size: 0.72rem;
  color: #475569;
}

.card-actions {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex-shrink: 0;
}

.icon-btn {
  background: transparent;
  border: none;
  border-radius: 6px;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition:
    background 0.15s,
    color 0.15s;
  color: #475569;
  cursor: pointer;
}
.icon-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
}
.edit-btn:hover {
  color: #60a5fa;
}
.delete-btn:hover {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}
</style>
