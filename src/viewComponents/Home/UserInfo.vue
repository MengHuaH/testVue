<template>
  <div class="">
    <div class="bg-[#fff] rounded-[12px]">
      <div class="w-full">
        <img
          v-if="userStore.getUserBgUrl"
          :src="userStore.getUserBgUrl"
          alt=""
          class="w-full object-cover rounded-[12px_12px_0_0]"
        />
        <div
          v-else
          class="w-full h-[100px] bg-[#82a6f3] rounded-[12px_12px_0_0]"
        ></div>
      </div>
      <div class="relative w-full h-[50px] flex justify-center">
        <el-avatar
          shape="square"
          :size="100"
          :src="userStore.getUserAvatar"
          class="w-[100px] h-[100px] rounded-[10px] absolute top-[-50px]"
        />
      </div>
      <div class="w-full flex justify-center">
        <span class="text-[16px] font-bold">{{ userStore.getUserName }}</span>
      </div>
      <div class="p-[12px]" v-if="userStore.getUserBio">
        <h2>About me</h2>
        <span class="text-[13px] whitespace-pre-line">{{
          userStore.getUserBio
        }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from "../../store/modules/user";
const userStore = useUserStore();
</script>
<script lang="ts">
export default {
  name: "UserInfoComponent",
};
</script>
