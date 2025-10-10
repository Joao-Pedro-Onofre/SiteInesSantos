import { createApp } from 'vue'
import App from './App.vue'

// Global CSS from npm
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/css/tailwind.css'
import 'aos/dist/aos.css'

// Your site styles
import './assets/css/main.css'
import './assets/css/MyStyles.css'
import './assets/css/experience.css'

// Only Bootstrap's JS globally

import { initTemplate } from './assets/js/template-init'
initTemplate()

createApp(App).mount('#app')
