
const questions = [
    { code: "C1", question: "Qu’est-ce que signifie maquetter une application?", answer: "Maquettage" },
    { code: "C2", question: "Quelles sont les étapes pour réaliser une interface utilisateur web statique et adaptable ?", answer: "HTML/CSS" },
    { code: "C3", question: "Quelles technologies utilise-t-on pour développer une interface utilisateur web dynamique?", answer: "JS" },
    { code: "C4", question: "Quelle solution CMS ou e-commerce peut-on utiliser pour réaliser une interface utilisateur web ?", answer: "CMS" },
    { code: "C5", question: "Quelles sont les étapes de base pour créer une base de données relationnelle ?", answer: "SQL" },
    { code: "C6", question: "Quels sont les composants de base nécessaires pour accéder aux données dans une application?", answer: "AccèsBDD" },
    { code: "C7", question: "Quelles sont les étapes de base pour développer la partie back-end d’une application web ou mobile?", answer: "PHP" },
    { code: "C8", question: "Quels sont les avantages d’utiliser un framework Front-End comme React ou Vue.js dans le développement web ?", answer: "FrameworkJS" }
  ];
  
  let userAnswers = [];
  
  for (let i = 0; i < questions.length; i++) {
    let userCode = prompt(`${questions[i].question}\nRépondez avec le code (ex: C1, C2, ...) :`);
    userAnswers.push({ 
      code: userCode.trim().toUpperCase(), 
      correct: userCode.trim().toUpperCase() === questions[i].code,
      correctAnswerCode: questions[i].code,
      correctAnswerText: questions[i].answer
    });
  }
  
  console.log("=== Résultats ===");
  for (let i = 0; i < userAnswers.length; i++) {
    let userResponse = userAnswers[i];
    console.log(`Réponse correcte : ${userResponse.correctAnswerText} (Code: ${userResponse.correctAnswerCode})`);
    console.log(`Votre réponse : ${userResponse.code} | ${userResponse.correct ? "✅ Correct" : "❌ Incorrect"}`);
    console.log("----------------------");
  }
