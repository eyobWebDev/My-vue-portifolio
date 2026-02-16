<template lang="html">
    <NuxtLink to="/">
        <div class="sticky w-full top-0 lg:p-4 p-2 bg-base-200"><ArrowLeft /></div>
    </NuxtLink>
    <div id="contact" class="grid lg:grid-cols-2 grid-cols-1 gap-10 lg:p-10 p-5">
        <div class="p-8 flex gap-4 bg-gray-800  rounded flex-col border-gray-400 shadow">
            <div class="lg:text-3xl text-2xl mb-4 font-bold">Contact Information</div>

            <div class="flex gap-10 lg:px-5 px-2  flex-col">
                <div class="flex gap-1 flex-col">
                    <div class="flex gap-2 items-center"><MailIcon class="text-blue-500" /><div class="font-bold lg:text-xl">Email</div> </div>
                    <div class="flex opacity-60 gap-2 items-center"><div></div><div class="ml-4">eyobdevmedia@gmail.com</div> </div>
                </div>

                 <div class="flex gap-2 flex-col">
                    <div class="flex gap-2 items-center"><Phone class="text-blue-500" /><div class="font-bold lg:text-xl">Phone</div> </div>
                    <div class="flex opacity-70 gap-2 items-center"><div></div><div class="ml-4">+251972761814</div> </div>
                </div>

                 <div class="flex gap-2 flex-col">
                    <div class="flex gap-2 items-center"><LocationEdit class="text-blue-500" /><div class="font-bold lg:text-xl">Location</div> </div>
                    <div class="flex opacity-70 gap-2 items-center"><div></div><div class="ml-4">Ethiopia, Jimma</div> </div>
                </div>
            </div>
        </div>

        <ContactForm />
    </div>
</template>
<script setup>

import {MailIcon, Phone, LocationEdit, ArrowLeft} from 'lucide-vue-next'
import { onMounted, ref } from 'vue';
import ContactForm from '~/components/ContactForm.vue';

definePageMeta({
    layout: false
});

useHead({
    title: "Contact Me",
    meta: [
        {name: "description", content: "Contact me page with forms"}
    ]
})

</script>
<style lang="">
    
</style>