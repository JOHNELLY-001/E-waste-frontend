<template>
    <!-- <div class="bg-transparent flex justify-between sticky top-0 z-50 shadow-md">
        <div class="p-4 flex space-x-4 text-teal-400 font-serif">
            <img src="../assets/env.jpg" alt="logo" height="20" width="20" class="rounded-full">
            <p class="text-sm">CogniSmart</p>
        </div>

        <nav class="text-white space-x-10 items-center hidden lg:flex md:flex sm:flex font-serif ">
            <a href="#home" class="pr-10">Home</a>
            <a href="#services" class="pr-10">Services</a>
            <a href="#sales" class="pr-10">Market</a>
            <a href="" class="pr-10">Contacts</a>
        </nav>

        <hr>
    </div> -->


    <header class="flex justify-between items-center px-6 py-3 sticky top-0 bg-gray-900 shadow-lg z-50">
      <div class="flex items-center space-x-2">
          <img src="../assets/env.jpg" alt="logo" class="h-8 w-8 rounded-full object-cover">
          <h1 class="text-emerald-400 font-semibold tracking-wide">CogniSmart</h1>
      </div>

      <div class="flex gap-2">
        <button class="text-xs p-1.5 rounded-2xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 hover:bg-gradient-to-l hover:from-emerald-300 hover:to-teal-400 hover:text-gray-900 transition-all">
            <router-link to="/signup">Sign up</router-link>
        </button>
        <button class="text-xs p-1.5 rounded-2xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 hover:bg-gradient-to-l hover:from-emerald-300 hover:to-teal-400 hover:text-gray-900 transition-all">
            <router-link to="/login">Sign in</router-link>
        </button>
      </div>
      
    </header>

</template>