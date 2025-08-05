<template>
  <main class="">
    <!-- <Header /> -->
    <!-- <slot /> -->
    <div
      class="h-screen flex items-center justify-center text-center bg-primary px-4"
    >
      <img
        src="../assets/img/logo-white.svg"
        class="logo w-20 h-20 md:w-40 md:h-40"
        alt=""
      />
      <div class="max-w-[500px] text-white">
        <h2 class="mb-6 text-4xl md:text-7xl">Launching soon</h2>
        <h1 class="mb-6 text-lg">
          Unlock your potential at Pangaea Youth Network
        </h1>
        <p class="mb-20">
          Pangaea Youth Network is a dynamic Danish NGO on a mission to empower
          young people. We do this by offering a variety of relevant courses,
          workshops, and local events designed to help you.
        </p>
        <div class="flex justify-center gap-3">
          <a href="">
            <img src="../assets/img/facebook.svg" class="h-8 w-8" alt="" />
          </a>
          <a href="">
            <img src="../assets/img/instagram.svg" class="h-8 w-8" alt="" />
          </a>
          <a href="">
            <img src="../assets/img/whatsapp.svg" class="h-8 w-8" alt="" />
          </a>
        </div>
      </div>
    </div>
  </main>

  <div class="text-center mt-8 px-4">
    <Newsletter />
  </div>

  <Footer class="px-4" />
</template>

<script setup>
import Newsletter from "../components/Newsletter.vue";
import Footer from "../components/Footer.vue";
</script>

<style scoped>
.logo {
  @apply fixed -top-2 left-4;
}
</style>
