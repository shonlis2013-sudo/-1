
const originalQuestions = [
    {
        question: "תאבירו את כ'ב למספר.",
        answers: ["128", "17", "22", "32"],
        correct: 2
    },
    {
        question: "באיזה חלק נמצא הספר מלכים?",
        answers: ["כתובים", "תורה", "נביאים"],
        correct: 2
    },
    {
        question: "איזה מספר זה כ + י?",
        answers: ["0", "30", "100", "50"],
        correct: 1
    },
    {
        question: "כ'א + א' + י'א שווה ל?",
        answers: ["כ'ג = 23", "מ = 40", "ל'ג = 33"],
        correct: 2
    },
    {
        question: "באיזו מילה מסתיים פסוק ח' במלכים ב' פרק ג'?",
        answers: ["אדום", "ישראל", "וילך"],
        correct: 0
    },
    {
        question: "מתחת איזו מילה נמצאת האתנחתה במלכים א' פרק א' פסוק א'?",
        answers: ["בימים", "יחם", "בבגדים", "דוד"],
        correct: 0
    },
    {
        type: "input",
        question: "מהי המילה השלישית בישעיה פרק סו' פסוק י'ב?",
        correct: "אמר"
    },
    {
        type: "input",
        question: "איזה מקום מופיע במילה החמישית בשמואל א' פרק י'ג פסוק ה'?",
        correct: "ישראל"
    },
    {
        question: "תאבירו את א'תתפ''ח למספר",
        answers: ["1889", "1888", "188"],
        correct: 1
    },
    {
        type: "input",
        question: "א-פ+א-פ שווה למספר שהוא",
        correct: ["158", "קנ'ח" ]
    },
    {
        type: "input",
        question: "מהי המילה הרביעית במשלי פרק ל'א פסוק כ'ג?",
        correct: "בשבתו"
    },
    {
        question: "מתחת אאיזו מילה נמצאת האתנחתה בישעיה פרק סה פסוק י'א?",
        answers: ["ה'", "שלחן", "קדשי"],
        correct: 2
    },
    {
        type: "input",
        question: "תאבירו את תשר''ח למספר",
        correct: ["908"]
    },
    {
        type: "input",
        question: "באיזו מילה מסתיים פסוק י'ח במשלי פרק כ'ה",
        correct: "שקר"
    },
    {
        type: "input",
        question: "ל'ג + תפ'א שווים למספר שהוא",
        correct: ["514", "תקי''ד"]
    },
];

let questions = [];
let points = 0;
let answered = false;
let participantName = "";
let correctQuestions = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function startQuiz() {

    participantName =
        document.getElementById("participantName").value.trim();

    if (participantName === "") {
        alert("צריך להכניס שם לפני שמתחילים!");
        return;
    }

    questions = originalQuestions.map(q => {

        if (q.type === "input") {
            return {
                type: "input",
                question: q.question,
                correct: q.correct
            };
        }

        const answers = q.answers.map((answer, index) => ({
            text: answer,
            correct: index === q.correct
        }));

        shuffle(answers);

        return {
            type: "choice",
            question: q.question,
            answers: answers
        };
    });

    currentQuestion = 0;
    points = 0;
    correctQuestions = [];

    document.getElementById("introScreen").hidden = true;
    document.getElementById("quizScreen").hidden = false;

    document.getElementById("welcomeName").textContent =
        "בהצלחה, " + participantName + "!";

    showQuestion();
}

// הצגת שאלה
function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;
    document.getElementById("result").textContent = "";

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    if (q.type === "input") {

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "הקלד את התשובה שלך";

        const button = document.createElement("button");
        button.textContent = "בדוק תשובה";

        button.onclick = () => checkInput(input.value);

        answersDiv.appendChild(input);
        answersDiv.appendChild(button);

    } else {

        q.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.textContent = answer.text;
            button.onclick = () => checkAnswer(index);

            answersDiv.appendChild(button);
        });
    }
}

// בדיקת תשובה אמריקאית
function checkAnswer(index) {
    if (answered) return;

    answered = true;

    const selectedAnswer = questions[currentQuestion].answers[index];

    if (selectedAnswer.correct) {
        points++;
        correctQuestions.push(
    questions[currentQuestion].question
);
        document.getElementById("result").textContent =
            "כל הכבוד! תשובה נכונה ";
    } else {
        document.getElementById("result").textContent =
            "תשובה לא נכונה!";
    }
}

// בדיקת תשובת הקלדה
function checkInput(value) {
    if (answered) return;

    if (value.trim() === "") {
        alert("צריך להקליד תשובה!");
        return;
    }

    const correct = questions[currentQuestion].correct;

    const correctAnswers = Array.isArray(correct)
        ? correct
        : [correct];

    const isCorrect = correctAnswers.some(answer =>
        answer.trim().toLowerCase() === value.trim().toLowerCase()
    );

    answered = true;

    if (isCorrect) {
        points++;
        correctQuestions.push(
    questions[currentQuestion].question
);

        correctQuestions.push(
            questions[currentQuestion].question
        );

        document.getElementById("result").textContent =
            "תשובה נכונה! ";
    } else {
        document.getElementById("result").textContent =
            "תשובה לא נכונה!";
    }
}

// מעבר לשאלה הבאה
function nextQuestion() {
    if (!answered) {
        alert("בחר תשובה קודם!");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

// סיום השאלון
function finishQuiz() {

    document.getElementById("quizScreen").hidden = true;
    document.getElementById("finishScreen").hidden = false;

    document.getElementById("finishName").textContent =
        "כל הכבוד, " + participantName + "!";

    document.getElementById("finalScore").textContent =
        "ענית נכון על " + points +
        " מתוך " + questions.length + " שאלות!";

    const list = document.getElementById("correctList");

    list.innerHTML = "";

    correctQuestions.forEach((question, index) => {

        const li = document.createElement("li");

        li.textContent = question;

        list.appendChild(li);

    });
}

// התחלה מחדש
function restartQuiz() {

    document.getElementById("finishScreen").hidden = true;
    document.getElementById("introScreen").hidden = false;

    document.getElementById("participantName").value = "";

}

// הפעלה ראשונית
startQuiz();
