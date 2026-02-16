<template>
    <NuxtLink active-class="" :to="`${type == 'section' ? `#${name.toLowerCase()}` : `/${name.toLowerCase()}`}`" class="group">
    <div :class="[active ? 'opacity-100' : 'opacity-60',
    'flex  hover:opacity-100 group items-center gap-4 cursor-pointer']">        
            <div :class="[active ? 'w-24 h-[1.5px]' : 'w-10 h-[1px]',
                ' bg-white group-hover:w-24 group-hover:h-[1.5px] transition-all duration-150 ease-out']"></div>
            <div style="letter-spacing: 2px;" class="uppercase text-[10px] font-bold">{{ name }}</div>
        </div>
    </NuxtLink>
    
</template>
<script setup>
    const props = defineProps({
        name: String,
        type: String,
        active: Boolean
    })
    
</script>
<style lang="">
    
</style>