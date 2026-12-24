<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import "./landing.css";
import Hero from "./Hero.vue";
import Showcase from "./Showcase.vue";
import Ways from "./Ways.vue";
import Routing from "./Routing.vue";
import Life from "./Life.vue";
import Fleet from "./Fleet.vue";
import Resellers from "./Resellers.vue";
import Phone from "./Phone.vue";
import News from "./News.vue";
import Start from "./Start.vue";

const root = ref<HTMLElement>();
const armed = ref(false);
let io: IntersectionObserver | undefined;

onMounted(() => {
  io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io!.unobserve(e.target);
        }
      }),
    { threshold: 0.05 },
  );
  root.value?.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => io!.observe(el));
  armed.value = true;
});
onUnmounted(() => io?.disconnect());
</script>

<template>
  <div ref="root" class="ov" :class="{ armed }">
    <Hero />
    <Showcase />
    <Ways />
    <Routing />
    <Life />
    <Fleet />
    <Resellers />
    <Phone />
    <News />
    <Start />
  </div>
</template>
