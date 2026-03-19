<script setup>
const props = defineProps({
  step: { type: String, default: 'leads' },
  stepper: { type: Array, default: () => [] },
  campaignName: { type: String, default: '' },
  campaignType: { type: String, default: 'linkedin-invitation' },
  campaignTypes: { type: Array, default: () => [] },
  outreachChannel: { type: String, default: 'email-only' },
  schedule: { type: String, default: 'mon-fri-9-5' },
  schedules: { type: Array, default: () => [] },
  linkedinSearchUrl: { type: String, default: '' },
  csvFile: { type: Object, default: null },
  useWebhook: { type: Boolean, default: false },
  connectionMessage: { type: String, default: '' },
  followups: { type: Array, default: () => [] },
  saveNotice: { type: String, default: '' },
  launchNotice: { type: String, default: '' },
})

const emit = defineEmits([
  'update:campaignName',
  'update:campaignType',
  'update:outreachChannel',
  'update:schedule',
  'update:linkedinSearchUrl',
  'update:useWebhook',
  'update:connectionMessage',
  'update:followups',
  'csv-file-selected',
  'continue',
  'back',
  'save-draft',
  'launch',
])

const standardCsvInputRef = ref(null)
const connectionMessageRef = ref(null)
const followupMessageRefs = ref({})

const campaignNameModel = computed({
  get: () => props.campaignName,
  set: value => emit('update:campaignName', value),
})

const campaignTypeModel = computed({
  get: () => props.campaignType,
  set: value => emit('update:campaignType', value),
})

const outreachChannelModel = computed({
  get: () => props.outreachChannel,
  set: value => emit('update:outreachChannel', value),
})

const scheduleModel = computed({
  get: () => props.schedule,
  set: value => emit('update:schedule', value),
})

const scheduleOptions = computed(() => props.schedules.filter(item => item.value !== 'custom'))

const selectedScheduleTitle = computed(() => {
  return props.schedules.find(item => item.value === scheduleModel.value)?.title
    ?? scheduleOptions.value[0]?.title
    ?? ''
})

const linkedinSearchUrlModel = computed({
  get: () => props.linkedinSearchUrl,
  set: value => emit('update:linkedinSearchUrl', value),
})

const useWebhookModel = computed({
  get: () => props.useWebhook,
  set: value => emit('update:useWebhook', value),
})

const connectionMessageModel = computed({
  get: () => props.connectionMessage,
  set: value => emit('update:connectionMessage', value),
})

const followupsModel = computed({
  get: () => Array.isArray(props.followups) ? props.followups : [],
  set: value => emit('update:followups', value),
})

const stepIndex = computed(() => props.stepper.findIndex(item => item.id === props.step))

const openCsvPicker = () => standardCsvInputRef.value?.click()

const setCsvFile = file => {
  if (!file)
    return

  emit('csv-file-selected', file)
}

const onStandardCsvFilePicked = event => {
  setCsvFile(event.target.files?.[0])
}

const onStandardCsvDrop = event => {
  setCsvFile(event.dataTransfer?.files?.[0])
}

const createFollowup = () => ({
  id: `followup-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  message: 'Hi {{first_name}}...',
  delayMinutes: 3,
  delayHours: 3,
  delayDays: 3,
})

const setFollowupMessageRef = (id, element) => {
  if (element)
    followupMessageRefs.value[id] = element
  else
    delete followupMessageRefs.value[id]
}

const focusConnectionMessage = async () => {
  await nextTick()
  connectionMessageRef.value?.focus()
}

const focusFollowupMessage = async id => {
  await nextTick()
  followupMessageRefs.value[id]?.focus()
}

const updateFollowup = (id, key, value) => {
  followupsModel.value = followupsModel.value.map(item => item.id === id ? { ...item, [key]: value } : item)
}

const addFollowup = async () => {
  const newFollowup = createFollowup()

  followupsModel.value = [...followupsModel.value, newFollowup]
  await focusFollowupMessage(newFollowup.id)
}

const deleteFollowup = id => {
  followupsModel.value = followupsModel.value.filter(item => item.id !== id)
}

const clearConnectionMessage = () => {
  connectionMessageModel.value = ''
  focusConnectionMessage()
}

const followupTitle = index => index === 0 ? 'Set Follow-up message' : `Follow-up ${index + 1}`
</script>

<template>
  <div class="standard-flow">
    <div class="stage-row standard-stage-row">
      <template v-for="(item, idx) in stepper" :key="item.id">
        <div class="stage-pill" :class="idx < stepIndex ? 'is-done' : idx === stepIndex ? 'is-active' : 'is-muted'">
          <span class="stepper-icon" :class="idx < stepIndex ? 'is-done' : idx === stepIndex ? 'is-active' : 'is-muted'"><VIcon :icon="item.icon" size="12" /></span>
          {{ item.label }}
        </div>
        <VIcon v-if="idx < stepper.length - 1" icon="tabler-chevron-right" size="13" class="stage-chevron" />
      </template>
    </div>

    <template v-if="step === 'leads'">
      <div class="standard-grid standard-grid-leads">
        <div class="field-block">
          <p class="field-label">Campaign Name</p>
          <VTextField v-model="campaignNameModel" variant="outlined" density="compact" hide-details placeholder="e.g. Founder Outreach - India" />
          <p class="muted-note mb-0">Give your workflow a clear name so you can find it later.</p>
        </div>

        <div class="field-block">
          <p class="field-label">Campaign Type</p>
          <VSelect v-model="campaignTypeModel" :items="campaignTypes" item-title="title" item-value="value" variant="outlined" density="compact" hide-details />
          <p class="muted-note mb-0">Choose how this workflow will start.</p>
        </div>

        <div class="field-block">
          <p class="field-label">Outreach Channel</p>
          <div class="channel-group">
            <button type="button" class="channel-btn" :class="{ active: outreachChannelModel === 'email-only' }" @click="outreachChannelModel = 'email-only'">Email Only</button>
            <button type="button" class="channel-btn" :class="{ active: outreachChannelModel === 'linkedin-only' }" @click="outreachChannelModel = 'linkedin-only'">LinkedIn Only</button>
            <button type="button" class="channel-btn" :class="{ active: outreachChannelModel === 'linkedin-email' }" @click="outreachChannelModel = 'linkedin-email'">LinkedIn + Email</button>
          </div>
          <p class="muted-note mb-0">Select how you want to reach your leads in this workflow.</p>
        </div>

        <div class="field-block">
          <p class="field-label">Sending Schedule</p>
          <div class="schedule-row">
            <VMenu location="bottom start">
              <template #activator="{ props: menuProps }">
                <button type="button" class="schedule-trigger" v-bind="menuProps">
                  <span class="schedule-trigger-text">{{ selectedScheduleTitle }}</span>
                  <span class="schedule-trigger-indicator" />
                </button>
              </template>

              <VList density="compact" class="schedule-menu">
                <VListItem
                  v-for="item in scheduleOptions"
                  :key="item.value"
                  :active="item.value === scheduleModel"
                  @click="scheduleModel = item.value"
                >
                  <VListItemTitle>{{ item.title }}</VListItemTitle>
                </VListItem>
              </VList>
            </VMenu>

            <button type="button" class="schedule-add-btn" @click="scheduleModel = 'custom'">+ Add new time</button>
          </div>
          <p class="muted-note mb-0">Messages are sent only within your selected hours.</p>
        </div>
      </div>

      <div class="footer-actions">
        <VBtn color="primary" rounded="lg" min-width="110" @click="emit('continue')">Continue</VBtn>
      </div>
    </template>

    <template v-else-if="step === 'target'">
      <div class="standard-grid standard-grid-target">
        <div class="target-panel target-panel-search">
          <p class="field-label">Basic LinkedIn Search</p>
          <input v-model="linkedinSearchUrlModel" type="url" class="target-search-input" placeholder="https://www.linkedin.com/search/results/people/..." />
          <p class="muted-note target-note mb-0">Filter profiles in the <span class="link-text">LinkedIn search</span> and paste the URL above.</p>
        </div>

        <div class="target-panel target-panel-upload">
          <p class="field-label">Upload CSV File</p>
          <input ref="standardCsvInputRef" type="file" accept=".csv" class="d-none" @change="onStandardCsvFilePicked">
          <button type="button" class="target-drop-zone" @click="openCsvPicker" @dragover.prevent @drop.prevent="onStandardCsvDrop">
            <span class="drop-icon-shell">
              <VIcon icon="tabler-upload" size="15" color="primary" />
            </span>
            <span class="drop-label">{{ csvFile ? csvFile.name : 'Drop file here' }}</span>
          </button>
        </div>

        <div class="target-panel target-panel-advanced" :class="{ 'is-enabled': useWebhookModel }">
          <p class="field-label">Advanced options</p>
          <label class="webhook-toggle">
            <input v-model="useWebhookModel" type="checkbox">
            <span>Use Webhook</span>
          </label>
          <p class="muted-note target-note mb-0">Use a webhook to send leads automatically.</p>
        </div>
      </div>

      <div class="footer-actions footer-actions-between">
        <button type="button" class="footer-link-btn" @click="emit('back')">Back</button>
        <div class="footer-btn-group">
          <button type="button" class="footer-btn footer-btn-muted" @click="emit('save-draft')">Save as Draft</button>
          <button type="button" class="footer-btn footer-btn-primary" @click="emit('continue')">Continue</button>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="campaign-timeline">
        <div class="campaign-node">
          <span class="campaign-marker" />
          <div class="campaign-box campaign-box-muted">
            <p class="campaign-title mb-1"><VIcon icon="tabler-rocket" size="12" class="campaign-title-icon" />Campaign Start</p>
            <p class="campaign-subtitle mb-0">Choose Import Method</p>
          </div>
        </div>

        <div class="campaign-node">
          <span class="campaign-marker" />
          <div class="campaign-box">
            <div class="campaign-head">
              <p class="campaign-title mb-0"><VIcon icon="tabler-send" size="12" class="campaign-title-icon" />Send LinkedIn Connection Request</p>
              <div class="campaign-head-actions">
                <button type="button" class="campaign-icon-btn" aria-label="Edit message" @click="focusConnectionMessage"><VIcon icon="tabler-pencil" size="12" /></button>
                <button type="button" class="campaign-icon-btn is-danger" aria-label="Delete message" @click="clearConnectionMessage"><VIcon icon="tabler-trash" size="12" /></button>
              </div>
            </div>

            <div class="campaign-message-shell">
              <textarea ref="connectionMessageRef" v-model="connectionMessageModel" rows="4" class="campaign-message-input"></textarea>
              <div class="campaign-message-actions">
                <button type="button" class="message-action-btn message-action-btn-primary" @click="focusConnectionMessage">Edit Message</button>
                <button type="button" class="message-action-btn message-action-btn-secondary"><VIcon icon="tabler-sparkles" size="11" class="me-1" />Make with AI</button>
              </div>
            </div>
          </div>
        </div>

        <div v-for="(followup, index) in followupsModel" :key="followup.id" class="campaign-node">
          <span class="campaign-marker" />
          <div class="campaign-box">
            <div class="campaign-head">
              <p class="campaign-title mb-0"><VIcon icon="tabler-message-2" size="12" class="campaign-title-icon" />{{ followupTitle(index) }}</p>
              <div class="campaign-head-actions">
                <button type="button" class="campaign-icon-btn" aria-label="Edit follow-up" @click="focusFollowupMessage(followup.id)"><VIcon icon="tabler-pencil" size="12" /></button>
                <button type="button" class="campaign-icon-btn is-danger" aria-label="Delete follow-up" @click="deleteFollowup(followup.id)"><VIcon icon="tabler-trash" size="12" /></button>
              </div>
            </div>

            <div class="campaign-message-shell">
              <textarea :ref="element => setFollowupMessageRef(followup.id, element)" :value="followup.message" rows="4" class="campaign-message-input" @input="updateFollowup(followup.id, 'message', $event.target.value)"></textarea>
              <div class="campaign-message-actions">
                <button type="button" class="message-action-btn message-action-btn-primary" @click="focusFollowupMessage(followup.id)">Edit Message</button>
                <button type="button" class="message-action-btn message-action-btn-secondary"><VIcon icon="tabler-sparkles" size="11" class="me-1" />Make with AI</button>
              </div>
            </div>

            <div class="campaign-delay-row">
              <span>Once accepted wait</span>
              <input :value="followup.delayMinutes" type="text" class="campaign-delay-input" @input="updateFollowup(followup.id, 'delayMinutes', $event.target.value)">
              <span>Minutes</span>
              <input :value="followup.delayHours" type="text" class="campaign-delay-input" @input="updateFollowup(followup.id, 'delayHours', $event.target.value)">
              <span>Hour</span>
              <input :value="followup.delayDays" type="text" class="campaign-delay-input" @input="updateFollowup(followup.id, 'delayDays', $event.target.value)">
              <span>days</span>
            </div>
          </div>
        </div>

        <div class="campaign-node">
          <span class="campaign-marker" />
          <button type="button" class="campaign-box campaign-box-add" @click="addFollowup">
            <VIcon icon="tabler-plus" size="12" class="campaign-title-icon" />
            Add new follow-up
          </button>
        </div>

        <div class="campaign-node campaign-node-last">
          <span class="campaign-marker" />
          <div class="campaign-box campaign-box-muted campaign-box-end">
            <p class="campaign-title mb-0"><VIcon icon="tabler-square" size="11" class="campaign-title-icon" />End of Campaign</p>
          </div>
        </div>
      </div>

      <div class="footer-actions footer-actions-between">
        <button type="button" class="footer-link-btn" @click="emit('back')">Back</button>
        <div class="footer-btn-group">
          <button type="button" class="footer-btn footer-btn-muted" @click="emit('save-draft')">Save as Draft</button>
          <button type="button" class="footer-btn footer-btn-primary footer-btn-launch" @click="emit('launch')">Launch Campaign</button>
        </div>
      </div>
    </template>

    <VAlert v-if="saveNotice" type="info" variant="tonal" density="compact" class="mt-2">{{ saveNotice }}</VAlert>
    <VAlert v-if="launchNotice" type="success" variant="tonal" density="compact" class="mt-2">{{ launchNotice }}</VAlert>
  </div>
</template>

<style scoped lang="scss">
.standard-flow {
  --standard-surface: rgb(var(--v-theme-surface));
  --standard-surface-soft: rgba(var(--v-theme-on-surface), 0.02);
  --standard-surface-soft-strong: rgba(var(--v-theme-on-surface), 0.04);
  --standard-border: rgba(var(--v-theme-on-surface), 0.08);
  --standard-border-strong: rgba(var(--v-theme-on-surface), 0.12);
  --standard-border-primary: rgba(var(--v-theme-primary), 0.28);
  --standard-text-high: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  --standard-text-medium: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  --standard-text-disabled: rgba(var(--v-theme-on-surface), var(--v-disabled-opacity));
  --standard-primary: rgb(var(--v-theme-primary));
  --standard-on-primary: rgb(var(--v-theme-on-primary));
  --standard-primary-soft: rgba(var(--v-theme-primary), 0.08);
  --standard-primary-soft-strong: rgba(var(--v-theme-primary), 0.12);
  --standard-success: rgb(var(--v-theme-success));
  --standard-danger: rgb(var(--v-theme-error));
  display: flex;
  flex-direction: column;
  min-height: 100%;
  color: var(--standard-text-high);
}

.stage-row { display: flex; align-items: center; gap: 16px; border: 1px solid var(--standard-border); border-radius: 6px; padding: 9px 14px; margin-bottom: 18px; background: var(--standard-surface); }
.stage-pill { flex: 1 1 0; min-width: 0; display: inline-flex; align-items: center; color: var(--standard-text-medium); font-size: 11px; font-weight: 500; line-height: 1.2; }
.stage-pill.is-active { color: #3666ee; }
.stage-pill.is-done { color: #8faeff; }
.stage-pill.is-muted { color: var(--standard-text-disabled); }
.stage-chevron { color: var(--standard-text-disabled); flex-shrink: 0; }

.footer-actions { display: flex; justify-content: flex-end; margin-top: auto; padding-top: 14px; }
.footer-actions-between { justify-content: space-between; align-items: center; }

.standard-stage-row { margin-bottom: 18px; }
.stepper-icon { width: 20px; height: 20px; border-radius: 4px; display: grid; place-items: center; margin-right: 8px; }
.stepper-icon.is-done { color: #8faeff; background: rgba(143, 174, 255, 0.16); }
.stepper-icon.is-active { color: #3666ee; background: rgba(54, 102, 238, 0.12); }
.stepper-icon.is-muted { color: #e8e8e8; background: rgba(232, 232, 232, 0.2); }

.standard-grid { display: grid; gap: 14px; margin-bottom: 12px; }
.standard-grid-leads { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.standard-grid-target { grid-template-columns: minmax(0, 1.95fr) minmax(144px, 0.9fr) minmax(144px, 0.9fr); gap: 12px; align-items: stretch; margin-bottom: 18px; }
.field-block { border: 1px solid var(--standard-border); border-radius: 8px; padding: 12px; background: var(--standard-surface); display: flex; flex-direction: column; gap: 10px; }
.field-label { color: var(--standard-text-high); font-size: 14px; font-weight: 600; margin-bottom: 0; }

.channel-group { border: 1px solid var(--standard-border-strong); border-radius: 6px; overflow: hidden; display: flex; }
.channel-btn { flex: 1; border: none; border-right: 1px solid var(--standard-border-strong); min-height: 38px; color: var(--standard-text-medium); background: var(--standard-surface); font-size: 13px; cursor: pointer; }
.channel-btn:last-child { border-right: none; }
.channel-btn.active { color: var(--standard-on-primary); background: var(--standard-primary); }

.schedule-row { display: flex; align-items: center; gap: 10px; }
.schedule-trigger {
  flex: 1;
  min-height: 38px;
  border: 1px solid var(--standard-border-strong);
  border-radius: 6px;
  padding: 8px 12px;
  background: var(--standard-surface);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
}
.schedule-trigger-text { color: var(--standard-text-medium); font-size: 13px; line-height: 1.2; }
.schedule-trigger-indicator {
  width: 16px;
  height: 16px;
  border: 1.5px solid var(--standard-border-primary);
  border-radius: 999px;
  background: var(--standard-surface);
  flex-shrink: 0;
}
.schedule-add-btn {
  min-width: 146px;
  min-height: 38px;
  border: 1px solid var(--standard-border-strong);
  border-radius: 6px;
  background: var(--standard-surface);
  color: var(--standard-text-medium);
  font-size: 13px;
}
.schedule-menu { min-width: 240px; }

.target-panel {
  border: 1px solid var(--standard-border);
  border-radius: 5px;
  padding: 10px 12px;
  background: var(--standard-surface);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.target-panel .field-label {
  color: var(--standard-text-medium);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.2;
}
.target-panel-search { min-height: 76px; }
.target-panel-upload,
.target-panel-advanced { min-height: 76px; }
.target-search-input {
  inline-size: 100%;
  block-size: 28px;
  border: 1px solid var(--standard-border);
  border-radius: 3px;
  padding: 0 10px;
  background: var(--standard-surface);
  color: var(--standard-text-medium);
  font-size: 11px;
  outline: none;
}
.target-search-input::placeholder { color: var(--standard-text-disabled); }
.target-search-input:focus {
  border-color: var(--standard-border-primary);
  box-shadow: 0 0 0 2px rgba(var(--v-theme-primary), 0.08);
}
.target-drop-zone {
  inline-size: 100%;
  min-block-size: 42px;
  border: 1px dashed var(--standard-primary);
  border-radius: 5px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  text-align: center;
  background: var(--standard-surface);
  cursor: pointer;
  appearance: none;
}
.drop-icon-shell {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: var(--standard-primary-soft);
  display: grid;
  place-items: center;
}
.drop-icon-shell :deep(.v-icon) { color: var(--standard-primary) !important; }
.drop-label {
  color: var(--standard-primary);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.2;
}
.target-note {
  color: var(--standard-text-disabled);
  font-size: 10.5px;
  line-height: 1.4;
}
.webhook-toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--standard-text-disabled);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  user-select: none;
}
.webhook-toggle input {
  width: 13px;
  height: 13px;
  border: 1px solid var(--standard-border-strong);
  border-radius: 3px;
  appearance: none;
  background: var(--standard-surface);
  margin: 0;
  position: relative;
  cursor: pointer;
}
.webhook-toggle input:checked {
  border-color: var(--standard-primary);
  background: var(--standard-primary);
}
.webhook-toggle input:checked::after {
  content: '';
  position: absolute;
  left: 3px;
  top: 1px;
  width: 4px;
  height: 7px;
  border: solid var(--standard-on-primary);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.target-panel-advanced.is-enabled .webhook-toggle { color: var(--standard-text-medium); }
.target-panel-advanced.is-enabled .target-note { color: var(--standard-text-medium); }
.footer-link-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--standard-primary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}
.footer-btn-group { display: flex; align-items: center; gap: 8px; }
.footer-btn {
  min-width: 92px;
  min-height: 30px;
  border: 0;
  border-radius: 4px;
  padding: 0 14px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
}
.footer-btn-muted {
  background: var(--standard-surface-soft-strong);
  color: var(--standard-text-disabled);
}
.footer-btn-primary {
  background: var(--standard-primary);
  color: var(--standard-on-primary);
  box-shadow: 0 6px 14px rgba(var(--v-theme-primary), 0.22);
}
.footer-btn-launch { min-width: 126px; }

.standard-flow :deep(.v-field__input),
.standard-flow :deep(.v-field input),
.standard-flow :deep(.v-field textarea),
.standard-flow :deep(.v-select__selection-text) {
  color: var(--standard-text-high) !important;
  -webkit-text-fill-color: var(--standard-text-high) !important;
}

.standard-flow :deep(.v-field input::placeholder),
.standard-flow :deep(.v-field textarea::placeholder) {
  color: var(--standard-text-disabled) !important;
  -webkit-text-fill-color: var(--standard-text-disabled);
  opacity: 1;
}
.standard-flow :deep(.v-field__outline) { color: var(--standard-border-strong); }

.campaign-timeline {
  position: relative;
  padding-left: 16px;
  margin-bottom: 18px;
}
.campaign-timeline::before {
  content: '';
  position: absolute;
  inset-block: 8px 18px;
  inset-inline-start: 4px;
  border-left: 1px solid rgba(var(--v-theme-primary), 0.3);
}
.campaign-node {
  position: relative;
  margin-bottom: 10px;
}
.campaign-node-last { margin-bottom: 0; }
.campaign-marker {
  position: absolute;
  inset-inline-start: -16px;
  top: 10px;
  width: 8px;
  height: 8px;
  border: 1px solid var(--standard-primary);
  border-radius: 50%;
  background: var(--standard-surface);
  z-index: 1;
}
.campaign-box {
  border: 1px solid var(--standard-border);
  border-radius: 4px;
  background: var(--standard-surface);
  padding: 8px 10px;
}
.campaign-box-muted {
  background: var(--standard-primary-soft);
  border-color: rgba(var(--v-theme-primary), 0.14);
}
.campaign-box-end { padding-top: 7px; padding-bottom: 7px; }
.campaign-box-add {
  inline-size: 100%;
  border-style: dashed;
  border-color: var(--standard-border);
  background: var(--standard-surface-soft);
  color: var(--standard-text-medium);
  display: flex;
  align-items: center;
  min-height: 30px;
  padding-top: 7px;
  padding-bottom: 7px;
  font-size: 11px;
  cursor: pointer;
}
.campaign-box-add:hover {
  border-color: var(--standard-border-primary);
  background: rgba(var(--v-theme-primary), 0.06);
}
.campaign-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 7px;
}
.campaign-title {
  color: var(--standard-text-high);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.campaign-title-icon { color: var(--standard-primary); }
.campaign-subtitle {
  color: var(--standard-text-disabled);
  font-size: 9.75px;
  line-height: 1.35;
}
.campaign-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.campaign-icon-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--standard-text-high);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.campaign-icon-btn.is-danger { color: var(--standard-danger); }
.campaign-message-shell {
  border: 1px solid var(--standard-border);
  border-radius: 4px;
  background: var(--standard-surface);
  padding: 8px 9px 9px;
}
.campaign-message-shell:focus-within {
  border-color: var(--standard-border-primary);
  box-shadow: 0 0 0 2px rgba(var(--v-theme-primary), 0.1);
}
.campaign-message-input {
  inline-size: 100%;
  min-block-size: 54px;
  border: 0;
  padding: 0;
  resize: none;
  overflow: hidden;
  background: transparent;
  color: var(--standard-text-medium);
  font-size: 10.5px;
  font-family: inherit;
  line-height: 1.55;
  outline: none;
}
.campaign-message-input::placeholder { color: var(--standard-text-disabled); }
.campaign-message-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.message-action-btn {
  min-height: 19px;
  border-radius: 3px;
  padding: 0 10px;
  font-size: 9.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.message-action-btn-primary {
  border: 1px solid var(--standard-primary);
  background: var(--standard-primary);
  color: var(--standard-on-primary);
}
.message-action-btn-secondary {
  border: 1px solid var(--standard-primary);
  background: var(--standard-surface);
  color: var(--standard-primary);
}
.campaign-delay-row {
  margin-top: 8px;
  border: 1px dashed var(--standard-border);
  border-radius: 4px;
  min-height: 30px;
  padding: 6px 10px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  color: var(--standard-text-medium);
  font-size: 9.75px;
  line-height: 1.3;
}
.campaign-delay-input {
  width: 21px;
  height: 16px;
  border: 1px solid var(--standard-border);
  border-radius: 2px;
  padding: 0;
  background: var(--standard-surface);
  color: var(--standard-text-medium);
  font-size: 9.5px;
  text-align: center;
  outline: none;
}
.campaign-delay-input:focus { border-color: var(--standard-border-primary); }

.muted-note { color: var(--standard-text-medium); font-size: 12px; }
.link-text { color: var(--standard-primary); cursor: pointer; }

@media (max-width: 1279px) {
  .standard-grid-target { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .target-panel-search { grid-column: 1 / -1; }
}

@media (max-width: 959px) {
  .stage-row,
  .schedule-row,
  .footer-actions-between { flex-direction: column; align-items: stretch; }

  .standard-grid-leads,
  .standard-grid-target { grid-template-columns: 1fr; }
  .target-panel-search { grid-column: auto; }
  .footer-btn-group { justify-content: flex-end; }
  .campaign-head,
  .campaign-message-actions { flex-wrap: wrap; }
}

@media (max-width: 640px) {
  .channel-group { flex-direction: column; }
  .channel-btn { border-right: none; border-bottom: 1px solid var(--standard-border-strong); }
  .channel-btn:last-child { border-bottom: none; }
}
</style>
