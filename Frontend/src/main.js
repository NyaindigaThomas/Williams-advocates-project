import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { auth } from './stores/auth..js'
// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
   icons: {
    defaultSet: 'mdi', // This is already the default value - only for display purposes
  },
  
  theme: {
    defaultTheme:'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: "#6D1A2B", 
          secondary: "#ffffff"
        }
      },
    },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use (vuetify)


app.mount('#app')
auth.load() // restore the signed-in user, if any
createApp(App).use(router).use(vuetify).mount('#app')