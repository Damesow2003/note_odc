/*********************************************************************************
 * 
 * Ce fichier contient toutes les constantes nécessaires au fonctionnement du jeu.
 * En particulier les listes de questions et réponses proposés à l'utilisateur
 * 
 *********************************************************************************/

// Déclaration des tableaux contenant les questions et réponses
const questionsSimples = [
  {
    question: "Quel mot-clé est utilisé pour déclarer une variable dont la valeur ne changera pas ?",
    reponses: ["var", "let", "const", "static"],
    bonneReponse: 2
  },
  {
    question: "Quelle méthode est utilisée pour ajouter un ou plusieurs éléments à la fin d'un tableau en JavaScript ?",
    reponses: ["pop()", "unshift()", "shift()", "push()"],
    bonneReponse: 3
  },
  {
    question: "Comment écrit-on un commentaire sur une seule ligne en JavaScript ?",
    reponses: ["/* Ceci est un commentaire */", "// Ceci est un commentaire", "# Ceci est un commentaire", "<!-- Ceci est un commentaire -->"],
    bonneReponse: 1
  },
   {
    question: "Quelle est la valeur d'une variable qui n'a jamais été assignée ?",
    reponses: [
      "0", 
      "false", 
      "null", 
      "undefined"
    ],
    bonneReponse: 3
  },
  {
    question: "Comment concaténer deux tableaux a et b pour créer un nouveau tableau fusionné ? ",
    reponses: [
      "a.concat = b", 
      "const result = a.concat(b)", 
      "let result = concat(a, b)", 
      "const result = a.concat + b.concat"
    ],
    bonneReponse: 1
  },
  {
    question: "Quelle méthode de tableau est utilisée pour créer un nouveau tableau contenant les résultats de l'application d'une fonction à chaque élément du tableau d'origine ?",
    reponses: [
      "forEach()", 
      "filter()", 
      "map()", 
      "reduce()"
    ],
    bonneReponse: 3
  }
  
]

const questionsDetaillees = [
  {
    question: "Quels sont les avantages du cloud computing pour les entreprises?",
    reponses: [
      "Réduction des coûts d'infrastructure", 
      "Accès aux données depuis n'importe où", 
      "Scalabilité selon les besoins", 
      "Toutes ces réponses"
    ],
    bonneReponse: 3
  },
  {
    question: "Qu'est-ce que l'IA générative?",
    reponses: [
      "Une IA qui crée du contenu original", 
      "Une IA qui ne fait que analyser des données", 
      "Une technologie obsolète", 
      "Un langage de programmation"
    ],
    bonneReponse: 0
  },
  {
    question: "Quelles sont les bonnes pratiques en cybersécurité?",
    reponses: [
      "Mots de passe complexes et uniques", 
      "Mises à jour régulières des logiciels", 
      "Authentification à deux facteurs", 
      "Toutes ces réponses"
    ],
    bonneReponse: 3
  }
]