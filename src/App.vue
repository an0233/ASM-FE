<script setup>
import { products, initBackToTop } from "./app.js";
import { onMounted } from "vue";

// Nút Back to Top
onMounted(() => {
  initBackToTop("btn-back-to-top");
});
</script>

<template>
  <router-view></router-view>
  <!-- Back to Top -->
  <button
    id="btn-back-to-top"
    type="button"
    class="btn btn-info btn-lg rounded-circle shadow position-fixed bottom-0 end-0 m-4"
  >
    <i class="fa-solid fa-chevron-up text-light"></i>
  </button>
</template>
