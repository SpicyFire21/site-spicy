<template>
  <div class="header">
    <router-link v-for="(item,index) in navigation" :to="{ path: item.path }" :key="index" class="link">
      {{item.label}}
    </router-link>
  </div>
</template>

<script setup>


const navigation = [
  { label: "presentation", path: "/me"},


]
</script>


<style scoped>

</style>