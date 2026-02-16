<template>
    <div id="projects" class="page-section opacity-90 lg:mt-10 lg:px-4 px-2">
        <div class="font-bold sticky top-0 bg-base-200 lg:text-2xl lg:mb-3 z-10 p-3 text-xl">Featured Projects</div>

        <div class="lg:p-4 p-1 space-y-10">
            
            <ProjectCard v-for="project in projects" :project="project"  />

        </div>

    </div>
</template>

<script setup>
import ProjectCard from '../ProjectCard.vue';
import { projects } from '~/constants/projects';

</script>

<style>
    
</style>