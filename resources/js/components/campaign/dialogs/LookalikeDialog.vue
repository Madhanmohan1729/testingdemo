<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  lookalikeOptions: { type: Array, default: () => [] },
  selectedLookalike: { type: String, default: 'founder' },
})

const emit = defineEmits(['update:modelValue', 'update:selectedLookalike', 'select'])

const dialogModel = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value),
})

const selectedLookalikeModel = computed({
  get: () => props.selectedLookalike,
  set: value => emit('update:selectedLookalike', value),
})

const closeDialog = () => {
  emit('update:modelValue', false)
}

const selectList = () => {
  emit('select')
}
</script>

<template>
  <VDialog v-model="dialogModel" max-width="760" scrollable>
    <VCard class="dialog-card">
      <VCardItem>
        <VCardTitle class="text-h5">Lookalikes</VCardTitle>
        <template #append><VBtn icon variant="text" size="small" @click="closeDialog"><VIcon icon="tabler-x" /></VBtn></template>
      </VCardItem>

      <VCardText class="muted-note">Select a lookalike list for this campaign</VCardText>

      <VCardText class="d-flex flex-column ga-3">
        <button
          v-for="list in lookalikeOptions"
          :key="list.id"
          type="button"
          class="option-card d-flex align-center justify-space-between"
          :class="{ active: selectedLookalikeModel === list.id }"
          @click="selectedLookalikeModel = list.id"
        >
          <div class="d-flex align-center ga-2">
            <VIcon icon="tabler-users" size="16" />
            <span class="font-weight-medium">{{ list.name }}</span>
            <span class="text-caption text-medium-emphasis">({{ list.users }})</span>
          </div>
          <VIcon v-if="selectedLookalikeModel === list.id" icon="tabler-check" size="14" class="check-chip" />
        </button>
        <div class="link-text text-end">Add New</div>
      </VCardText>

      <VCardActions>
        <VSpacer />
        <VBtn variant="tonal" @click="closeDialog">Cancel</VBtn>
        <VBtn color="primary" @click="selectList">Select List</VBtn>
      </VCardActions>
    </VCard>
  </VDialog>
</template>

<style scoped lang="scss">
.dialog-card {
  --lookalike-surface: rgb(var(--v-theme-surface));
  --lookalike-border: rgba(var(--v-theme-on-surface), 0.12);
  --lookalike-text-medium: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  --lookalike-primary: rgb(var(--v-theme-primary));
  --lookalike-on-primary: rgb(var(--v-theme-on-primary));
  border-radius: 10px;
  background: var(--lookalike-surface);
}

.muted-note { color: var(--lookalike-text-medium); font-size: 12px; }
.option-card { border: 1px solid var(--lookalike-border); border-radius: 8px; padding: 14px; background: var(--lookalike-surface); text-align: left; cursor: pointer; }
.option-card.active { border-color: var(--lookalike-primary); box-shadow: inset 0 0 0 1px var(--lookalike-primary); }
.link-text { color: var(--lookalike-primary); cursor: pointer; }
.check-chip { color: var(--lookalike-on-primary); background: var(--lookalike-primary); border-radius: 4px; padding: 2px; }
</style>
