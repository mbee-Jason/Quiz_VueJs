<!-- script____________________________________ -->
<script setup>
import { computed } from 'vue';

// Importation de la fonction ref pour créer des références réactives
const props = defineProps({
    id: String,
    disabled: Boolean,
    value: String,
    correctAnswer: String,
})

// Définition de la variable model pour stocker la valeur sélectionnée par l'utilisateur, en utilisant la fonction defineModel pour créer une liaison bidirectionnelle avec le composant parent. Cela permet au composant parent de recevoir la valeur sélectionnée et de réagir en conséquence.
const model = defineModel()

const classes = computed(() =>({
    disabled: props.disabled,
    right: props.disabled && props.value === props.correctAnswer,
    wrong: props.disabled && props.value !== props.correctAnswer && model.value === props.value
}))
</script>

<!-- Template____________________________________ -->
<template>
    <label :for="id" :class="classes">
        <input :disabled="disabled" type="radio" :id="id" name="answer" v-model="model" :value="value">
        {{ value }}
    </label>
</template>

<!-- style____________________________________ -->
<style scoped>
.disabled {
    cursor: not-allowed;
    opacity: 0.6;
}
.right {
    color: #4CAF50;
}
.wrong {
    color: #F44336;
}
</style>