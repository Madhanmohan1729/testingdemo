<script setup>
const props = defineProps({
  campaignFilter: { type: String, default: 'all' },
  searchQuery: { type: String, default: '' },
  filterOptions: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:campaignFilter', 'update:searchQuery', 'new-campaign'])

const campaignFilterModel = computed({
  get: () => props.campaignFilter,
  set: value => emit('update:campaignFilter', value),
})

const searchQueryModel = computed({
  get: () => props.searchQuery,
  set: value => emit('update:searchQuery', value),
})
</script>

<template>
  <div class="campaign-list-view">
    <div class="list-controls">
      <label class="list-control list-control-select">
        <select v-model="campaignFilterModel" class="list-select">
          <option v-for="item in filterOptions" :key="item.value" :value="item.value">
            {{ item.title }}
          </option>
        </select>
        <VIcon icon="tabler-chevron-down" size="14" class="list-select-icon" />
      </label>

      <label class="list-control list-control-search">
        <VIcon icon="tabler-search" size="14" class="list-search-icon" />
        <input v-model="searchQueryModel" type="text" class="list-search-input" placeholder="Search">
      </label>
    </div>

    <div class="empty-state">
      <img src="/images/campaign/no-camp.png" alt="No campaign" class="empty-image">
      <button type="button" class="new-campaign-btn" @click="emit('new-campaign')">New Campaign</button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.campaign-list-view {
  --campaign-list-surface: rgb(var(--v-theme-surface));
  --campaign-list-border: rgba(var(--v-theme-on-surface), 0.12);
  --campaign-list-text-high: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  --campaign-list-text-medium: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  --campaign-list-text-disabled: rgba(var(--v-theme-on-surface), var(--v-disabled-opacity));
  --campaign-list-primary: rgb(var(--v-theme-primary));
  --campaign-list-on-primary: rgb(var(--v-theme-on-primary));
  min-height: 100%;
  display: flex;
  flex-direction: column;
}
.list-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.list-control {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 30px;
  border: 1px solid var(--campaign-list-border);
  border-radius: 4px;
  background: var(--campaign-list-surface);
}
.list-control-select {
  width: 108px;
  padding-right: 26px;
}
.list-select {
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0 28px 0 11px;
  background: transparent;
  color: var(--campaign-list-text-medium);
  font-size: 11px;
  line-height: 1;
  appearance: none;
  outline: none;
  cursor: pointer;
}
.list-select-icon {
  position: absolute;
  right: 8px;
  color: var(--campaign-list-text-disabled);
  pointer-events: none;
}
.list-control-search {
  width: 108px;
  padding: 0 9px;
  gap: 6px;
}
.list-search-icon {
  color: var(--campaign-list-text-disabled);
  flex-shrink: 0;
}
.list-search-input {
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--campaign-list-text-high);
  font-size: 11px;
  outline: none;
}
.list-search-input::placeholder { color: var(--campaign-list-text-disabled); }
.empty-state {
  flex: 1;
  min-height: calc(100vh - 250px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 48px;
}
.empty-image {
  width: 244px;
  max-width: min(244px, 100%);
  margin-bottom: 18px;
}
.new-campaign-btn {
  min-width: 92px;
  height: 30px;
  border: 0;
  border-radius: 4px;
  padding: 0 14px;
  background: var(--campaign-list-primary);
  color: var(--campaign-list-on-primary);
  font-size: 11px;
  font-weight: 500;
  box-shadow: 0 8px 18px rgba(var(--v-theme-primary), 0.22);
  cursor: pointer;
}

@media (max-width: 959px) {
  .list-controls { flex-direction: column; align-items: stretch; }
  .list-control-select,
  .list-control-search { width: 100%; }
  .empty-state { min-height: 420px; padding-top: 32px; }
}
</style>
