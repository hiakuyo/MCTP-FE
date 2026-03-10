import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif



// #ifdef VUE3
import { createSSRApp } from 'vue'

// 引入pinia
import * as Pinia from 'pinia';
import { api_store } from './stores/api' 

// 引入uview-plus组件库, h使用hbx下载了up的插件, 所以需要使用对应配置
// 请参考https://uview-plus.jiangruyi.com/components/downloadSetting.html
import uviewPlus from '@/uni_modules/uview-plus'

export function createApp() {
  const app = createSSRApp(App)
  const pinia = Pinia.createPinia()
  app.use(pinia)
  app.config.globalProperties.$api = api_store()
  
  // 记得引入插件后让app use一下
  app.use(uviewPlus)
  return {
    app,
	Pinia: pinia
  }
}
// #endif