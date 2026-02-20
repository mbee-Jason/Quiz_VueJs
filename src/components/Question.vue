<!-- __________________________________________________ Script Part -->

<script setup>
import { computed, ref } from 'vue';
import { shuffleArray } from '../functions/array';
import Answers from './Answers.vue';

// Importation de la fonction ref pour créer des références réactives
const props =  defineProps({
    question: Object
})

// Pour stocker la réponse sélectionnée par l'utilisateur
const answer = ref(null);

// Définition de l'événement personnalisé "answer" pour communiquer la réponse sélectionnée au composant parent
const emits = defineEmits(['answer']);

// Calcul de la variable hasAnswer pour déterminer si une réponse a été sélectionnée ou non, afin de désactiver le bouton "Question suivante" tant qu'aucune réponse n'est choisie
const hasAnswer = computed(() => answer.value === null);

// Utilisation de watch pour réinitialiser la réponse sélectionnée à null chaque fois que la question change, afin d'assurer que l'utilisateur doit sélectionner une nouvelle réponse pour chaque question
// watch(() => props.question, () => {
//     // Réinitialisation de la réponse sélectionnée à null chaque fois que la question change
//     answer.value = null;
// })

// Calcul de randomChoices pour mélanger les choix de réponse à chaque fois que la question change, en utilisant la fonction shuffleArray importée depuis le fichier array.js. Cela garantit que les options de réponse sont présentées dans un ordre différent à chaque fois que la question est affichée.
const randomChoices = computed(() => shuffleArray(props.question.choices));
</script>

<!-- _________________________ Template Part _________________________ -->

<template>
  <div class="question">
    <h5>{{ question.question }}</h5>
    <ul>
        <li v-for="(choice, index) in randomChoices" :key="choice">
            <Answers :id="`answer-${index}`" :value="choice" :disabled="!hasAnswer" v-model="answer" :correctAnswer = "question.correct_answer" />
        </li>
    </ul>
    <button :disabled="hasAnswer" @click="emits('answer', answer)">Question suivante</button>
  </div>
</template>

<!-- Style Part __________________________________________________ -->

<style scoped>
.question {
    border: 1px solid #ccc;
    padding: 20px;
    border-radius: 5px;
}
</style>