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
// 引入uview-plus组件库, h使用hbx下载了up的插件, 所以需要使用对应配置
// 请参考https://uview-plus.jiangruyi.com/components/downloadSetting.html
import uviewPlus from '@/uni_modules/uview-plus'

import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  // 记得引入后让app use一下
  app.use(uviewPlus)
  return {
    app
  }
}
// #endif