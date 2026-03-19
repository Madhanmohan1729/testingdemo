<script setup>
import avatar1 from '@images/avatars/avatar-1.png'
import CampaignListView from '@/components/campaign/CampaignListView.vue'
import LookalikeDialog from '@/components/campaign/dialogs/LookalikeDialog.vue'
import WorkflowModeDialog from '@/components/campaign/dialogs/WorkflowModeDialog.vue'
import AdvancedCampaignFlow from '@/components/campaign/flows/AdvancedCampaignFlow.vue'
import StandardCampaignFlow from '@/components/campaign/flows/StandardCampaignFlow.vue'
import { useCampaignNavbar } from '@/composables/useCampaignNavbar'

const campaignFilter = ref('all')
const searchQuery = ref('')
const isWorkflowDialogOpen = ref(false)
const workflowMode = ref('standard')
const activeFlow = ref('advanced')
const campaignNavbar = useCampaignNavbar()

const step = ref('list')

const flowStage = ref('method')
const selectedMethod = ref('linkedin')

const methodNotice = ref('')
const uploadNotice = ref('')
const submitNotice = ref('')

const linkedinUrl = ref('')
const linkedinValidationState = ref('idle')
const linkedinValidationMessage = ref('')
const uploadedCsvFile = ref(null)

const isLookalikeDialogOpen = ref(false)
const selectedLookalike = ref('founder')

const senderTab = ref('linkedin')
const senderSearch = ref('')

const standardStep = ref('leads')
const standardCampaignName = ref('')
const standardCampaignType = ref('linkedin-invitation')
const standardOutreachChannel = ref('email-only')
const standardSchedule = ref('mon-fri-9-5')
const standardLinkedinSearchUrl = ref('')
const standardUseWebhook = ref(false)
const standardCsvFile = ref(null)
const standardConnectionMessage = ref('Hi {{first_name}}...')
const standardSaveNotice = ref('')
const standardLaunchNotice = ref('')

let standardFollowupSeed = 0

const createStandardFollowup = (overrides = {}) => ({
  id: `followup-${++standardFollowupSeed}`,
  message: 'Hi {{first_name}}...',
  delayMinutes: 3,
  delayHours: 3,
  delayDays: 3,
  ...overrides,
})

const standardFollowups = ref([createStandardFollowup()])

const filterOptions = [
  { title: 'All', value: 'all' },
  { title: 'Active', value: 'active' },
  { title: 'Draft', value: 'draft' },
]

const importMethods = [
  { id: 'linkedin', title: 'LinkedIn Search', description: '(Basic, Sales Nav, Post, Group or Event URL)', icon: 'tabler-brand-linkedin' },
  { id: 'csv', title: 'Upload CSV File', description: 'Upload LinkedIn profiles via CSV. Download Sample', icon: 'tabler-calendar' },
  { id: 'lead-list', title: 'Lookalike Audience', description: 'Use Lead Finder to find audience.', icon: 'tabler-users' },
  { id: 'webhook', title: 'Inbound Webhook', description: 'Sync leads from zapier, n8n in real time.', icon: 'tabler-refresh' },
]

const mapRows = [
  { contact: 'Full name', csv: 'Full name', count: 35 },
  { contact: 'First name', csv: 'First name', count: 3 },
  { contact: 'Last name', csv: 'Last name', count: 12 },
  { contact: 'Company Name', csv: 'Company Name', count: 36 },
  { contact: 'Position', csv: 'Position', count: 25 },
  { contact: 'Headline', csv: 'Headline', count: 25 },
]

const unmappedWorks = [
  { name: 'Location', left: 9, right: 3 },
  { name: 'Industry', left: 3, right: 3 },
  { name: 'Notes', left: 9, right: 9 },
]

const lookalikeOptions = [
  { id: 'founder', name: 'Founder', users: '1000+ Users in the List' },
  { id: 'tech', name: 'Tech Profiles', users: '1000+ Users in the List' },
]

const standardCampaignTypes = [
  { title: 'LinkedIn Invitation', value: 'linkedin-invitation' },
  { title: 'Profile Visit', value: 'profile-visit' },
  { title: 'Connection Follow-up', value: 'connection-follow-up' },
]

const standardSchedules = [
  { title: 'Mon - Fri 9:00 AM - 5:00 PM', value: 'mon-fri-9-5' },
  { title: 'Mon - Fri 10:00 AM - 6:00 PM', value: 'mon-fri-10-6' },
  { title: 'Custom', value: 'custom' },
]

const standardStepper = [
  { id: 'leads', label: 'Leads List', icon: 'tabler-list-details' },
  { id: 'target', label: 'Target Audience', icon: 'tabler-send' },
  { id: 'campaign', label: 'Campaign', icon: 'tabler-message-2' },
]

const showAdvancedFlow = computed(() => activeFlow.value === 'advanced')
const showStandardFlow = computed(() => activeFlow.value === 'standard')
const selectedLookalikeLabel = computed(() => lookalikeOptions.find(item => item.id === selectedLookalike.value)?.name ?? 'Founder')
const currentFlowTitle = computed(() => showAdvancedFlow.value ? 'Advance Campaign' : 'Standard Campaign')

watchEffect(() => {
  campaignNavbar.visible = true
  campaignNavbar.parent = 'Campaign'
  campaignNavbar.current = step.value === 'flow' ? currentFlowTitle.value : ''
})

onBeforeUnmount(() => {
  campaignNavbar.visible = false
  campaignNavbar.current = ''
})

const resetStandardFlow = () => {
  standardStep.value = 'leads'
  standardCampaignName.value = ''
  standardCampaignType.value = 'linkedin-invitation'
  standardOutreachChannel.value = 'email-only'
  standardSchedule.value = 'mon-fri-9-5'
  standardLinkedinSearchUrl.value = ''
  standardUseWebhook.value = false
  standardCsvFile.value = null
  standardConnectionMessage.value = 'Hi {{first_name}}...'
  standardFollowups.value = [createStandardFollowup()]
  standardSaveNotice.value = ''
  standardLaunchNotice.value = ''
}

const resetAdvancedFlow = () => {
  flowStage.value = 'method'
  selectedMethod.value = 'linkedin'
  methodNotice.value = ''
  uploadNotice.value = ''
  submitNotice.value = ''
  linkedinUrl.value = ''
  linkedinValidationState.value = 'idle'
  linkedinValidationMessage.value = ''
  uploadedCsvFile.value = null
  selectedLookalike.value = 'founder'
  senderTab.value = 'linkedin'
}

const openWorkflowDialog = () => {
  workflowMode.value = 'standard'
  isWorkflowDialogOpen.value = true
}

const continueWorkflowSelection = () => {
  isWorkflowDialogOpen.value = false
  step.value = 'flow'
  activeFlow.value = workflowMode.value
  standardSaveNotice.value = ''
  standardLaunchNotice.value = ''

  if (showAdvancedFlow.value)
    resetAdvancedFlow()
  else
    resetStandardFlow()
}

const selectImportMethod = id => {
  selectedMethod.value = id
  methodNotice.value = ''
}

const validateLinkedinSearch = () => {
  const url = linkedinUrl.value.trim()
  if (!url) {
    linkedinValidationState.value = 'error'
    linkedinValidationMessage.value = 'Please paste a LinkedIn search URL before validating.'
    return false
  }

  if (!/^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(url)) {
    linkedinValidationState.value = 'error'
    linkedinValidationMessage.value = 'Enter a valid LinkedIn URL (linkedin.com).'
    return false
  }

  linkedinValidationState.value = 'success'
  linkedinValidationMessage.value = 'LinkedIn search URL validated successfully.'
  return true
}

const setCsvFile = file => {
  if (!file)
    return

  uploadedCsvFile.value = file
  uploadNotice.value = ''
}

const openLookalikeDialog = () => {
  if (selectedMethod.value !== 'lead-list') {
    methodNotice.value = 'Select Lookalike Audience to continue.'
    return
  }

  isLookalikeDialogOpen.value = true
}

const selectLookalikeAndContinue = () => {
  isLookalikeDialogOpen.value = false
  flowStage.value = 'sender'
}

const submitCampaignFlow = () => {
  submitNotice.value = `Sender profile step submitted with ${selectedLookalikeLabel.value} list.`
}

const handleNext = () => {
  if (!showAdvancedFlow.value)
    return

  methodNotice.value = ''
  uploadNotice.value = ''
  submitNotice.value = ''

  if (flowStage.value === 'method') {
    if (selectedMethod.value === 'linkedin') flowStage.value = 'linkedin'
    else if (selectedMethod.value === 'csv') flowStage.value = 'csv-upload'
    else if (selectedMethod.value === 'lead-list') flowStage.value = 'lookalike'
    else methodNotice.value = 'Inbound Webhook is not available in this flow yet.'
    return
  }

  if (flowStage.value === 'linkedin') {
    if (!validateLinkedinSearch())
      return

    selectedMethod.value = 'csv'
    flowStage.value = 'csv-upload'
    return
  }

  if (flowStage.value === 'csv-upload') {
    if (!uploadedCsvFile.value) {
      uploadNotice.value = 'Upload a CSV file before continuing.'
      return
    }

    flowStage.value = 'csv-map'
    return
  }

  if (flowStage.value === 'csv-map') {
    selectedMethod.value = 'lead-list'
    flowStage.value = 'lookalike'
    return
  }

  if (flowStage.value === 'lookalike')
    openLookalikeDialog()
}

const setStandardCsvFile = file => {
  if (!file)
    return

  standardCsvFile.value = file
  standardSaveNotice.value = ''
}

const standardContinue = () => {
  standardSaveNotice.value = ''
  standardLaunchNotice.value = ''

  if (standardStep.value === 'leads') {
    standardStep.value = 'target'
    return
  }

  if (standardStep.value === 'target')
    standardStep.value = 'campaign'
}

const standardBack = () => {
  standardSaveNotice.value = ''
  standardLaunchNotice.value = ''

  if (standardStep.value === 'campaign') {
    standardStep.value = 'target'
    return
  }

  if (standardStep.value === 'target')
    standardStep.value = 'leads'
}

const saveStandardDraft = () => {
  standardSaveNotice.value = 'Campaign saved as draft.'
}

const launchStandardCampaign = () => {
  standardLaunchNotice.value = 'Campaign launched successfully.'
}
</script>

<template>
  <div class="campaign-page">
    <VContainer fluid class="campaign-container">
      <VCard v-if="step === 'list'" flat rounded="lg" class="surface-card list-card">
        <CampaignListView
          v-model:campaign-filter="campaignFilter"
          v-model:search-query="searchQuery"
          :filter-options="filterOptions"
          @new-campaign="openWorkflowDialog"
        />
      </VCard>

      <VCard v-else flat rounded="lg" class="surface-card flow-card">
        <AdvancedCampaignFlow
          v-if="showAdvancedFlow"
          :flow-stage="flowStage"
          :selected-method="selectedMethod"
          :import-methods="importMethods"
          :map-rows="mapRows"
          :unmapped-works="unmappedWorks"
          :method-notice="methodNotice"
          :upload-notice="uploadNotice"
          :submit-notice="submitNotice"
          v-model:linkedin-url="linkedinUrl"
          :linkedin-validation-state="linkedinValidationState"
          :linkedin-validation-message="linkedinValidationMessage"
          :uploaded-csv-file="uploadedCsvFile"
          v-model:sender-tab="senderTab"
          v-model:sender-search="senderSearch"
          :avatar-src="avatar1"
          @select-method="selectImportMethod"
          @validate-linkedin="validateLinkedinSearch"
          @csv-file-selected="setCsvFile"
          @next="handleNext"
          @previous="flowStage = 'lookalike'"
          @submit="submitCampaignFlow"
        />

        <StandardCampaignFlow
          v-else-if="showStandardFlow"
          :step="standardStep"
          :stepper="standardStepper"
          v-model:campaign-name="standardCampaignName"
          v-model:campaign-type="standardCampaignType"
          :campaign-types="standardCampaignTypes"
          v-model:outreach-channel="standardOutreachChannel"
          v-model:schedule="standardSchedule"
          :schedules="standardSchedules"
          v-model:linkedin-search-url="standardLinkedinSearchUrl"
          :csv-file="standardCsvFile"
          v-model:use-webhook="standardUseWebhook"
          v-model:connection-message="standardConnectionMessage"
          v-model:followups="standardFollowups"
          :save-notice="standardSaveNotice"
          :launch-notice="standardLaunchNotice"
          @csv-file-selected="setStandardCsvFile"
          @continue="standardContinue"
          @back="standardBack"
          @save-draft="saveStandardDraft"
          @launch="launchStandardCampaign"
        />
      </VCard>
    </VContainer>

    <WorkflowModeDialog
      v-model="isWorkflowDialogOpen"
      v-model:workflow-mode="workflowMode"
      @continue="continueWorkflowSelection"
    />

    <LookalikeDialog
      v-model="isLookalikeDialogOpen"
      :lookalike-options="lookalikeOptions"
      v-model:selected-lookalike="selectedLookalike"
      @select="selectLookalikeAndContinue"
    />
  </div>
</template>

<style scoped lang="scss">
.campaign-page { min-height: 100%; background: rgb(var(--v-theme-background)); }
.campaign-container { padding: 10px 10px 16px; }
.surface-card { border: 1px solid rgba(var(--v-theme-on-surface), 0.07); background: rgb(var(--v-theme-surface)); }
.list-card { min-height: calc(100vh - 138px); padding: 16px; }
.flow-card { min-height: calc(100vh - 138px); padding: 12px 14px; display: flex; flex-direction: column; }
</style>
