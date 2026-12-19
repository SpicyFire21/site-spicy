<template>
  <footer class="footer">
    <div class="footer-line"></div>

    <div class="footer-container">
      <div class="footer-section">
        <img src="https://avatars.githubusercontent.com/u/144346140?v=4" alt="Logo" class="footer-logo" />
        <p class="footer-punchline">The Spiciest One</p>
      </div>

      <div class="footer-section">
        <img src="@/assets/gif/minihakari.gif" id="gif" alt="">
      </div>

      <div class="footer-section">
        <h3>{{ t("Components.Footer.2") }}</h3>
        <div class="footer-icons">
          <a :href="discordLink" target="_blank" class="footer-icon">
            <img src="@/assets/logo/discord.svg" alt="Discord" />
          </a>
          <a :href="githubLink" target="_blank" class="footer-icon">
            <img src="@/assets/logo/github.svg" alt="GitHub" />
          </a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      {{ t("Components.Footer.1") }}
    </div>
  </footer>
</template>

<script setup>
import {useI18n} from 'vue-i18n'
import {discordLink, githubLink} from "@/env/variables.env.js";
const { t } = useI18n()

</script>

<style scoped>
.footer {
  background-color: var(--bg);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 14px;
  z-index: 5;
  position: relative;

}

.footer-line {
  width: 100%;
  height: 3px;
  background: linear-gradient(to right, var(--red-accent), var(--beige), var(--red-accent));
}

.footer-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  max-width: 1200px;
  width: 100%;
  padding: 40px 20px;
}

.footer-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  object-fit: cover;
  max-height: 100px;
  overflow: hidden;
}

.footer-section h3 {
  color: var(--beige);
  margin-bottom: 10px;
}

.footer-section a {
  color: white;
  text-decoration: none;
  margin: 4px 0;
  transition: color 0.3s;
}

.footer-section img#gif {
  aspect-ratio: 1/1;
  height:100% ;
  transform: scale(1.5)translateY(-20%);
  object-fit: fill;

}

.footer-logo {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 2px solid var(--red-accent);
  margin-bottom: 10px;
}

.footer-punchline {
  font-style: italic;
  opacity: 0.8;
  font-size: 13px;
}

.footer-icons {
  display: flex;
  gap: 15px;
}

.footer-icon {
  width: 40px;
  height: 40px;
  background-color: var(--beige);
  border: 2px solid var(--red-accent);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.footer-icon img {
  width: 20px;
  height: 20px;
}

.footer-icon:hover {
  transform: scale(1.1);
  box-shadow: 0 0 10px var(--red-accent);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: 15px;
  font-size: 12px;
  text-align: center;
  opacity: 0.8;
}

.footer-bottom a {
  color: var(--beige);
  text-decoration: none;
  margin: 0 5px;
}

.footer-bottom a:hover {
  color: var(--red-accent);
}
</style>