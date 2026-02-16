<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ArrowLeft, ExternalLink, Github } from 'lucide-vue-next'
import { projects } from '~/constants/projects'
import {ref} from 'vue'

const active = ref(0)
const route = useRoute()
const project = projects.filter(project => project.id == route.params.id)[0]

const setActive = (value : number) => {
    active.value = value
}

definePageMeta({
    layout: false
})

useHead({
  title: `Fullstack Project - ${project?.title}`,
  meta: [
    {name: "description", content: "Detailed description of the selected project."}
  ]
})
</script>

<template>
  <div class="min-h-screen w-full  text-white">
    <div class="max-w-6xl mx-auto px-6 pt-10">
      <NuxtLink to="/#projects" class="inline-flex items-center gap-2 text-gray-400 hover:text-white transition">
        <ArrowLeft class="w-4 h-4" />
        Back to Projects List
      </NuxtLink>
    </div>


    <section class="max-w-6xl mx-auto lg:px-6 px-4 py-12 grid lg:grid-cols-2 gap-5">

      <div>
        <h1 class="text-4xl lg:text-5xl font-bold mb-4">{{ project?.title }}</h1>
        <p class="text-gray-400 mb-6">{{ project?.subtitle }}</p>

        <div class="flex flex-wrap gap-3 mb-6">
          <span v-for="tech in project?.uses" :key="tech" class="px-3 py-1 text-sm text-primary font-light rounded-2xl bg-primary ">
            {{ tech }}
          </span>
        </div>

        <div class="flex gap-4">
          <a :href="project?.url" target="_blank" class="px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg flex items-center gap-2 transition"> <ExternalLink class="w-4 h-4" />Live Demo</a>

          <a :href="project?.github" target="_blank" class="px-5 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center gap-2 transition"><Github class="w-4 h-4" />Source Code</a>
        </div>

      </div>

      <div class="lg:px-2">
        <div class="aspect-[16/10] lg:w-full overflow-hidden lg:h-80 rounded-xl relative shadow-xl bg-neutral-100">
            <img :src="project?.images[active]" alt="Project image" class="rounded-xl absolute shadow-2xl border h-full w-full  object-cover transition-opacity duration-300 border-gray-800"/>
          </div>

          <div class="mt-4 flex gap-3 lg:px-2 lg:overflow-x-auto flex-wrap py-2">
            <button v-for="(img, index) in project?.images" :key="index" @click="setActive(index)" :class="`relative h-10 w-16 flex-shrink-0 overflow-hidden rounded-lg transition ${active === index ? 'ring-2 ring-[hsl(164,96%,30%)]' : 'opacity-60 hover:opacity-100' } `">
                <img :src="img" alt="Project Image" className="h-full w-fullobject-cover" />
              </button>
          </div>
      </div>

    </section>

    <section class="max-w-4xl px-5  lg:mx-auto py-16">
      <h2 class="text-2xl font-semibold mb-6">Project Overview</h2>
      <p class="text-gray-400 leading-relaxed whitespace-pre-line">{{ project?.description }}</p>
    </section>

    <section class="max-w-4xl mx-auto px-4 pb-20">
      <h2 class="text-2xl font-semibold mb-6">Key Features</h2>

      <ul class="grid md:grid-cols-2 gap-6">
        <li v-for="feature in project?.features" :key="`${feature.title}`" class="bg-gray-900 p-6 rounded-xl border border-gray-800 space-y-4">
            <component :is="feature.icon" :size="40" class="text-green-500/70 rounded bg-green-500/10 p-2"></component>
            <div class="font-bold opacity-90">{{feature.title}}</div>
            <ul class="space-y-2">
                <li class="text-sm opacity-70 ml-2" v-for="(subtitle, index) in feature.subtitles" :key="index">{{subtitle}}</li>
            </ul>
        </li>
      </ul>
    </section>

  </div>
</template>