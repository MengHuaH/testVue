import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 用户信息接口
export interface UserInfo {
  id: string
  url: string
  name: string
  avatar: string
  bgUrl: string
  bio: string
  domains: {
    label: string
    type: "instagram" | "twitter" | "youtube" | "tiktok" | "other"
    status: "confirmed" | "unconfirmed"
    value: string
  }[]
}

export const useUserStore = defineStore('user', () => {
  // 静态用户信息
  const userInfo = ref<UserInfo>({
    id: '001',
    url: 'https://www.baidu.com',
    name: 'Chris Wu',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bgUrl: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=200&h=100&fit=crop&crop=face',
    bio: '前端开发工程师',
    domains: [
      {
        label: "Instagram",
        type: "instagram",
        status: "confirmed",
        value: "https://www.instagram.com/chriswu/"
      },
      {
        label: "Twitter",
        type: "twitter",
        status: "confirmed",
        value: "https://twitter.com/chriswu"
      },
      {
        label: "YouTube",
        type: "youtube",
        status: "confirmed",
        value: "https://www.youtube.com/channel/UC1234567890"
      },
      {
        label: "TikTok",
        type: "tiktok",
        status: "confirmed",
        value: "https://www.tiktok.com/@chriswu"
      }]
  })

  // getters
  const getUserInfo = computed(() => userInfo.value)
  const getUserUrl = computed(() => userInfo.value.url)
  const getUserAvatar = computed(() => userInfo.value.avatar)
  const getUserBgUrl = computed(() => userInfo.value.bgUrl)
  const getUserName = computed(() => userInfo.value.name)
  const getUserId = computed(() => userInfo.value.id)
  const getUserBio = computed(() => userInfo.value.bio)
  const getUserDomains = computed(() => userInfo.value.domains)

  // 更新用户信息
  const updateUserInfo = (info: Partial<UserInfo>) => {
    userInfo.value = { ...userInfo.value, ...info, id: userInfo.value.id }
  }

  return {
    // 状态
    userInfo,
    
    // getters
    getUserUrl,
    getUserInfo,
    getUserAvatar,
    getUserBgUrl,
    getUserName,
    getUserId,
    getUserBio,
    getUserDomains,
    // actions
    updateUserInfo
  }
})