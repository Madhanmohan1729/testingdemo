<script setup>
const props = defineProps({
  flowStage: { type: String, default: 'method' },
  selectedMethod: { type: String, default: 'linkedin' },
  importMethods: { type: Array, default: () => [] },
  mapRows: { type: Array, default: () => [] },
  unmappedWorks: { type: Array, default: () => [] },
  methodNotice: { type: String, default: '' },
  uploadNotice: { type: String, default: '' },
  submitNotice: { type: String, default: '' },
  linkedinUrl: { type: String, default: '' },
  linkedinValidationState: { type: String, default: 'idle' },
  linkedinValidationMessage: { type: String, default: '' },
  uploadedCsvFile: { type: Object, default: null },
  senderTab: { type: String, default: 'linkedin' },
  senderSearch: { type: String, default: '' },
  avatarSrc: { type: String, required: true },
})

const emit = defineEmits([
  'update:linkedinUrl',
  'update:senderTab',
  'update:senderSearch',
  'select-method',
  'validate-linkedin',
  'csv-file-selected',
  'next',
  'previous',
  'submit',
])

const csvInputRef = ref(null)

const linkedinUrlModel = computed({
  get: () => props.linkedinUrl,
  set: value => emit('update:linkedinUrl', value),
})

const senderTabModel = computed({
  get: () => props.senderTab,
  set: value => emit('update:senderTab', value),
})

const senderSearchModel = computed({
  get: () => props.senderSearch,
  set: value => emit('update:senderSearch', value),
})

const showMethodSection = computed(() => props.flowStage !== 'sender')
const showLinkedinSection = computed(() => props.flowStage === 'linkedin')
const showCsvUploadSection = computed(() => ['csv-upload', 'csv-map'].includes(props.flowStage))
const showCsvMapSection = computed(() => props.flowStage === 'csv-map')
const showLookalikeSelection = computed(() => props.flowStage === 'lookalike')
const showSenderSection = computed(() => props.flowStage === 'sender')

const openCsvPicker = () => csvInputRef.value?.click()

const setCsvFile = file => {
  if (!file)
    return

  emit('csv-file-selected', file)
}

const onCsvFilePicked = event => {
  setCsvFile(event.target.files?.[0])
}

const onCsvDrop = event => {
  setCsvFile(event.dataTransfer?.files?.[0])
}
</script>

<template>
  <div class="advanced-flow">
    <div class="stage-row">
      <div class="stage-pill" :class="showSenderSection ? 'is-done' : 'is-active'">
        <VIcon :icon="showSenderSection ? 'tabler-check' : 'tabler-checkbox'" size="14" class="me-2 stage-icon" />
      </div>
        Define Target Audience

      <VIcon icon="tabler-chevron-right" size="14" class="text-disabled" />
      <div class="stage-pill" :class="showSenderSection ? 'is-active' : 'is-muted'">
        <VIcon icon="tabler-users" size="14" class="me-2 stage-icon" />
      </div>
        Sender Profiles

    </div>

    <template v-if="showMethodSection">
      <div class="section-timeline" :class="{ 'has-connector': showLinkedinSection || showCsvUploadSection }">
        <div class="section-card">
          <div class="section-head">
            <div class="section-title-wrap">
              <span v-if="flowStage === 'method' || flowStage === 'linkedin'" class="marker active" />
              <span v-else class="marker done"><VIcon icon="tabler-check" size="8" /></span>
              <span>{{ flowStage === 'csv-map' ? 'Upload CSV file Selected' : 'Choose Import Method' }}</span>
              <VChip size="x-small" label>Step 1 of 2</VChip>
            </div>
            <VIcon icon="tabler-chevron-up" size="16" />
          </div>

          <div class="section-body">
            <div class="method-grid">
              <VCard
                v-for="method in importMethods"
                :key="method.id"
                flat
                rounded="lg"
                class="method-card"
                :class="{ 'is-selected': selectedMethod === method.id }"
                @click="emit('select-method', method.id)"
              >
                <div v-if="selectedMethod === method.id" class="method-check"><VIcon icon="tabler-check" size="12" /></div>
                <VIcon :icon="method.icon" size="15" class="mb-3" />
                <p class="method-title mb-1">{{ method.title }}</p>
                <p class="method-desc mb-0">
                  <template v-if="method.id === 'csv'">
                    Upload LinkedIn profiles via CSV.
                    <a href="#" class="method-link" @click.stop.prevent>Download Sample</a>
                  </template>
                  <template v-else>
                    {{ method.description }}
                  </template>
                </p>
              </VCard>
            </div>
          </div>
        </div>

        <div v-if="showLinkedinSection" class="section-card">
          <div class="section-head">
            <div class="section-title-wrap">
              <span class="marker active" />
              <span>Paste LinkedIn Search URL</span>
              <VChip size="x-small" label>Step 1 of 2</VChip>
            </div>
            <VIcon icon="tabler-chevron-up" size="16" />
          </div>

          <div class="section-body">
            <VCard flat rounded="lg" class="inner-card">
              <div class="helper-row">
                <p class="helper-text mb-0">
                  Find your target audience with
                  <a href="https://www.linkedin.com/search/results/people/" target="_blank" rel="noopener" class="link-text">LinkedIn Search</a>
                  or
                  <a href="https://www.linkedin.com/sales/search/people" target="_blank" rel="noopener" class="link-text">Sales Navigator</a>
                  or
                  <a href="https://www.linkedin.com/help/linkedin/answer/a522230" target="_blank" rel="noopener" class="link-text">Post URL</a>
                  or
                  <a href="https://www.linkedin.com/help/linkedin/answer/a544073" target="_blank" rel="noopener" class="link-text">Group URL</a>
                </p>
                <a href="https://www.linkedin.com/help/linkedin" target="_blank" rel="noopener" class="link-text">Search Guide</a>
              </div>
              <div class="input-row">
                <VTextField v-model="linkedinUrlModel" variant="outlined" density="compact" hide-details placeholder="https://www.linkedin.com/search/results/people/?keywords=" class="flex-1" />
                <VBtn color="primary" rounded="lg" height="40" @click="emit('validate-linkedin')">Validate</VBtn>
              </div>
              <p class="muted-note mb-0">Paste the search URL directly from LinkedIn.</p>
              <p v-if="linkedinValidationState !== 'idle'" class="mt-2 mb-0" :class="linkedinValidationState === 'success' ? 'ok' : 'err'">
                {{ linkedinValidationMessage }}
              </p>
            </VCard>
          </div>
        </div>

        <div v-if="showCsvUploadSection" class="section-card">
          <div class="section-head">
            <div class="section-title-wrap">
              <span v-if="flowStage === 'csv-map'" class="marker done"><VIcon icon="tabler-check" size="8" /></span>
              <span v-else class="marker active" />
              <span>Upload CSV File</span>
              <VChip size="x-small" label>Step 1 of 2</VChip>
            </div>
            <VIcon icon="tabler-chevron-up" size="16" />
          </div>

          <div class="section-body">
            <input ref="csvInputRef" type="file" accept=".csv" class="d-none" @change="onCsvFilePicked">
            <div class="drop-zone" @click="openCsvPicker" @dragover.prevent @drop.prevent="onCsvDrop">
              <VIcon icon="tabler-upload" size="20" color="primary" class="mb-2" />
              <p class="drop-title mb-1">Drag a File or click a browse</p>
              <p class="muted-note mb-0">File with up to 100 rows works best</p>
            </div>
            <p v-if="uploadedCsvFile" class="mt-2 mb-0">Selected file: {{ uploadedCsvFile.name }}</p>
            <p class="link-note mb-0">
              <VIcon icon="tabler-refresh" size="14" class="me-1" />
              <a href="#" class="link-text" @click.prevent>Download a sample file</a>
            </p>
          </div>
        </div>
      </div>

      <div v-if="showCsvMapSection" class="map-card">
        <div class="map-head">
          <div>
            <h4 class="mb-1">Map Properties</h4>
            <p class="muted-note mb-0">Make sure file includes contact name and phone number</p>
          </div>
          <VBtn icon variant="text" color="error" size="small"><VIcon icon="tabler-x" /></VBtn>
        </div>

        <div class="map-grid-wrap">
          <div class="map-box">
            <div class="map-grid-head"><span>Contact Field</span><span>CSV Column</span></div>
            <div class="map-grid-body">
              <div v-for="row in mapRows" :key="row.contact" class="map-row">
                <div class="map-cell"><VIcon icon="tabler-user" size="14" class="me-1" />{{ row.contact }}</div>
                <div class="map-cell map-right"><span><VIcon icon="tabler-user" size="14" class="me-1" />{{ row.csv }}</span><span>({{ row.count }})</span></div>
              </div>
            </div>
          </div>

          <div class="map-side">
            <div class="mb-2 font-weight-medium">Unmapped Works</div>
            <VTextField density="compact" variant="outlined" prepend-inner-icon="tabler-search" placeholder="Search" hide-details class="mb-2" />
            <div v-for="item in unmappedWorks" :key="item.name" class="unmapped-item">
              <span><VIcon icon="tabler-minus" size="14" class="me-1" />{{ item.name }} ({{ item.left }})</span>
              <span>({{ item.right }})</span>
            </div>
            <div class="link-text mt-2 text-end">Clear All Matched</div>
          </div>
        </div>
      </div>

      <div v-if="showLookalikeSelection" class="flow-hint">Lookalike Audience selected. Click Next to choose a lookalike list.</div>
    </template>

    <template v-if="showSenderSection">
      <VTabs v-model="senderTabModel" density="compact" class="mb-3">
        <VTab value="linkedin">LinkedIn Profile</VTab>
        <VTab value="email">Email Accounts</VTab>
      </VTabs>

      <VCard flat rounded="lg" class="section-card p-0">
        <div class="sender-head">
          <div>
            <div class="font-weight-medium mb-1"><VIcon icon="tabler-brand-linkedin" size="16" class="me-1" />{{ senderTabModel === 'linkedin' ? 'LinkedIn Profile' : 'Email Accounts' }}</div>
            <p class="muted-note mb-0">Pick which {{ senderTabModel === 'linkedin' ? 'LinkedIn profiles' : 'email accounts' }} you want to use for this campaign.</p>
          </div>
          <VBtn color="primary" size="small" rounded="lg">+ Add Account</VBtn>
        </div>

        <div class="sender-tools">
          <div class="d-flex align-center ga-2">
            <span>Show</span>
            <VSelect :items="['10', '20', '50']" model-value="10" density="compact" variant="outlined" hide-details class="w-100" style="max-width: 110px" />
          </div>
          <VTextField v-model="senderSearchModel" density="compact" variant="outlined" hide-details prepend-inner-icon="tabler-search" placeholder="Search" class="w-220" />
        </div>

        <VTable class="sender-table">
          <thead>
            <tr>
              <th class="checkbox-col"><VCheckbox hide-details density="compact" /></th>
              <th>Name</th>
              <th>Health</th>
              <th>Daily Limits</th>
              <th>Account Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="checkbox-col"><VCheckbox hide-details density="compact" /></td>
              <td>
                <div class="d-flex align-center ga-2">
                  <VAvatar size="34"><VImg :src="avatarSrc" /></VAvatar>
                  <div>
                    <p class="mb-0 font-weight-medium">Edgar Jones</p>
                    <p class="mb-0 muted-note">1,250 connections</p>
                  </div>
                </div>
              </td>
              <td><VProgressCircular :model-value="72" :size="32" :width="4" color="warning"><span class="text-caption">72</span></VProgressCircular></td>
              <td><div class="limit-pill">Invites: 40 / day</div></td>
              <td><VIcon icon="tabler-brand-linkedin" size="16" color="warning" class="me-1" />Premium</td>
              <td><VChip color="success" size="small" label>Connected</VChip></td>
            </tr>
          </tbody>
        </VTable>
      </VCard>
    </template>

    <VAlert v-if="methodNotice" type="info" variant="tonal" density="compact" class="mt-2">{{ methodNotice }}</VAlert>
    <VAlert v-if="uploadNotice" type="info" variant="tonal" density="compact" class="mt-2">{{ uploadNotice }}</VAlert>
    <VAlert v-if="submitNotice" type="success" variant="tonal" density="compact" class="mt-2">{{ submitNotice }}</VAlert>

    <div class="footer-actions">
      <template v-if="showSenderSection">
        <VBtn variant="text" class="me-2" @click="emit('previous')">Previous</VBtn>
        <VBtn color="primary" rounded="lg" min-width="88" @click="emit('submit')">Submit</VBtn>
      </template>
      <VBtn v-else color="primary" rounded="lg" min-width="88" @click="emit('next')">Next</VBtn>
    </div>
  </div>
</template>

<style scoped lang="scss">
.advanced-flow {
  --advanced-surface: rgb(var(--v-theme-surface));
  --advanced-surface-soft: rgba(var(--v-theme-on-surface), 0.02);
  --advanced-surface-soft-strong: rgba(var(--v-theme-on-surface), 0.04);
  --advanced-border: rgba(var(--v-theme-on-surface), 0.08);
  --advanced-border-strong: rgba(var(--v-theme-on-surface), 0.12);
  --advanced-text-high: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  --advanced-text-medium: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  --advanced-text-disabled: rgba(var(--v-theme-on-surface), var(--v-disabled-opacity));
  --advanced-primary: rgb(var(--v-theme-primary));
  --advanced-on-primary: rgb(var(--v-theme-on-primary));
  --advanced-primary-soft: rgba(var(--v-theme-primary), 0.08);
  --advanced-primary-soft-strong: rgba(var(--v-theme-primary), 0.14);
  --advanced-success: rgb(var(--v-theme-success));
  --advanced-error: rgb(var(--v-theme-error));
  color: var(--advanced-text-high);
}

.stage-row { display: flex; align-items: center; gap: 10px; border: 1px solid var(--advanced-border); border-radius: 8px; padding: 12px; margin-bottom: 14px; background: var(--advanced-surface); }
.stage-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 8px;
  padding: 6px 10px;
  color: var(--advanced-text-disabled);
  font-size: 14px;
  background: transparent;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.stage-pill.is-active {
  color: #3666ee;
  background: rgba(var(--v-theme-primary), 0.12);
}

.stage-pill.is-done {
  color: #8faeff;
  background: rgba(var(--v-theme-primary), 0.08);
}

.stage-pill.is-muted {
  color: var(--advanced-text-disabled);
  background: rgba(var(--v-theme-on-surface), 0.03);
}

.stage-icon { transition: color 0.2s ease; }
.stage-pill.is-active .stage-icon { color: #3666ee; }
.stage-pill.is-done .stage-icon { color: #22c55e; }
.stage-pill.is-muted .stage-icon { color: #5E5873; }

.section-timeline {
  position: relative;
  padding-left: 16px;
  margin-bottom: 12px;
}

.section-timeline.has-connector::before {
  content: '';
  position: absolute;
  top: 22px;
  bottom: 22px;
  left: 4px;
  border-left: 1px solid rgba(54, 102, 238, 0.3);
}

.section-card { border: 1px solid var(--advanced-border); border-radius: 8px; margin-bottom: 12px; background: var(--advanced-surface); }
.section-timeline .section-card:last-child { margin-bottom: 0; }
.section-head { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; color: var(--advanced-text-high); }
.section-title-wrap { position: relative; display: flex; align-items: center; gap: 8px; color: inherit; }
.marker {
  position: absolute;
  left: -30px;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid #3666ee;
  background: var(--advanced-surface);
  z-index: 1;
}
.marker.active { border-color: #3666ee; background: var(--advanced-surface); }
.marker.done { border-color: #22c55e; background: #22c55e; color: #fff; }
.section-body { padding: 0 14px 14px 24px; }
.method-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.method-card { position: relative; min-height: 118px; border: 1px solid var(--advanced-border-strong); border-radius: 8px; padding: 12px 10px; background: var(--advanced-surface-soft); cursor: pointer; }
.method-card.is-selected { border-color: var(--advanced-primary); box-shadow: inset 0 0 0 1px var(--advanced-primary); }
.method-check { position: absolute; top: 6px; right: 6px; width: 14px; height: 14px; border-radius: 3px; display: grid; place-items: center; color: var(--advanced-on-primary); background: var(--advanced-primary); }
.method-title { color: var(--advanced-text-high); font-size: 14px; font-weight: 600; line-height: 1.3; }
.method-desc { color: var(--advanced-text-medium); font-size: 11px; line-height: 1.4; }
.method-link { color: var(--advanced-primary); text-decoration: underline; margin-left: 4px; }

.inner-card { border: 1px solid var(--advanced-border-strong); border-radius: 8px; padding: 12px; background: var(--advanced-surface-soft); }
.helper-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.helper-text { color: var(--advanced-text-high); font-size: 13px; }
.link-text { color: var(--advanced-primary); cursor: pointer; }
.input-row { display: flex; gap: 10px; margin-bottom: 8px; }
.flex-1 { flex: 1; }
.muted-note { color: var(--advanced-text-medium); font-size: 12px; }
.ok { color: var(--advanced-success); font-size: 12px; }
.err { color: var(--advanced-error); font-size: 12px; }
.drop-zone { border: 1px dashed var(--advanced-primary); border-radius: 8px; background: var(--advanced-primary-soft); text-align: center; padding: 30px 12px; cursor: pointer; }
.drop-title { color: var(--advanced-primary); font-size: 16px; font-weight: 500; }
.link-note { color: var(--advanced-primary); font-size: 13px; margin-top: 8px; }

.map-card { border: 1px solid var(--advanced-border); border-radius: 8px; background: var(--advanced-surface); margin-bottom: 12px; }
.map-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; padding: 14px; border-bottom: 1px solid var(--advanced-border); }
.map-grid-wrap { display: grid; grid-template-columns: 1.7fr 1fr; gap: 12px; padding: 12px; }
.map-box { border: 1px solid var(--advanced-border-strong); border-radius: 8px; overflow: hidden; background: var(--advanced-surface-soft); }
.map-grid-head { display: grid; grid-template-columns: 1fr 1fr; padding: 10px 12px; font-size: 13px; font-weight: 600; background: var(--advanced-surface-soft-strong); color: var(--advanced-text-high); }
.map-grid-body { padding: 10px; }
.map-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 8px; }
.map-row:last-child { margin-bottom: 0; }
.map-cell { border: 1px solid var(--advanced-border-strong); border-radius: 6px; min-height: 38px; padding: 6px 10px; display: flex; align-items: center; color: var(--advanced-text-high); background: var(--advanced-surface); font-size: 13px; }
.map-right { justify-content: space-between; }
.map-side { border: 1px solid var(--advanced-border-strong); border-radius: 8px; padding: 10px; background: var(--advanced-surface-soft); color: var(--advanced-text-high); }
.unmapped-item { border: 1px solid var(--advanced-primary-soft-strong); border-radius: 6px; padding: 8px 10px; display: flex; justify-content: space-between; gap: 8px; margin-bottom: 8px; background: rgba(var(--v-theme-primary), 0.04); font-size: 13px; }
.flow-hint { color: var(--advanced-text-medium); font-size: 13px; margin-top: 6px; }

.sender-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; padding: 14px; border-bottom: 1px solid var(--advanced-border); color: var(--advanced-text-high); }
.sender-tools { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 12px 14px 0; color: var(--advanced-text-medium); }
.sender-table { padding: 10px 14px 14px; }
.sender-table :deep(table) { color: var(--advanced-text-high); }
.sender-table :deep(thead th) { background: var(--advanced-surface-soft); color: var(--advanced-text-medium); font-size: 12px; text-transform: uppercase; }
.sender-table :deep(tbody td) { border-color: var(--advanced-border) !important; color: var(--advanced-text-high); font-size: 13px; }
.checkbox-col { width: 30px; }
.limit-pill { min-height: 28px; display: inline-flex; align-items: center; border: 1px solid var(--advanced-border-strong); border-radius: 4px; padding: 0 10px; background: var(--advanced-surface); color: var(--advanced-text-high); font-size: 13px; }

.advanced-flow :deep(.v-field) { --v-field-border-opacity: 1; }
.advanced-flow :deep(.v-field__outline) { color: var(--advanced-border-strong); }
.advanced-flow :deep(.v-field__input),
.advanced-flow :deep(.v-field input),
.advanced-flow :deep(.v-field textarea),
.advanced-flow :deep(.v-select__selection-text),
.advanced-flow :deep(.v-tab) { color: var(--advanced-text-high) !important; -webkit-text-fill-color: var(--advanced-text-high) !important; }
.advanced-flow :deep(.v-field input::placeholder),
.advanced-flow :deep(.v-field textarea::placeholder) {
  color: rgba(var(--v-theme-on-surface), 0.38) !important;
  -webkit-text-fill-color: rgba(var(--v-theme-on-surface), 0.38) !important;
  opacity: 0.88;
}
.advanced-flow :deep(.v-field--variant-outlined .v-field__overlay),
.advanced-flow :deep(.v-field--variant-filled .v-field__overlay) { background: transparent; }
.advanced-flow :deep(.v-chip) { color: var(--advanced-text-medium); }

.footer-actions { display: flex; justify-content: flex-end; margin-top: auto; padding-top: 12px; }
.w-220 { max-width: 220px; }

@media (max-width: 1279px) {
  .method-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .map-grid-wrap { grid-template-columns: 1fr; }
}

@media (max-width: 959px) {
  .sender-head,
  .sender-tools,
  .stage-row { flex-direction: column; align-items: stretch; }

  .input-row { flex-direction: column; }
  .section-body { padding-left: 14px; }
  .w-220 { max-width: none; }
}

@media (max-width: 640px) {
  .method-grid { grid-template-columns: 1fr; }
}
</style>
