import { createApp } from 'vue'
//import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'chart.js/auto'
import App from './App.vue'
import { router } from './routes/router.js'



createApp(App).use(router).mount('#app')
