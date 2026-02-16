<template lang="">
    <div class="lg:p-8 p-3 flex gap-4 rounded flex-col bg-base-300 border border-gray-800 shadow-lg">
        <div class="lg:text-4xl text-2xl mb-4 font-bold">Send me a message</div>

        <form class="flex gap-5 flex-col">
            <div class="flex w-full justify-around lg:flex-nowrap flex-wrap gap-5">
                <div class="flex w-full flex-col gap-2">
                    <label>Name</label>
                    <input class="rounded p-2 bg-gray-700 focus:border-blue-500 focus:outline-0 focus:bottom-0" type="text" 
                        placeholder="Name" v-model="form.name" /> 
                </div>
                <div class="flex w-full flex-col gap-2">
                    <label>Email</label>
                    <input class="bg-gray-700 p-2 rounded focus:border-blue-500 focus:outline-0" type="Email" placeholder="Email" 
                    v-model="form.email" /> 
                    </div>
                </div>

                <div class="w-full">
                    <div class="flex flex-col gap-2">
                        <label>Subject</label>
                        <input class="bg-gray-700 p-2 rounded w-full outline-0 focus:border-blue-500 focus:outline-0" type="text" placeholder="Tell me a little about what you want?" v-model="form.subject" /> 
                    </div>
                </div>
                <div class="w-full">
                    <div class="flex flex-col gap-2">
                        <label>Message</label>
                        <textarea class="bg-gray-700 p-2 rounded w-full h-30 outline-0 focus:border-blue-500 focus:outline-0" 
                        type="text" placeholder="Write details about your need?" v-model="form.message"></textarea> 
                    </div>
                </div>

                <div class="w-full">
                    <button type='button' @click="submitForm" class="w-full p-2 rounded bg-green-400/50 font-semibold">Send Message</button>
                </div>
            </form>
        </div>
</template>
<script setup>
import { ref } from 'vue'

const loading = ref(null)
const form = reactive({
    name: "",
    email: "",
    subject: "",
    message: ""
})
const errors = reactive({
    contact: "",
    subject: "",
    message: ""
})

const validateForm = () => {
    let valid = true


    if(!form.email && !form.name){
        errors.contact = "Username or Email is required."
        valid = false
    }
    if(!form.subject){
        errors.subject = "Subject is Neded to send a messge"
        valid = false
    }
    return valid
}

const submitForm = async () =>{

    if (!validateForm()) return alert("Invalid Form")
    loading.value = true
    try {
        
        alert("Form submitted Succesfully!")
    } catch (e) {
        console.log(e);
        alert("Subitting Failed")
    } finally {
        loading.value = false
    }
}

</script>
<style lang="">
    
</style>