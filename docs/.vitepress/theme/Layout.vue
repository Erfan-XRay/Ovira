<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { useData, withBase } from "vitepress";
import { computed } from "vue";
import Brand from "./components/Brand.vue";
import Star from "./components/Star.vue";
import SiteFooter from "./components/SiteFooter.vue";
import Landing from "./landing/Landing.vue";

const { Layout } = DefaultTheme;
const { frontmatter, page, theme, lang } = useData();

// The section a page belongs to, read from the sidebar, with its place in it.
const place = computed(() => {
  const path = "/" + page.value.relativePath.replace(/(index)?\.md$/, "");
  const groups = Object.values(theme.value.sidebar ?? {})[0] as { text: string; items: { link: string }[] }[] | undefined;
  const g = groups?.find((x) => x.items.some((i) => i.link === path));
  return g ? { text: g.text, link: g.items[0].link, first: g.items[0].link === path } : null;
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <div class="ground" aria-hidden="true" />
    </template>
    <template #nav-bar-title-before>
      <Brand />
    </template>
    <template #home-hero-before>
      <Landing v-if="frontmatter.landing" />
    </template>
    <template #doc-before>
      <p v-if="place" class="crumb">
        <Star />
        <a v-if="!place.first" :href="withBase(place.link)">{{ place.text }}</a>
        <span v-else>{{ lang === "fa" ? "مستندات اویرا" : "Ovira documentation" }}</span>
      </p>
    </template>
    <template #layout-bottom>
      <SiteFooter v-if="frontmatter.layout === 'home'" />
    </template>
  </Layout>
</template>
