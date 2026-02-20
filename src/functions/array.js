// Cette fonction prend un tableau en entrée et retourne un nouveau tableau avec les éléments mélangés de manière aléatoire. Elle utilise la méthode map pour créer un tableau d'objets contenant les éléments d'origine et une valeur de tri aléatoire, puis trie ce tableau en fonction de la valeur de tri, et enfin utilise map à nouveau pour extraire les éléments d'origine dans leur nouvel ordre mélangé.
export function shuffleArray(array) {
    return array
    .map(item => ({value: item, sort: Math.random()}))
    .sort((a, b) => a.sort - b.sort)
    .map(item => item.value);
}