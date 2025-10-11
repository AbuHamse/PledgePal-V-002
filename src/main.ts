import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import PrimeVue from 'primevue/config'


//Moder Apporach 


// 1️⃣ Create the app instance
const app = createApp(App)

// 2️⃣ Install plugins BEFORE mounting
app.use(PrimeVue)

// 3️⃣ Mount the app
app.mount('#app')
