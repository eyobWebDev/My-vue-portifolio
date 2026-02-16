<template >
    <div id="tech-stack" class="page-section lg:mt-20 mt-10 px-4 flex opacity-90 flex-col gap-5 lg:mb-25 mb-10">
        <div class="text-2xl sticky z-10 bg-base-200 top-0 p-2 opacity-90 font-bold">Tech Stack and Skills</div>

        <div class="flex flex-col lg:p-4 px-1  gap-2">
            <div class="text-xl font-bold">Frontend</div>
            <div class="grid lg:grid-cols-3 gap-5 md:grid-cols-3 grid-cols-2">
                <TechstackTile :icon="Atom"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="React" />
                <TechstackTile :icon="PawPrintIcon"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="Tailwind" />
                <TechstackTile :icon="BoxIcon"  icon-style="text-purple-500 lg:scale-100 scale-90"  name="Vite" />
                <TechstackTile :icon="Paintbrush2"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="CSS" />
                <TechstackTile :icon="Code"  icon-style="text-orange-500 lg:scale-100 scale-90"  name="HTML" />
                <TechstackTile :icon="BracesIcon"  icon-style="text-orange-500 lg:scale-100 scale-90"  name="JavaScript" />
            </div>
        </div>

        <div class="flex flex-col lg:p-4 gap-2">
            <div class="text-xl font-bold">Backend</div>
            <div class="grid lg:grid-cols-3 gap-5 md:grid-cols-2 grid-cols-2">
                <TechstackTile :icon="RectangleEllipsis"  icon-style="text-green-500 lg:scale-100 scale-90"  name="Nodejs" />
                <TechstackTile :icon="RectangleEllipsis"  icon-style="text-gray-500 lg:scale-100 scale-90"  name="Express" />
                <TechstackTile :icon="Database"  icon-style="text-orange-500 lg:scale-100 scale-90"  name="MySql" />
                <TechstackTile :icon="Database"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="Postgres" />
                <TechstackTile :icon="FileCode"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="MongoDB" />
                <TechstackTile :icon="LucideNetwork"  icon-style="text-purple-500 lg:scale-100 scale-90"  name="Socket" />
                <TechstackTile imagePath="/images/python.svg" icon="" icon-style="text-green-500"  name="Python" />
                <TechstackTile imagePath="/images/django.svg" icon="" icon-style="text-green-500"  name="Django" />                
            </div>
        </div>

        <div class="flex flex-col lg:p-4 gap-2">
            <div class="text-xl font-bold">Tools</div>
            <div class="grid lg:grid-cols-3 gap-5 md:grid-cols-3 grid-cols-2">
                <TechstackTile :icon="GitBranchIcon"  icon-style="text-blue-500 lg:scale-100 scale-90"  name="Git" />
                <TechstackTile :icon="GitBranchIcon"  icon-style="text-purple-500 lg:scale-100 scale-90"  name="GitHub" />
                <TechstackTile :icon="LucideCode2"  icon-style="text-orange-500 lg:scale-100 scale-90"  name="Terminal" />
            </div>
        </div>
     
    </div>
</template>

<script setup>
import { Atom, PawPrintIcon, BoxIcon, Paintbrush2, Code, BracesIcon, RectangleEllipsis, Database, FileCode, LucideNetwork, GitBranchIcon, LucideCode2 } from 'lucide-vue-next';
import TechstackTile from '~/components/TechstackTile.vue';

</script>
<style lang="">
    
</style>