<script setup>
import navItems from '@/navigation/vertical'
import { useCampaignNavbar } from '@/composables/useCampaignNavbar'
import avatar1 from '@images/avatars/avatar-1.png'
import Footer from '@/layouts/components/Footer.vue'
import { useConfigStore } from '@core/stores/config'

// @layouts plugin
import { VerticalNavLayout } from '@layouts'

const configStore = useConfigStore()
const campaignNavbar = useCampaignNavbar()
const preferredColorScheme = usePreferredColorScheme()

configStore.isVerticalNavCollapsed = false

const activeSidebarTheme = computed(() => {
  if (configStore.theme === 'system')
    return preferredColorScheme.value === 'dark' ? 'dark' : 'light'

  return configStore.theme
})

const setSidebarTheme = theme => {
  configStore.theme = theme
}
</script>

<template>
  <VerticalNavLayout :nav-items="navItems">
    <template #vertical-nav-header>
      <RouterLink
        to="/"
        class="sidebar-brand"
      >
        <span class="sidebar-brand-mark">
          <VIcon
            icon="tabler-check"
            size="9"
          />
        </span>
        <span class="sidebar-brand-text">Frontend Task</span>
      </RouterLink>
    </template>

    <template #navbar="{ toggleVerticalOverlayNavActive }">
      <div class="layout-navbar-shell">
        <IconBtn
          id="vertical-nav-toggle-btn"
          class="ms-n3 d-lg-none"
          @click="toggleVerticalOverlayNavActive(true)"
        >
          <VIcon
            size="26"
            icon="tabler-menu-2"
          />
        </IconBtn>

        <div v-if="campaignNavbar.visible" class="campaign-navbar">
          <div class="campaign-navbar-breadcrumbs">
            <span class="campaign-navbar-link">{{ campaignNavbar.parent }}</span>

            <template v-if="campaignNavbar.current">
              <VIcon icon="tabler-chevron-right" size="11" class="campaign-navbar-separator" />
              <span class="campaign-navbar-current">{{ campaignNavbar.current }}</span>
            </template>
          </div>

          <div class="campaign-navbar-user">
            <div class="campaign-navbar-user-copy">
              <p class="campaign-navbar-user-name">
                {{ campaignNavbar.userName }}
              </p>
              <p class="campaign-navbar-user-role">
                {{ campaignNavbar.userRole }}
              </p>
            </div>

            <VBadge
              dot
              location="bottom right"
              offset-x="2"
              offset-y="2"
              color="success"
            >
              <VAvatar size="22" class="campaign-navbar-avatar">
                <VImg :src="avatar1" />
              </VAvatar>
            </VBadge>
          </div>
        </div>
      </div>
    </template>

    <slot />

    <template #after-vertical-nav-items>
      <div class="sidebar-footer-panel">
        <div class="sidebar-user-card">
          <VAvatar
            size="28"
            class="sidebar-user-avatar"
          >
            <VImg :src="avatar1" />
          </VAvatar>

          <div class="sidebar-user-copy">
            <p class="sidebar-user-name">
              John Doe
            </p>
            <p class="sidebar-user-email">
              john.doe@gmail.com
            </p>
          </div>

          <RouterLink
            to="/login"
            class="sidebar-logout-btn"
            aria-label="Logout"
          >
            <VIcon
              icon="tabler-logout"
              size="14"
            />
          </RouterLink>
        </div>

        <div
          class="sidebar-theme-toggle"
          role="group"
          aria-label="Theme switcher"
        >
          <button
            type="button"
            class="sidebar-theme-btn"
            :class="{ active: activeSidebarTheme === 'light' }"
            @click="setSidebarTheme('light')"
          >
            <VIcon
              icon="tabler-sun-high"
              size="12"
            />
            <span>Light</span>
          </button>

          <button
            type="button"
            class="sidebar-theme-btn"
            :class="{ active: activeSidebarTheme === 'dark' }"
            @click="setSidebarTheme('dark')"
          >
            <VIcon
              icon="tabler-moon-stars"
              size="12"
            />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </template>

    <template #footer>
      <Footer />
    </template>
  </VerticalNavLayout>
</template>

<style lang="scss" scoped>
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 0.4375rem;
  color: rgba(var(--v-theme-on-surface), 0.88);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
  text-decoration: none;
}

.sidebar-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 0.25rem;
  background: rgba(var(--v-theme-primary), 0.08);
  color: rgb(var(--v-theme-primary));
  inline-size: 1rem;
  block-size: 1rem;
  flex-shrink: 0;
}

.sidebar-brand-text {
  white-space: nowrap;
}

.sidebar-footer-panel {
  padding: 0.75rem;
}

.sidebar-user-card {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.06);
  border-radius: 0.5rem;
  background: rgba(var(--v-theme-primary), 0.04);
  padding: 0.5rem;
}

.sidebar-user-avatar {
  flex-shrink: 0;
}

.sidebar-user-copy {
  min-inline-size: 0;
  flex: 1;
}

.sidebar-user-name,
.sidebar-user-email {
  overflow: hidden;
  margin: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-user-name {
  color: rgba(var(--v-theme-on-surface), 0.88);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
}

.sidebar-user-email {
  margin-top: 0.125rem;
  color: rgba(var(--v-theme-on-surface), 0.5);
  font-size: 0.625rem;
  line-height: 1.2;
}

.sidebar-logout-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08);
  border-radius: 0.375rem;
  color: rgba(var(--v-theme-on-surface), 0.54);
  inline-size: 1.75rem;
  block-size: 1.75rem;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.sidebar-logout-btn:hover {
  border-color: rgba(var(--v-theme-primary), 0.18);
  background: rgba(var(--v-theme-primary), 0.08);
  color: rgb(var(--v-theme-primary));
}

.sidebar-theme-toggle {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.25rem;
  margin-top: 0.75rem;
  padding: 0.25rem;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.06);
  border-radius: 999px;
  background: rgba(var(--v-theme-on-surface), 0.03);
}

.sidebar-theme-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: rgba(var(--v-theme-on-surface), 0.64);
  cursor: pointer;
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1;
  min-block-size: 1.75rem;
  padding: 0 0.5rem;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.sidebar-theme-btn.active {
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  color: rgba(var(--v-theme-on-surface), 0.88);
}

.layout-navbar-shell {
  display: flex;
  align-items: center;
  inline-size: 100%;
  block-size: 100%;
}

.campaign-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  inline-size: 100%;
}

.campaign-navbar-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.3125rem;
  min-inline-size: 0;
}

.campaign-navbar-link,
.campaign-navbar-current {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.8125rem;
  line-height: 1;
}

.campaign-navbar-link {
  color: rgb(var(--v-theme-primary));
  font-weight: 500;
}

.campaign-navbar-separator {
  color: rgba(var(--v-theme-on-surface), 0.38);
  flex-shrink: 0;
}

.campaign-navbar-current {
  color: rgba(var(--v-theme-on-surface), 0.76);
  font-weight: 500;
}

.campaign-navbar-user {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.campaign-navbar-user-copy {
  text-align: end;
}

.campaign-navbar-user-name,
.campaign-navbar-user-role {
  margin: 0;
  line-height: 1.1;
}

.campaign-navbar-user-name {
  color: rgba(var(--v-theme-on-surface), 0.84);
  font-size: 0.625rem;
  font-weight: 500;
}

.campaign-navbar-user-role {
  color: rgba(var(--v-theme-on-surface), 0.48);
  font-size: 0.5rem;
}

.campaign-navbar-avatar {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.06);
}

:deep(.layout-vertical-nav) {
  border-inline-end: 1px solid rgba(var(--v-theme-on-surface), 0.06);
  background: rgb(var(--v-theme-surface));
  box-shadow: none;
}

:deep(.layout-wrapper.layout-nav-type-vertical .layout-navbar) {
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.05);
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
}

:deep(.layout-wrapper.layout-nav-type-vertical .layout-navbar .navbar-content-container) {
  padding-inline: 1rem;
}

:deep(.layout-vertical-nav .nav-header) {
  min-block-size: auto;
  padding: 1rem 0.75rem 0.875rem;
}

:deep(.layout-vertical-nav .header-action) {
  display: none;
}

:deep(.layout-vertical-nav .vertical-nav-content) {
  padding-bottom: 0.25rem;
}

:deep(.layout-vertical-nav .nav-items) {
  margin: 0;
  list-style: none;
  padding: 0 0.75rem;
}

:deep(.layout-vertical-nav .nav-items > li) {
  list-style: none;
}

:deep(.layout-vertical-nav .nav-link) {
  margin: 0;
}

:deep(.layout-vertical-nav .nav-link + .nav-link) {
  margin-top: 0.25rem;
}

:deep(.layout-vertical-nav .nav-link > a) {
  min-block-size: 2.25rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.4375rem;
  color: rgba(var(--v-theme-on-surface), 0.7);
  font-size: 0.75rem;
  font-weight: 500;
  gap: 0.5rem;
}

:deep(.layout-vertical-nav .nav-link .nav-item-icon) {
  color: currentColor;
  font-size: 1rem;
  opacity: 1;
}

:deep(.layout-vertical-nav .nav-link .nav-item-title) {
  line-height: 1;
}

:deep(.layout-vertical-nav .nav-link > a.router-link-exact-active) {
  background: rgb(var(--v-theme-primary));
  box-shadow: none;
  color: rgb(var(--v-theme-on-primary));
}

:deep(.layout-vertical-nav .nav-link > a.router-link-exact-active .nav-item-icon) {
  color: rgb(var(--v-theme-on-primary));
}

:deep(.layout-vertical-nav .vertical-nav-items-shadow) {
  display: none;
}

@media (max-width: 640px) {
  .campaign-navbar-user-copy {
    display: none;
  }

  .campaign-navbar-link,
  .campaign-navbar-current {
    font-size: 0.75rem;
  }
}
</style>
