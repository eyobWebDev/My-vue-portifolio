<template lang="">
    <div
      class="pointer-events-none fixed inset-0 z-50"
      :style="backgroundStyle"

    ></div>
</template>
<script setup>
    import { computed, reactive, onMounted, onUnmounted } from 'vue';
    const position = reactive({x: 0, y: 0})

    const handleMouseMove = (e) => {        
        position.x = e.clientX
        position.y = e.clientY
    };
    const backgroundStyle = computed(() => ({
        background: `
            radial-gradient(700px at ${position.x}px ${position.y}px, rgba(56, 130, 195, 0.05), transparent 80%),
            radial-gradient(700px at ${position.x}px ${position.y}px, rgba(56, 130, 195, 0.08), transparent 70%)
        `
    }))
    onMounted(() => {        
        window.addEventListener("mousemove", handleMouseMove);
    })
    onUnmounted(() => {
        window.removeEventListener("mousemove", handleMouseMove)
    })

</script>
<style lang="">
    
</style>