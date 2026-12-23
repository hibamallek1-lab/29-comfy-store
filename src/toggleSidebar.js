import { getElement } from './utils.js'

const sidebar = getElement('.sidebar')
const sidebarOverlay = getElement('.sidebar-overlay')
const sidebarClose = getElement('.sidebar-close')
const sidebarToggle = getElement('.sidebar-toggle')

const openSidebar = () => {
  sidebar.classList.add('show-sidebar')
  sidebarOverlay.classList.add('show-overlay')
}

const closeSidebar = () => {
  sidebar.classList.remove('show-sidebar')
  sidebarOverlay.classList.remove('show-overlay')
}

sidebarToggle.addEventListener('click', openSidebar)
sidebarClose.addEventListener('click', closeSidebar)
sidebarOverlay.addEventListener('click', closeSidebar)

export { openSidebar, closeSidebar }
