<template>
    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-12">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center gap-2 text-white mb-4">
              <i class="pi pi-check text-emerald-600 h-5 w-5 mr-2"></i>
              <span class="text-xl font-bold">PledgePal</span>
            </div>
            <p class="mb-4">
              The accountability app that helps you keep your promises and build trust.
            </p>
            <div class="flex space-x-4">
              <a href="#" class="hover:text-white transition-colors">
                <i class="pi pi-twitter h-5 w-5"></i>
              </a>
              <a href="#" class="hover:text-white transition-colors">
                <i class="pi pi-facebook h-5 w-5"></i>
              </a>
              <a href="#" class="hover:text-white transition-colors">
                <i class="pi pi-instagram h-5 w-5"></i>
              </a>
              <a href="#" class="hover:text-white transition-colors">
                <i class="pi pi-linkedin h-5 w-5"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 class="text-white font-bold mb-4">Product</h4>
            <ul class="space-y-2">
              <li><a href="#features" class="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" class="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-white font-bold mb-4">Company</h4>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-white font-bold mb-4">Legal</h4>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" class="hover:text-white transition-colors">GDPR</a></li>
            </ul>
          </div>
        </div>
        
        <div class="border-t border-gray-800 mt-12 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} PledgePal. All rights reserved.</p>
        </div>
      </div>
    </footer>
</template>