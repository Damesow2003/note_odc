/*********************************************************************************
 * 
 * Ce fichier contient toutes les fonctions nécessaires au fonctionnement du jeu. 
 * 
 *********************************************************************************/

/**
 * Cette fonction affiche dans la console le score de l'utilisateur
 * @param {number} score : le score de l'utilisateur
 * @param {number} nbQuestions : le nombre de questions posées à l'utilisateur
 */
function afficherResultat(score, nbQuestions) {
    // Récupération de la zone dans laquelle on va écrire le score
    let spanScore = document.querySelector(".zoneScore span")
    // Ecriture du texte
    let affichageScore = `${score} / ${nbQuestions}` 
    // On place le texte à l'intérieur du span. 
    spanScore.innerText = affichageScore
}

/**
 * Cette fonction affiche une question et ses réponses
 * @param {object} questionObj : l'objet question avec la question et les réponses
 */
function afficherQuestion(questionObj, indexQuestion) {
    // Afficher le numéro de la question
    document.getElementById("numeroQuestion").innerText = indexQuestion + 1;
    
    // Afficher la question
    document.getElementById("questionText").innerText = questionObj.question;
    
    // Afficher les réponses
    const boutonsReponse = document.querySelectorAll(".btnReponse");
    for (let i = 0; i < boutonsReponse.length; i++) {
        if (i < questionObj.reponses.length) {
            boutonsReponse[i].innerText = questionObj.reponses[i];
            boutonsReponse[i].style.display = "block";
            // Réinitialiser les classes
            boutonsReponse[i].classList.remove("correct", "incorrect", "selected");
        } else {
            boutonsReponse[i].style.display = "none";
        }
    }
    
    // Réactiver tous les boutons
    boutonsReponse.forEach(btn => {
        btn.disabled = false;
    });
}

/**
 * Cette fonction construit et affiche l'email. 
 * @param {string} nom : le nom du joueur
 * @param {string} email : l'email de la personne avec qui il veut partager son score
 * @param {string} score : le score. 
 */
function afficherEmail(nom, email, score) {
    let mailto = `mailto:${email}?subject=Partage du score Quiz&body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site de Quiz !`
    location.href = mailto
}

/**
 * Cette fonction prend un nom en paramètre et valide qu'il est au bon format
 * ici : deux caractères au minimum
 * @param {string} nom 
 * @throws {Error}
 */
function validerNom(nom) {
    if (nom.length < 2) {
        throw new Error("Le nom est trop court. ")
    }
    
}

/**
 * Cette fonction prend un email en paramètre et valide qu'il est au bon format. 
 * @param {string} email 
 * @throws {Error}
 */
function validerEmail(email) {
    let emailRegExp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+")
    if (!emailRegExp.test(email)) {
        throw new Error("L'email n'est pas valide.")
    }
    
}

/**
 * Cette fonction affiche le message d'erreur passé en paramètre. 
 * Si le span existe déjà, alors il est réutilisé pour ne pas multiplier
 * les messages d'erreurs. 
 * @param {string} message 
 */
function afficherMessageErreur(message) {
    
    let spanErreurMessage = document.getElementById("erreurMessage")

    if (!spanErreurMessage) {
        let popup = document.querySelector(".popup")
        spanErreurMessage = document.createElement("span")
        spanErreurMessage.id = "erreurMessage"
        
        popup.append(spanErreurMessage)
    }
    
    spanErreurMessage.innerText = message
}

/**
 * Cette fonction permet de récupérer les informations dans le formulaire
 * de la popup de partage et d'appeler l'affichage de l'email avec les bons paramètres.
 * @param {string} scoreEmail 
 */
function gererFormulaire(scoreEmail) {
    try {
        let baliseNom = document.getElementById("nom")
        let nom = baliseNom.value
        validerNom(nom)
    
        let baliseEmail = document.getElementById("email")
        let email = baliseEmail.value
        validerEmail(email)
        afficherMessageErreur("")
        afficherEmail(nom, email, scoreEmail)

    } catch(erreur) {
        afficherMessageErreur(erreur.message)
    }
    
}

/**
 * Cette fonction lance le jeu. 
 * Elle demande à l'utilisateur de choisir entre "questions simples" et "questions détaillées"
 */
function lancerJeu() {
    // Initialisations
    initAddEventListenerPopup()
    let score = 0
    let indexQuestion = 0
    let listeQuestions = questionsSimples
    let reponseChoisie = false

    let btnQuestionSuivante = document.getElementById("btnQuestionSuivante")
    let listeBtnRadio = document.querySelectorAll(".optionSource input")
    let boutonsReponse = document.querySelectorAll(".btnReponse")

    // Afficher la première question
    afficherQuestion(listeQuestions[indexQuestion], indexQuestion)
    afficherResultat(score, indexQuestion)

    // Gestion de l'événement click sur les boutons de réponse
    boutonsReponse.forEach(btn => {
        btn.addEventListener("click", (e) => {
            if (reponseChoisie) return; // Empêcher de changer de réponse
            
            const indexReponse = parseInt(e.target.dataset.index);
            const bonneReponse = listeQuestions[indexQuestion].bonneReponse;
            
            // Marquer la bonne réponse en vert
            boutonsReponse[bonneReponse].classList.add("correct");
            
            if (indexReponse === bonneReponse) {
                // Bonne réponse
                e.target.classList.add("correct");
                score++;
            } else {
                // Mauvaise réponse
                e.target.classList.add("incorrect");
            }
            
            // Désactiver tous les boutons
            boutonsReponse.forEach(b => {
                b.disabled = true;
            });
            
            reponseChoisie = true;
            afficherResultat(score, indexQuestion + 1);
        });
    });

    // Gestion de l'événement click sur le bouton "Question suivante"
    btnQuestionSuivante.addEventListener("click", () => {
        if (!reponseChoisie && indexQuestion > 0) return; // Forcer à répondre avant de passer
        
        indexQuestion++;
        reponseChoisie = false;
        
        if (indexQuestion < listeQuestions.length) {
            afficherQuestion(listeQuestions[indexQuestion], indexQuestion);
        } else {
            // Fin du quiz
            document.getElementById("questionText").innerText = "Quiz terminé!";
            boutonsReponse.forEach(btn => {
                btn.style.display = "none";
            });
            btnQuestionSuivante.disabled = true;
            
            // Désactiver les boutons radios
            for (let indexBtnRadio = 0; indexBtnRadio < listeBtnRadio.length; indexBtnRadio++) {
                listeBtnRadio[indexBtnRadio].disabled = true;
            }
        }
    });

    // Gestion de l'événement change sur les boutons radios. 
    // for (let index = 0; index < listeBtnRadio.length; index++) {
    //     listeBtnRadio[index].addEventListener("change", (event) => {
    //         // Réinitialiser le quiz quand on change le type de questions
    //         if (event.target.value === "1") {
    //             listeQuestions = questionsSimples;
    //         } else {
    //             listeQuestions = questionsDetaillees;
    //         }
            
    //         score = 0;
    //         indexQuestion = 0;
    //         reponseChoisie = false;
    //         btnQuestionSuivante.disabled = false;
            
    //         // Réafficher la première question
    //         afficherQuestion(listeQuestions[indexQuestion], indexQuestion);
    //         afficherResultat(score, indexQuestion);
    //     });
    // }

    // Gestion de l'événement submit sur le formulaire de partage. 
    let form = document.querySelector("form")
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        let scoreEmail = `${score} / ${indexQuestion}`
        gererFormulaire(scoreEmail)
    })
}