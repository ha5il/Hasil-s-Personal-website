<template>
  <svg
    class="app-icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path :d="icons[name]" />
  </svg>
</template>

<script>
import { icons } from "../icons.js";

export default {
  props: {
    name: {
      type: String,
      required: true,
      validator: name => name in icons,
    },
  },
  created() {
    this.icons = icons;
  },
};
</script>
