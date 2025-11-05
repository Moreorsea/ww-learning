import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { customRouter } from '../router/Router'
import i18nPlugin from '../plugins/i18n';
import App from './App.vue'

import CustomRouterLink from './components/CustomRouterLink.vue';
import CustomRouterView from './components/CustomRouterView.vue'

const app = createApp(App)

app.component('CustomRouterLink', CustomRouterLink)
app.component('CustomRouterView', CustomRouterView)

app.use(createPinia())
app.use(customRouter)
app.use(i18nPlugin, {
  greetings: {
    hello: 'Hello'
  }
})

app.mount('#app')

// const app2 = createApp(HelloWorld)

// app2.mount('#app1')
