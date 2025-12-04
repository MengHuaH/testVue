<template>
  <el-row :gutter="20">
    <el-col :span="!layoutStore.isMobile ? 16 : 24">
      <Card title="Become a creator">
        <el-form
          :label-position="['top']"
          label-width="auto"
          :model="UserInfo"
          style="max-width: 600px"
          ref="formRef"
        >
          <SetpItem :index="1" title="Choose your URL" :showLifeBorder="true">
            <el-form-item>
              <el-input v-model="UserInfo.url" />
            </el-form-item>
          </SetpItem>
          <SetpItem :index="2" title="Username" :showLifeBorder="true">
            <el-form-item>
              <el-input v-model="UserInfo.name" />
            </el-form-item>
          </SetpItem>
          <SetpItem
            :index="3"
            title="Profile Background"
            :showLifeBorder="true"
          >
            <div class="flex items-center gap-[20px] flex-wrap">
              <el-form-item>
                <el-upload
                  class="avatar-uploader"
                  action="#"
                  :show-file-list="false"
                  :http-request="handleLocalAvatarUpload"
                  :before-upload="beforeUpload"
                  v-model="UserInfo.avatar"
                >
                  <img
                    v-if="UserInfo.avatar"
                    :src="UserInfo.avatar"
                    class="avatar"
                    width="100"
                    height="100"
                  />
                  <div
                    v-else
                    class="w-[100px] h-[100px] flex items-center justify-center border-1 border-dashed border-[#b7b7b7] rounded-[10px]"
                  >
                    <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                  </div>
                </el-upload>
              </el-form-item>
              <el-form-item>
                <el-upload
                  class="bgUrl-uploader"
                  action="#"
                  :show-file-list="false"
                  :http-request="handleLocalBgUpload"
                  :before-upload="beforeUpload"
                  v-model="UserInfo.bgUrl"
                >
                  <img
                    v-if="UserInfo.bgUrl"
                    :src="UserInfo.bgUrl"
                    class="bgUrl"
                    width="200"
                    height="100"
                  />
                  <div
                    v-else
                    class="w-[200px] h-[100px] flex items-center justify-center border-1 border-dashed border-[#b7b7b7] rounded-[10px]"
                  >
                    <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                  </div>
                </el-upload>
              </el-form-item>
            </div>
          </SetpItem>
          <SetpItem :index="4" title="About me" :showLifeBorder="true">
            <el-form-item>
              <el-input
                type="textarea"
                maxlength="500"
                rows="4"
                placeholder="Please input"
                show-word-limit
                v-model="UserInfo.bio"
              />
            </el-form-item>
          </SetpItem>
          <SetpItem :index="5" title="Social Media" :showLifeBorder="true">
            <div class="flex flex-col gap-[20px]">
              <div class="flex flex-wrap gap-[10px]">
                <el-button type="primary" @click="addDomain('instagram')">
                  Instagram
                </el-button>
                <el-button type="primary" @click="addDomain('twitter')">
                  Twitter
                </el-button>
                <el-button type="primary" @click="addDomain('youtube')">
                  YouTube
                </el-button>
                <el-button type="primary" @click="addDomain('tiktok')">
                  TikTok
                </el-button>
                <el-button type="primary" @click="addDomain('other')">
                  Other
                </el-button>
              </div>
              <el-form-item
                v-for="(domain, index) in UserInfo.domains"
                :key="index"
                :label="domain.label"
                :prop="'domains.' + index + '.value'"
                :rules="[
                  {
                    required: true,
                    message: '请输入域名',
                    trigger: ['blur', 'change'],
                  },
                ]"
                label-position="left"
              >
                <div
                  class="w-full flex items-center justify-between gap-[10px]"
                >
                  <el-input v-model="domain.value" />
                  <div class="w-[100px]">
                    <el-button
                      v-if="domain.status === 'confirmed'"
                      class="mt-2"
                      @click.prevent="removeDomain(domain)"
                    >
                      <el-icon><DeleteFilled /></el-icon>
                    </el-button>
                    <el-button
                      v-else
                      class="mt-2"
                      @click.prevent="confirmDomain(domain, formRef)"
                    >
                      confirm
                    </el-button>
                  </div>
                </div>
              </el-form-item>
            </div>
          </SetpItem>
          <SetpItem :index="6" title="Tags" :showLifeBorder="false">
            <el-form-item>
              <div class="flex flex-wrap gap-[10px]">
                <el-tag
                  v-for="item in tags"
                  :key="item.label"
                  :type="item.type"
                  effect="plain"
                >
                  {{ item.label }}
                </el-tag>
              </div>
            </el-form-item>

            <el-button
              class="mt-2 mt-[20px]"
              type="primary"
              round
              @click.prevent="handleSubmit()"
            >
              continue
            </el-button>
          </SetpItem>
        </el-form>
      </Card>
    </el-col>
    <el-col v-if="!layoutStore.isMobile" :span="8">
      <UserInfoComponent />
      <!-- <ScreenInfo /> -->
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import type { FormInstance } from "element-plus";
import { type UserInfo, useUserStore } from "../store/modules/user";
import SetpItem from "../components/SetpItem.vue";
import Card from "../components/Card.vue";
import { Plus, DeleteFilled } from "@element-plus/icons-vue";
import UserInfoComponent from "../viewComponents/Home/UserInfo.vue";
import { useLayoutStore } from "../store/modules/layout";

const layoutStore = useLayoutStore();

const formRef = ref<FormInstance>();
// 表单数据
const UserInfo = ref<UserInfo>({
  id: "",
  url: "",
  name: "",
  avatar: "",
  bgUrl: "",
  bio: "",
  domains: [],
});
// 标签
const tags = ref([
  { label: "Vue", type: "primary" },
  { label: "TypeScript", type: "success" },
  { label: "Element Plus", type: "info" },
  { label: "Vuex", type: "warning" },
  { label: "Vue Router", type: "danger" },
  { label: "Vue", type: "primary" },
  { label: "TypeScript", type: "success" },
  { label: "Element Plus", type: "info" },
  { label: "Vuex", type: "warning" },
  { label: "Vue Router", type: "danger" },
  { label: "Vue", type: "primary" },
  { label: "TypeScript", type: "success" },
  { label: "Element Plus", type: "info" },
  { label: "Vuex", type: "warning" },
  { label: "Vue Router", type: "danger" },
]);

import type { UploadProps } from "element-plus";

const handleLocalAvatarUpload = (options: { file: File }) => {
  const file = options.file;
  const reader = new FileReader();

  // 读取文件为Base64格式
  reader.readAsDataURL(file);

  // 读取完成后赋值预览
  reader.onload = (e) => {
    console.log(e.target?.result);
    UserInfo.value.avatar = e.target?.result as string;
  };

  // 读取失败处理
  reader.onerror = () => {
    ElMessage.error("图片读取失败，请重试");
  };
};
const handleLocalBgUpload = (options: { file: File }) => {
  const file = options.file;
  const reader = new FileReader();

  // 读取文件为Base64格式
  reader.readAsDataURL(file);

  // 读取完成后赋值预览
  reader.onload = (e) => {
    console.log(e.target?.result);
    UserInfo.value.bgUrl = e.target?.result as string;
  };

  // 读取失败处理
  reader.onerror = () => {
    ElMessage.error("图片读取失败，请重试");
  };
};
const beforeUpload: UploadProps["beforeUpload"] = (rawFile) => {
  if (rawFile.type !== "image/jpeg" && rawFile.type !== "image/png") {
    ElMessage.error("Avatar picture must be JPG or PNG format!");
    return false;
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error("Avatar picture size can not exceed 2MB!");
    return false;
  }
  return true;
};
const addDomain = (
  type: "instagram" | "twitter" | "youtube" | "tiktok" | "other"
) => {
  UserInfo.value.domains.push({
    label: type.charAt(0).toUpperCase() + type.slice(1),
    type,
    status: "unconfirmed",
    value: "",
  });
};
const removeDomain = (item: any) => {
  const index = UserInfo.value.domains.indexOf(item);
  if (index !== -1) {
    UserInfo.value.domains.splice(index, 1);
  }
};

const confirmDomain = (item: any, formRef: FormInstance | undefined) => {
  const a = formRef?.validateField(
    `domains.${UserInfo.value.domains.indexOf(item)}.value`
  );
  if (a instanceof Promise) {
    a.then((res) => {
      if (res) {
        // 更新状态为已确认
        item.status = "confirmed";
        ElMessage.success(`域名 ${item.value} 验证成功`);
      }
    });
    return;
  }
};

// 表单提交处理
const handleSubmit = () => {
  console.log(UserInfo.value);
  useUserStore().updateUserInfo(UserInfo.value);
  ElMessage.success(`表单提交成功！用户名：${UserInfo.value.name}`);
};

// 表单重置
const handleReset = () => {
  UserInfo.value = {
    id: "",
    url: "",
    name: "",
    avatar: "",
    bgUrl: "",
    bio: "",
    domains: [],
  };
  ElMessage.info("表单已重置");
};
</script>

<style scoped>
/* 首页特定样式 */
.el-form-item {
  margin-bottom: 0px;
}
.el-button + .el-button {
  margin-left: 0px;
}
</style>
