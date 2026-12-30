<script setup lang="ts">
// The figures of a product's front page, after its cards. They are the product's own component.
import { computed } from "vue";
import { useData } from "vitepress";
import AdamRs from "../../sources/adam-rs/docs/.vitepress/theme/DsFigures.vue";
import AdamSystem from "../../sources/adam-system/docs/.vitepress/theme/DsFigures.vue";

const { page } = useData();
const figures = computed(() => ({ "adam-rs/index.md": AdamRs, "adam-system/index.md": AdamSystem })[page.value.relativePath]);
</script>

<template>
  <component :is="figures" v-if="figures" />
</template>
