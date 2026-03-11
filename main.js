import App from './App'
// 引入自定义下拉
import fui from '~@/common/fui-app'
// 引入自定义导航栏
import nv from "~@/components/pyh-nv/pyh-nv.vue";
// #ifndef VUE3
import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false
Vue.prototype.fui = fui
Vue.prototype.pyh-nv = nv
App.mpType = 'app'

const app = new Vue({
    ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
	app.config.globalProperties.fui = fui;
	app.component('pyh-nv',nv)
app.component('fui',fui)
  return {
    app
  }
}
// #endif
