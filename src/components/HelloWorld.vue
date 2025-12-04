
<template>
  <div class="bg-white rounded-xl shadow-md p-6 max-w-lg w-full mt-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ msg }}</h1>

    <div class="bg-blue-50 rounded-lg p-4 mb-4">
      <button 
        type="button" 
        @click="count++" 
        class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition duration-200"
      >
        count is {{ count }}
      </button>
      <p class="text-gray-600 mt-2">
        Edit
        <code class="bg-gray-100 px-2 py-1 rounded text-sm">components/HelloWorld.vue</code> to test HMR
      </p>
    </div>

    <div class="space-y-2 text-gray-700">
      <p>
        Check out
        <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
          class="text-blue-500 hover:text-blue-600 underline">create-vue</a
        >, the official Vue + Vite starter
      </p>
      <p>
        Learn more about IDE Support for Vue in the
        <a
          href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
          target="_blank"
          class="text-blue-500 hover:text-blue-600 underline"
          >Vue Docs Scaling up Guide</a
        >.
      </p>
      <p class="text-gray-500 italic">Click on the Vite and Vue logos to learn more</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ msg: string }>()

const count = ref(0)
</script>


<style scoped>
.read-the-docs {
  color: #888;
}
</style>
