import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件
import Home from '../views/Home.vue'
import Order from '../views/Order.vue'
import Message from '../views/Message.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/order',
    name: 'Order',
    component: Order
  },
  {
    path: '/message',
    name: 'Message',
    component: Message
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router