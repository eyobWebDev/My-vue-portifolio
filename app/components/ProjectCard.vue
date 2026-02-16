<template>
    <div class=" group cursor-pointer lg:hover:bg-[rgba(255,255,255,.05)]  border-[1px] border-transparent hover:border-[rgba(255,255,255,.1)] rounded-xl lg:p-3 p-2 lg:py-5 flex lg:flex-nowrap md:flex-nowrap flex-wrap lg:shadow lg:gap-5 md:gap-3">

        <div class="lg:w-1/3 lg:flex md:flex hidden md:w-1/3 w-full lg:h-52  relative">
            <img class="absolute rounded w-full border-2 group-hover:border-[rgba(255,255,255,.2)] border-[rgba(255,255,255,.05)] object-cover"  :src="project.images[0]" :alt="project.alt" />
        </div>

        <div class="flex lg:w-2/3 flex-col gap-3">
            <div class="flex font-bold justify-between">
                <a target="_blank" :href="project.url" class="text-xl group-hover:text-green-400/85 flex items-center gap-3 title">{{project.title || ""}} <LucideArrowUpRightFromSquare class="group-hover:scale-110 group-hover:mb-1 group-hover:ml-1 transition-all duration-300" size="15" /></a>
                <div class="rounded-3xl text-sm">{{project.type || ""}}</div>
            </div>

            <div style="letter-spacing: '10px'" class="text-[14px] line-clamp-3 opacity-75">
                {{project.description || ""}}
            </div>

            <div class="flex gap-1.5 font-bold my-2">
                <div v-for="(use, index) in project.uses.slice(0, 3)" :key="index" class="px-2 py-1 text-primary font-light rounded-2xl bg-primary text-xs">{{use}}</div>
                <div class="px-2 py-1 text-primary font-light rounded-2xl bg-primary text-xs">more...</div>
            </div>

            <NuxtLink :to="`/projects/${project.id}`">
                <button class="flex  bg-white/10 p-2 rounded cursor-pointer items-center gap-2 text-sm" ><div>Details</div><ArrowRight size='15' /> </button>
            </NuxtLink>
        </div>

        <div class="lg:hidden md:hidden mt-5 flex w-full">
            <img class="w-52 h-30 rounded border-2 group-hover:border-[rgba(255,255,255,.2)] border-[rgba(255,255,255,.05)] object-cover"  :src="project.images[0]" :alt="project.alt" />
        </div>
    </div>
</template>

<script setup>
import {  ArrowRight, LucideArrowUpRightFromSquare } from 'lucide-vue-next';

const props = defineProps({
    project: Object
})

</script>
<style scoped>

</style>
    
