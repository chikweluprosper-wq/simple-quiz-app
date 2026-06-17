const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            {text: "Hyper Text Markup Language", correct: true},
            {text: "Home Tool Markup Language", correct: false},
            {text: "Hyper Transfer Markup Language", correct: false},
            {text: "Hyper Text Machine Language", correct: false}
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            {text: "CSS", correct: true},
            {text: "HTML", correct: false},
            {text: "Python", correct: false},
            {text: "Java", correct: false}
        ]
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            {text: "JavaScript", correct: true},
            {text: "CSS", correct: false},
            {text: "HTML", correct: false},
            {text: "SQL", correct: false}
        ]
    },
    {
        question: "What does CSS stand for?",
        answers: [
            {text: "Cascading Style Sheets", correct: true},
            {text: "Creative Style Sheets", correct: false},
            {text: "Computer Style Sheets", correct: false},
            {text: "Colorful Style Sheets", correct: false}
        ]
    },
    {
        question: "Which company developed JavaScript?",
        answers: [
            {text: "Netscape", correct: true},
            {text: "Google", correct: false},
            {text: "Microsoft", correct: false},
            {text: "Apple", correct: false}
        ]
    }
    ];
    
    const questionElement = document.getElementById("question");
    const answerButtons = document.getElementById("answer-buttons");
    const nextButton = document.getElementById("next-btn");
    
    let currentQuestionIndex = 0;
    let score = 0;
    
    function startQuiz(){
        currentQuestionIndex = 0;
        score = 0;
        nextButton.innerHTML = "Next Question";
        showQuestion();
    }
    
    function showQuestion(){
        resetState();
    
        let currentQuestion = questions[currentQuestionIndex];
    
        questionElement.innerHTML =
            (currentQuestionIndex + 1) + ". " +
            currentQuestion.question;
    
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement("button");
    
            button.innerHTML = answer.text;
            button.classList.add("btn");
    
            if(answer.correct){
                button.dataset.correct = answer.correct;
            }
    
            button.addEventListener("click", selectAnswer);
            answerButtons.appendChild(button);
        });
    }
    
    function resetState(){
        nextButton.style.display = "none";
    
        while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }
    
    function selectAnswer(e){
    
        const selectedBtn = e.target;
        const isCorrect =
            selectedBtn.dataset.correct === "true";
    
        if(isCorrect){
            selectedBtn.classList.add("correct");
            score++;
        }else{
            selectedBtn.classList.add("wrong");
        }
    
        Array.from(answerButtons.children).forEach(button => {
    
            if(button.dataset.correct === "true"){
                button.classList.add("correct");
            }
    
            button.disabled = true;
        });
    
        nextButton.style.display = "block";
    }
    
    function showScore(){
    
        resetState();
    
        questionElement.innerHTML =
            `You scored ${score} out of ${questions.length}!`;
    
        nextButton.innerHTML = "Restart Quiz";
        nextButton.style.display = "block";
    }
    
    function handleNextButton(){
    
        currentQuestionIndex++;
    
        if(currentQuestionIndex < questions.length){
            showQuestion();
        }else{
            showScore();
        }
    }
    
    nextButton.addEventListener("click", () => {
    
        if(currentQuestionIndex < questions.length){
            handleNextButton();
        }else{
            startQuiz();
        }
    
    });
    
    startQuiz();