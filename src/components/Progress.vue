<!-- __________________________________________________ Script Part -->

<script setup>
    defineProps({
        value: Number,
        max: Number
    })
</script>

<!-- _________________________ Template Part _________________________ -->

<template>
  <div>
    Etape {{ value + 1 }} / {{ max + 1 }}
    <progress :value="value" :max="max"></progress>
  </div>
</template>

<!-- Style Part __________________________________________________ -->

<style scoped>

</style>