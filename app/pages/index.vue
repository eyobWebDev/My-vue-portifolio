<template>   
    <div>
        <About />
        <TeckStack />
        <Projects />
        <Footer />
    </div>
    
</template>

<script setup>
    import TeckStack from '~/components/sections/TeckStack.vue';
    import About from '../components/sections/About.vue'
    import Projects from '~/components/sections/Projects.vue';
    import Footer from '~/components/sections/Footer.vue';
</script>
