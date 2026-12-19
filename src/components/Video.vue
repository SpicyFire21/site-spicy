<template>
  <video
      class="video-bg"
      autoplay
      muted
      loop
      playsinline
      disablepictureinpicture
  >
    <source src="@/assets/videos/engineer.mp4" type="video/mp4" />
  </video>
</template>

<style scoped>
.video-bg {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
</style>