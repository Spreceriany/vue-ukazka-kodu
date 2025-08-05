<template>
  <header class="w-full bg-[#f7f6fd] sticky top-0 z-50 ">
    <div class="container h-full mx-auto flex items-center justify-between">
      <NuxtLink to="/">
        <img class=" max-h-24 hidden md:block" src="../assets/img/logo-text.png" alt="">
        <img class=" max-h-20 md:hidden" src="../assets/img/logo.png" alt="">

      </NuxtLink>
      <!-- <nav>
        <ul class="flex space-x-8 text-lg font-bold ">
          <li>
            <NuxtLink to="/blog" class="hover:text-[#50b0ae] cursor-pointer">Blog</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" class="hover:text-[#50b0ae]">About</NuxtLink>
          </li>
          <li v-if="!user">
            <NuxtLink to="/signin" class="hover:text-[#50b0ae]">Login</NuxtLink>
          </li>
          <li v-if="user">
            <NuxtLink to="/profile" class="hover:text-[#50b0ae]">Profile</NuxtLink>
          </li>
          <li v-if="user">
            <NuxtLink to="/applied-projects" class="hover:text-[#50b0ae]">Applied projects</NuxtLink>
          </li>
          <li v-if="user">
            <button @click="signOut()" class="hover:text-[#50b0ae]">Log out</button>
          </li>
          <li v-if="!user">
            <NuxtLink to="/register" class="hover:text-[#50b0ae]">Register</NuxtLink>
          </li>
        </ul>
      </nav> -->

      <nav>
        <ul class="flex space-x-8 text-lg font-bold items-center ">
          <NavbarLink v-for="blok in headerMenu" :key="blok_uid" :menu_link="`/${blok.link.cached_url}`"
            :menu_link_name="blok.link.story.name" :expandend="blok.links" />
          <li v-if="user">
            <button @click="signOut()" class="hover:text-[#50b0ae]">Log out</button>
          </li>
          <li v-if="!user" class="h-16 flex flex-col justify-center">
            <NuxtLink to="/register" class="hover:text-[#50b0ae]">Register</NuxtLink>
          </li>
          <li v-if="!user" class="h-16 flex flex-col justify-center">
            <NuxtLink to="/signin" class="hover:text-[#50b0ae]">Login</NuxtLink>
          </li>
          <li v-if="user" class="h-16 flex flex-col justify-center">
            <NuxtLink to="/profile" class="hover:text-[#50b0ae]">Profile</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import NavbarLink from './NavbarLink.vue';
const user = useSupabaseUser()
const client = useSupabaseClient()
const router = useRouter()
async function signOut() {
  try {
    const { error } = client.auth.signOut()
    if (error) throw error
    router.push('/signin')
  } catch (error) {
    console.log(error)
  }
}

const storyblokApi = useStoryblokApi()
const { data } = await storyblokApi.get('cdn/stories/navigation-bar/', {
  version: 'draft',
  resolve_links: 'url',
})

const headerMenu = ref(null)
headerMenu.value = data.story.content.header_menu
</script>  

<style scoped>
nav a.router-link-active {
  @apply underline underline-offset-4 decoration-4 decoration-[#50b0ae];
}
</style>