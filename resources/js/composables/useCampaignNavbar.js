const campaignNavbarState = reactive({
  visible: false,
  parent: 'Campaign',
  current: '',
  userName: 'John Doe',
  userRole: 'Admin',
})

export const useCampaignNavbar = () => campaignNavbarState
