import { createRouter, createWebHistory } from 'vue-router'
// 导入登录组件
import Login from '../Login.vue'

const routes = [
  // 重点：访问根路径 / 自动跳转到登录页
  {
    path: '/',
    redirect: '/login'
  },
  // 登录路由
  {
    path: '/login',
    component: Login
  },
  {
    path: '/list',
    component: () => import('../List.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// router.beforeEach((to, from, next) => {
//   // 获取 token
//   const token = localStorage.getItem('token')
//   // 如果访问的是登录页，则直接放行
//   if (to.path === '/login') {
//     next()
//   } else {
//     // 如果没有 token，则跳转到登录页
//     if (!token) {
//       next('/login')
//     } else {
//       next()
//     }
//   }
// })

export default router