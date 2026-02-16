<template>
    <div class="px-4 py-2 flex items-center gap-4 scale-90 transition-all duration-300 hover:scale-100 bg-gray-800 lg:text-[20px] text-[17px] shadow-lg rounded">
        <div>
            <span v-if="imagePath"><img :src="imagePath" height="25px" width="25px" :class="iconStyle" /></span> 
            <span v-else-if="icon"><component :is="icon" :size=20 :class="iconStyle" /></span> 
            <CodeIcon v-else class="text-green-500" /> 
        </div>
        <div>{{name}}</div> 
    </div>
</template>
<script setup>
import { CodeIcon } from 'lucide-vue-next';

const props = defineProps({
    name: String,
    icon: Object,
    iconStyle: String,
    imagePath: String 
})

</script>
<style scoped>

    
</style>