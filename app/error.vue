<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-900 text-white px-4">
    <div class="text-center">
      <h1 class="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
        404
      </h1>
      <h2 class="text-3xl font-semibold mt-4">Page Not Found</h2>
      <p class="text-gray-400 mt-2">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <div class="mt-6 flex justify-center gap-4 flex-wrap">
        <router-link
          to="/"
          class="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition"
        >
          Go Home
        </router-link>
        <button
          @click="$router.back()"
          class="px-6 py-2 border border-gray-500 text-gray-400 rounded-lg hover:bg-gray-800 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>