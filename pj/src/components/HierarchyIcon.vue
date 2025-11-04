<template>
  <span
    class="d-inline-flex justify-content-center align-items-center me-2"
    style="width: 1rem; height: 1rem"
  >
    <span v-if="isExpanded">
      <!-- Icon ⬇ (Open) --><svg
        class="icon-transition"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        ></path>
      </svg>
    </span>
    <span v-else>
      <!-- Icon > (Closed) --><svg
        class="icon-transition rotate-90"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        ></path>
      </svg>
    </span>
  </span>
</template>

<script>
export default {
  name: "HierarchyIcon",
  props: {
    isExpanded: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<style scoped>
/* Icon rotation transition - scoped for this component */
.icon-transition {
  transition: transform 0.15s ease-in-out;
  width: 1rem;
  height: 1rem;
  display: inline-block;
}
.rotate-90 {
  transform: rotate(90deg);
}
</style>
