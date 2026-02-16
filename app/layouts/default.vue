<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { Github, Twitter, Linkedin } from 'lucide-vue-next';
import NavigationLink from '~/components/NavigationLink.vue';
    const route = useRoute()
    const currentSection = ref("")
    const router = useRouter()

useHead({
    title: "Eyob | Fullstack Developer",
    meta:[
        {name: "description", content: "Portifolio showcasing projects and skills"}
    ]
})

watch(() => route.hash,
  (newValue, oldValue) => {
    currentSection.value = newValue.slice(1, newValue.length)
  }
)

let observer: IntersectionObserver

onMounted(() => {
  const sections = document.querySelectorAll('.page-section')
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id

          // Update URL hash without reloading
          currentSection.value = id
        }
      })
    },
    {
      threshold: 0.6 // triggers when 60% visible
    }
  )

  sections.forEach((section) => observer.observe(section))
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})

</script>

<template>
  <div class="flex lg:flex-row flex-col font-inter lg:gap-20  justify-between">

    <aside class="lg:w-2/5 w-full lg:p-10 p-7 lg:sticky relative top-0 lg:h-screen min-h-52 flex flex-col justify-evenly items-start">
        <div class="flex-col flex gap-1.5 mt-8">
            <div class="lg:text-5xl font-bold text-4xl">Eyob Tilahun</div>
            <div class="lg:text-2xl py-2 lg:font-semibold font-medium">Fullstack Developer.</div>
            <div class="text-md opacity-70 mt-2">I create modern web applications with cutting-edge technologies and exceptional user experiences.</div>
        </div>

        <div class="flex flex-col mt-3 gap-10">
            <div class="flex flex-col gap-5">
                <NavigationLink :active="currentSection == 'about'" name="About" type="section" />
                <NavigationLink :active="currentSection == 'tech-stack'" name="Tech-Stack" type="section" />
                <NavigationLink :active="currentSection == 'projects'" name="Projects" type="section" />
                <NavigationLink :active="currentSection == 'contact'" name="Contact" />
            </div>

            <div class="flex items-center mt-3 text-primary gap-5">
                <div class="mb-2"><a target="_blank"  href="https://github.com/eyobWebDev" class="hover:underline opacity-70 hover:opacity-100"><Github /></a></div>
                <div class="mb-2"><a target="_blank" href="https://x.com/Eyob357" class="hover:underline opacity-70 hover:opacity-100"><Twitter /></a></div>
                <div class="mb-2"><a href="#" class="hover:underline opacity-70 hover:opacity-100"><Linkedin /></a></div>
            </div>
        </div>
    </aside>

    <!-- Main content -->
    <main class="lg:w-1/2 w-full flex-1 lg:p-4 hide-scrollbar">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
    display: none;
}
.hide-scrollbar{
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>