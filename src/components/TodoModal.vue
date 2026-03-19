<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Todo } from '../types'

const props = defineProps<{
  show: boolean
  todo: Todo | null
}>()

const emit = defineEmits<{
  save: [title: string, description: string]
  close: []
}>()

const title = ref('')
const description = ref('')

watch(
  () => props.todo,
  (todo) => {
    title.value = todo?.title ?? ''
    description.value = todo?.description ?? ''
  },
  { immediate: true },
)

function submit() {
  if (!title.value.trim()) return
  emit('save', title.value.trim(), description.value.trim())
}
</script>

<template>
  <Transition name="fade">
    <div v-if="show" class="modal-backdrop" @click.self="emit('close')">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">{{ todo ? 'Edit Task' : 'New Task' }}</h2>
          <button class="icon-btn" @click="emit('close')" title="Close">&#10005;</button>
        </div>

        <div class="form-group">
          <label>Title <span class="required">*</span></label>
          <input
            v-model="title"
            type="text"
            placeholder="What needs to be done?"
            @keyup.enter="submit"
            autofocus
          />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea
            v-model="description"
            placeholder="Add details (optional)"
            rows="3"
          ></textarea>
        </div>

        <div class="modal-footer">
          <button class="btn btn-ghost" @click="emit('close')">Cancel</button>
          <button class="btn btn-primary" @click="submit" :disabled="!title.trim()">
            {{ todo ? 'Save Changes' : 'Create Task' }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 1rem;
}
.modal {
  background: #16162a;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  padding: 1.5rem;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}
.modal-title {
  font-size: 1rem;
  font-weight: 600;
  color: #f1f5f9;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
}
.form-group label {
  font-size: 0.8rem;
  font-weight: 500;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.required { color: #ef4444; }

.form-group input,
.form-group textarea {
  background: #0d0d1a;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
  color: #e2e8f0;
  font-size: 0.9rem;
  outline: none;
  resize: vertical;
  transition: border-color 0.15s;
}
.form-group input:focus,
.form-group textarea:focus { border-color: #3b82f6; }
.form-group input::placeholder,
.form-group textarea::placeholder { color: #334155; }

.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background 0.15s, opacity 0.15s;
}
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-primary { background: #3b82f6; color: #fff; }
.btn-primary:hover:not(:disabled) { background: #2563eb; }
.btn-ghost { background: rgba(255,255,255,0.07); color: #94a3b8; }
.btn-ghost:hover { background: rgba(255,255,255,0.12); color: #e2e8f0; }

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
  color: #475569;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.icon-btn:hover { background: rgba(255,255,255,0.08); color: #e2e8f0; }

.fade-enter-active,
.fade-leave-active { transition: opacity 0.15s; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
