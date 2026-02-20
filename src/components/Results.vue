<!-- __________________________________________________ Script Part -->
<script setup>
import { computed } from 'vue';

// Importation de la fonction ref pour créer des références réactives
const props = defineProps({
    quiz: Object,
    answers: Array,
})

// Calcul du score en comparant les réponses de l'utilisateur avec les réponses correctes du quiz
const score = computed(() =>{
    return props.quiz.questions.reduce((acc, question, k) => {
        if (question.correct_answer === props.answers[k]){
            return acc + 1;
        }
        return acc;
    }, 0)
})

// Calcul de la variable hasWon pour déterminer si l'utilisateur a réussi le quiz en comparant son score avec le score minimum requis pour réussir le quiz, qui est défini dans les données du quiz. Si le score de l'utilisateur est supérieur ou égal au score minimum requis, hasWon sera vrai, sinon il sera faux. Cette variable
const hasWon = computed(() => score.value >= props.quiz.minimum_score);
</script>

<!-- _________________________ Template Part _________________________ -->
<template>
    <div class="result">
        <h2>Résultats</h2>
        <p class="answer">
            Score : {{ score }} / {{ quiz.questions.length }} 
        </p>
    </div>
    <p>
        {{ hasWon ? quiz.success_message : quiz.failure_message }}
    </p>
</template>

<!-- Style Part __________________________________________________ -->
<style scoped>
.result {
    text-align: center;
}
.result h2 {
    font-size: 24px;
    margin-bottom: 10px;
}
.result p {
    font-size: 18px;
}
.answer {
    margin-top: 20px;
}

</style>