<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const toggleMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
    <div class="container mx-auto px-4 py-4 flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <i class="pi pi-check text-emerald-600 h-5 w-5 mr-2"></i>
        <span class="text-xl font-bold">PledgePal</span>
      </div>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center space-x-8">
        <a href="#features" class="text-sm font-medium hover:text-emerald-600 transition-colors">Features</a>
        <a href="#how-it-works" class="text-sm font-medium hover:text-emerald-600 transition-colors">How It Works</a>
        <a href="#testimonials" class="text-sm font-medium hover:text-emerald-600 transition-colors">Testimonials</a>
        <a href="#pricing" class="text-sm font-medium hover:text-emerald-600 transition-colors">Pricing</a>
      </nav>

      <!-- Buttons -->
      <div class="flex items-center gap-4">
        <a href="#" class="hidden sm:inline-block text-sm font-medium hover:text-emerald-600 transition-colors">Log in</a>
        <a href="#" class="inline-flex h-10 items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
          Get Started
        </a>
      </div>

      <!-- Mobile toggle button -->
      <button @click="toggleMenu" class="md:hidden">
        <i v-if="!mobileMenuOpen" class="pi pi-bars h-6 w-6"></i>
        <i v-else class="pi pi-times h-6 w-6"></i>
      </button>
    </div>

    <!-- Animated mobile menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-4 scale-95"
    >
      <div
        v-if="mobileMenuOpen"
        class="md:hidden px-4 py-4 bg-white border-t"
      >
        <nav class="flex flex-col space-y-4">
          <a href="#features" class="text-sm font-medium hover:text-emerald-600 transition-colors">Features</a>
          <a href="#how-it-works" class="text-sm font-medium hover:text-emerald-600 transition-colors">How It Works</a>
          <a href="#testimonials" class="text-sm font-medium hover:text-emerald-600 transition-colors">Testimonials</a>
          <a href="#pricing" class="text-sm font-medium hover:text-emerald-600 transition-colors">Pricing</a>
          <a href="#" class="text-sm font-medium hover:text-emerald-600 transition-colors">Log in</a>
        </nav>
      </div>
    </transition>
  </header>
  
</template>
