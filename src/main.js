import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 引入mock文件
import "../src/apis/mock"
import api from './apis/api'
import App from './App.vue'
import "@/assets/less/index.less"
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const pinia = createPinia()
const app = createApp(App)
app.config.globalProperties.$api = api
app.use(pinia)
app.use(ElementPlus)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(router).mount('#app');





