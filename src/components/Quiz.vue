<!-- __________________________________________________ Script Part -->

<script setup>
// Importation de la fonction ref pour créer des références réactives
import { ref, computed } from 'vue';
import Progress from './Progress.vue';
import Question from './Question.vue';
import Results from './Results.vue';

const props =defineProps({
    quiz: Object
});

// Pour suivre l'étape actuelle du quiz (question en cours)
const step = ref(0);

// Calcul de la question actuelle à afficher en fonction de l'étape
const question = computed(() => props.quiz.questions[step.value]);

// Pour stocker les réponses de l'utilisateur, on initialise un tableau avec des valeurs nulles pour chaque question
const answer = ref(props.quiz.questions.map(() => null));

// État pour suivre si le quiz est en cours de question ou s'il est terminé
const state = ref('question');

// Fonction pour ajouter la réponse de l'utilisateur et passer à la question suivante
const addAnswer = (answerValue) => {
    // On met à jour la réponse de l'utilisateur pour la question actuelle
    answer.value[step.value] = answerValue;
    if (step.value === props.quiz.questions.length - 1) {
        // Si c'est la dernière question, on change l'état pour indiquer que le quiz est terminé
        state.value = 'result';
    } else {
        // Si ce n'est pas la dernière question, on passe à la question suivante
        step.value++;
    }
}

</script>

<!-- _________________________ Template Part _________________________ -->
<template>
  <div>
    <h1>{{ quiz ? quiz.title : 'Err Quiz' }}</h1>
    <Progress :value="step" :max="quiz ? quiz.questions.length - 1 : 0"/>
  </div>
  <div class="questions-container">
    <Question :key="question.question" :question="question" v-if="state === 'question'" @answer="addAnswer"/>
    <Results v-if="state === 'result'" :answers="answer" :quiz="quiz"/>
</div>
<!-- {{ answer }} -->
</template>

<!-- Style Part __________________________________________________ -->
<style scoped>
.questions-container {
    margin-top: 20px;
}
</style>