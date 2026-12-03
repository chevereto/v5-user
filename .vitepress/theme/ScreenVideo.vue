<script setup lang="ts">
defineProps<{ src: string }>()
</script>

<template>
  <video class="media-screen" :src="src" width="100%" controls autoplay muted loop playsinline></video>
</template>
