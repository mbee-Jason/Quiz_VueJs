<!-- __________________________________________________ Script Part -->
<script setup>
import { onMounted, ref } from 'vue';
import Quiz from './components/Quiz.vue';

  // Référence pour stocker les données du quiz
  const quiz = ref(null);
  const status = ref('loading');

  // Utilisation de onMounted pour charger les données du quiz au démarrage de l'application
  onMounted(() =>{
    fetch('/quiz.json')
      .then(response =>{
        if (response.ok){// Si la réponse est correcte, on parse les données JSON
          return response.json();
        }
        throw new Error('Failed to load quiz data');
      })
      .then(data=>{// Stockage des données du quiz dans la référence quiz
        quiz.value = data;
        status.value = 'loaded';
      })
      .catch(e =>{// En cas d'erreur lors du chargement des données, on affiche une erreur dans la console et on met à jour le statut
        console.error('Error fetching quiz data:', e);
        status.value = 'error';
      });
  })
</script>

<!-- _________________________ Template Part _________________________ -->
<template>
  <div class="container">
    <div v-if="status === 'error'">
    <p>Erreur lors du chargement du quiz.</p>
  </div>
  <div :aria-busy="status === 'loading'">
    <Quiz :quiz="quiz" v-if="quiz"/>
  </div>
  </div>
</template>

<!-- Style Part __________________________________________________ -->
<style scoped>
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
  }
  
</style>
