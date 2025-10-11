<script setup>
import Header from '../components/headers/PrimeHeader.vue'
import Footer from '../components/footers/PrimeFooter.vue'
</script>

<template>
  <div class="min-h-screen font-sans text-gray-900">
    <!-- Header/Navigation -->
    <Header />
{{ slot }}
<Footer/>
  </div>
</template>