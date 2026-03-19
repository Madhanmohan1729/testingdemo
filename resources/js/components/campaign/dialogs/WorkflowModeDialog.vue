<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  workflowMode: { type: String, default: 'standard' },
})

const emit = defineEmits(['update:modelValue', 'update:workflowMode', 'continue'])

const dialogModel = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value),
})

const workflowModeModel = computed({
  get: () => props.workflowMode,
  set: value => emit('update:workflowMode', value),
})

const closeDialog = () => {
  emit('update:modelValue', false)
}

const continueSelection = () => {
  emit('continue')
}
</script>

<template>
  <VDialog v-model="dialogModel" max-width="668">
    <VCard flat class="workflow-dialog">
      <div class="workflow-dialog-header">
        <div>
          <h2 class="workflow-dialog-title">Select Workflow Mode</h2>
          <p class="workflow-dialog-subtitle mb-0">Choose how you want your campaign to behave</p>
        </div>

        <button type="button" class="workflow-close-btn" @click="closeDialog">
          <VIcon icon="tabler-x" size="16" />
        </button>
      </div>

      <div class="workflow-dialog-body">
        <button type="button" class="workflow-option-card" :class="{ 'is-active': workflowModeModel === 'advanced' }" @click="workflowModeModel = 'advanced'">
          <div class="workflow-option-copy">
            <div class="workflow-option-head">
              <span class="workflow-radio" :class="{ 'is-active': workflowModeModel === 'advanced' }" />
              <div class="workflow-option-title-row">
                <span class="workflow-option-title">Advance Workflow</span>
                <span class="workflow-option-badge">Recommended</span>
              </div>
            </div>

            <p class="workflow-option-subtitle mb-0">Best for high-volume outreach</p>
            <div class="workflow-option-features">
              <span>Conditional logic</span>
              <span>Multiple paths</span>
              <span>More control</span>
            </div>
          </div>
          <div>
            <img src="/images/campaign/adv-camp.png"/>
          </div>

        </button>

        <button type="button" class="workflow-option-card" :class="{ 'is-active': workflowModeModel === 'standard' }" @click="workflowModeModel = 'standard'">
          <div class="workflow-option-copy">
            <div class="workflow-option-head">
              <span class="workflow-radio" :class="{ 'is-active': workflowModeModel === 'standard' }" />
              <div class="workflow-option-title-row">
                <span class="workflow-option-title">Standard Workflow</span>
              </div>
            </div>

            <p class="workflow-option-subtitle mb-0">Best for beginners</p>
            <div class="workflow-option-features">
              <span>Linear steps</span>
              <span>No conditions</span>
              <span>Easy Setup</span>
            </div>
          </div>
          <div>
            <img src="/images/campaign/stand-camp.png"/>
          </div>

        </button>
      </div>

      <div class="workflow-dialog-footer">
        <button type="button" class="workflow-footer-btn workflow-footer-btn-muted" @click="closeDialog">Close</button>
        <button type="button" class="workflow-footer-btn workflow-footer-btn-primary" @click="continueSelection">Next</button>
      </div>
    </VCard>
  </VDialog>
</template>

<style scoped lang="scss">
.workflow-dialog {


  --workflow-surface: rgb(var(--v-theme-surface));  
  --workflow-on-surface-high: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  --workflow-on-surface-medium: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  --workflow-border: rgba(var(--v-theme-on-surface), 0.1);
  --workflow-border-strong: rgba(var(--v-theme-on-surface), 0.18);
  --workflow-primary: rgb(var(--v-theme-primary));
  --workflow-primary-dark: rgb(var(--v-theme-primary-darken-1));
  --workflow-on-primary: rgb(var(--v-theme-on-primary));
  --workflow-illustration-border: rgba(var(--v-theme-primary), 0.24);
  --workflow-illustration-surface-top: rgba(var(--v-theme-primary), 0.08);
  --workflow-illustration-surface-bottom: rgba(var(--v-theme-primary), 0.16);
  --workflow-illustration-topbar: rgba(var(--v-theme-primary), 0.52);
  --workflow-illustration-bar-1: rgba(var(--v-theme-primary), 0.48);
  --workflow-illustration-bar-2: rgba(var(--v-theme-primary), 0.34);
  --workflow-illustration-bar-3: rgba(var(--v-theme-primary), 0.68);
  --workflow-illustration-line: rgba(var(--v-theme-primary), 0.42);
  border-radius: 10px;
  overflow: hidden;
  background: var(--workflow-surface);
}
.workflow-dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 28px 16px;
  border-bottom: 1px solid var(--workflow-border);
  background-color: #f5f5f5;
}
.workflow-dialog-title {
  color: var(--workflow-on-surface-high);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 6px;
}
.workflow-dialog-subtitle {
  color: var(--workflow-on-surface-medium);
  font-size: 13px;
  line-height: 1.35;
}
.workflow-close-btn {
  width: 24px;
  height: 24px;
  border: 1px solid var(--workflow-border-strong);
  border-radius: 999px;
  background: rgba(var(--v-theme-on-surface), 0.02);
  color: var(--workflow-on-surface-medium);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.workflow-dialog-body {
  padding: 24px 28px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.workflow-option-card {
  width: 100%;
  border: 1px solid var(--workflow-border);
  border-radius: 12px;
  padding: 28px 26px;
  background: var(--workflow-surface);
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  transition: border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;
}
.workflow-option-card.is-active {
  border-color: var(--workflow-primary);
  background: linear-gradient(135deg, var(--workflow-primary) 0%, var(--workflow-primary-dark) 100%);
  box-shadow: 0 14px 26px rgba(var(--v-theme-primary), 0.24);
}
.workflow-option-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.workflow-option-head {
  display: flex;
  align-items: center;
  gap: 12px;
}
.workflow-radio {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(var(--v-theme-on-surface), 0.22);
  border-radius: 50%;
  background: var(--workflow-surface);
  flex-shrink: 0;
  position: relative;
}
.workflow-radio.is-active {
  border-color: var(--workflow-primary);
}
.workflow-radio.is-active::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--workflow-primary);
}
.workflow-option-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.workflow-option-title {
  color: var(--workflow-on-surface-high);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.2;
}
.workflow-option-badge {
  min-height: 20px;
  border-radius: 999px;
  padding: 0 10px;
  background: rgba(var(--v-theme-success), 0.14);
  color: rgb(var(--v-theme-success));
  font-size: 11px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
}
.workflow-option-subtitle {
  color: var(--workflow-on-surface-medium);
  font-size: 14px;
  line-height: 1.35;
  padding-left: 30px;
}
.workflow-option-features {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding-left: 30px;
}
.workflow-option-features span {
  color: var(--workflow-on-surface-medium);
  font-size: 14px;
  line-height: 1.35;
  position: relative;
}
.workflow-option-features span::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(var(--v-theme-on-surface), 0.22);
  position: absolute;
  left: -15px;
  top: 6px;
}
.workflow-option-card.is-active .workflow-option-title,
.workflow-option-card.is-active .workflow-option-subtitle,
.workflow-option-card.is-active .workflow-option-features span {
  color: rgba(var(--v-theme-on-primary), 0.96);
}
.workflow-option-card.is-active .workflow-option-features span::before {
  background: rgba(var(--v-theme-on-primary), 0.34);
}
.workflow-option-card.is-active .workflow-radio {
  border-color: rgba(var(--v-theme-on-primary), 0.74);
  background: transparent;
}
.workflow-option-card.is-active .workflow-radio.is-active::after {
  background: var(--workflow-on-primary);
}
.workflow-option-card.is-active .workflow-option-badge {
  background: rgba(var(--v-theme-on-primary), 0.14);
  color: var(--workflow-on-primary);
}
.workflow-illustration {
  width: 118px;
  height: 74px;
  position: relative;
  flex-shrink: 0;
}
.illustration-window,
.illustration-card {
  position: absolute;
  border: 1px solid var(--workflow-illustration-border);
  border-radius: 8px;
  background: linear-gradient(180deg, var(--workflow-illustration-surface-top) 0%, var(--workflow-illustration-surface-bottom) 100%);
  box-shadow: 0 10px 18px rgba(var(--v-theme-primary), 0.14);
}
.illustration-window {
  width: 62px;
  height: 56px;
  right: 16px;
  top: 9px;
}
.illustration-window-top {
  display: block;
  height: 12px;
  border-bottom: 1px solid var(--workflow-illustration-border);
  background: var(--workflow-illustration-topbar);
  border-radius: 8px 8px 0 0;
}
.illustration-window-body {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 7px;
  padding: 7px;
}
.illustration-chart {
  border-radius: 4px;
  background:
    linear-gradient(to top, var(--workflow-illustration-bar-1) 0 35%, transparent 35% 100%),
    linear-gradient(to top, var(--workflow-illustration-bar-2) 0 58%, transparent 58% 100%),
    linear-gradient(to top, var(--workflow-illustration-bar-3) 0 78%, transparent 78% 100%);
  background-size: 4px 100%, 4px 100%, 4px 100%;
  background-repeat: no-repeat;
  background-position: 0 100%, 8px 100%, 16px 100%;
}
.illustration-lines {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.illustration-lines span {
  height: 5px;
  border-radius: 999px;
  background: var(--workflow-illustration-line);
}
.illustration-card-side {
  width: 34px;
  height: 24px;
  right: 0;
  top: 14px;
}
.illustration-card-bottom {
  width: 18px;
  height: 18px;
  right: 18px;
  bottom: 0;
}
.workflow-option-card.is-active .illustration-window,
.workflow-option-card.is-active .illustration-card {
  border-color: rgba(var(--v-theme-on-primary), 0.24);
  background: linear-gradient(180deg, rgba(var(--v-theme-on-primary), 0.22) 0%, rgba(var(--v-theme-on-primary), 0.12) 100%);
  box-shadow: none;
}
.workflow-option-card.is-active .illustration-window-top {
  border-bottom-color: rgba(var(--v-theme-on-primary), 0.22);
  background: rgba(var(--v-theme-on-primary), 0.38);
}
.workflow-option-card.is-active .illustration-lines span,
.workflow-option-card.is-active .illustration-chart {
  opacity: 0.9;
}
.workflow-illustration-standard {
  width: 110px;
}
.workflow-illustration-standard .illustration-window {
  width: 74px;
  height: 60px;
  right: 14px;
  top: 8px;
}
.workflow-dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 6px 28px 26px;
}
.workflow-footer-btn {
  min-width: 80px;
  min-height: 44px;
  border: 0;
  border-radius: 6px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.workflow-footer-btn-muted {
  background: rgba(var(--v-theme-on-surface), 0.08);
  color: var(--workflow-on-surface-medium);
}
.workflow-footer-btn-primary {
  background: var(--workflow-primary);
  color: var(--workflow-on-primary);
  box-shadow: 0 10px 20px rgb(93 123 255 / 22%);
}

@media (max-width: 767px) {
  .workflow-dialog-header,
  .workflow-dialog-body,
  .workflow-dialog-footer { padding-inline: 18px; }

  .workflow-option-card {
    padding: 20px 18px;
    flex-direction: column;
    align-items: flex-start;
  }

  .workflow-option-subtitle,
  .workflow-option-features { padding-left: 0; }

  .workflow-option-features span::before { position: static; display: inline-block; margin-right: 8px; }

  .workflow-illustration { align-self: flex-end; }
}
</style>
