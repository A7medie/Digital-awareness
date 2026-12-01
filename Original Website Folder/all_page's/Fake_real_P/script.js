
// الوصول للفورم بتاع الصفحة 
const quizForm = document.getElementById("fake_real-form");

quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const questions = document.querySelectorAll(".question-item");
    let score = 0;
    let unanswered = false;

    // التأكد ان كل الأسئلة متجاوبة
    questions.forEach(function (question) {
        const selectedAnswer = question.querySelector("input:checked");

        if (!selectedAnswer) {
            unanswered = true;
        }
    });

    // منع الإرسال لو في سؤال متحلش
    if (unanswered) {
        alert("Please answer all questions before submitting!");
        return;
    }

    // التأكد من الأجابات
    questions.forEach(function (question) {
        const selectedAnswer = question.querySelector("input:checked");
        const correctAnswer = question.dataset.correct.toLowerCase();
        const answerInfo = question.querySelector(".answer-info");
        const resultWord = question.querySelector(".result-word");

        if (selectedAnswer.value === correctAnswer) {
            score++;
            resultWord.textContent = "Correct!";
        } else {
            resultWord.textContent = "Wrong!";
        }

        // التبرير
        answerInfo.hidden = false;

        // منع التعديل بعد الإرسال
        question.querySelectorAll("input").forEach(function (input) {
            input.disabled = true;
        });
    });

    // إظهار النتيجة النهائية 
    const finalResult = document.getElementById("final-result");
    const scoreText = document.getElementById("score-text");
    const awarenessMsg = document.getElementById("awareness-msg");

    scoreText.textContent = `Your score is ${score} out of ${questions.length}`;

    if (score === questions.length) {
        awarenessMsg.textContent = "Excellent! You answered all questions correctly!";
    } else if (score >= questions.length / 2) {
        awarenessMsg.textContent = "Good job! But you still need to be more careful with information.";
    } else {
        awarenessMsg.textContent = "Be careful! Always check information before believing it.";
    }

    finalResult.hidden = false;

    // مش هتعرف تستخدم زرار الإرسال بعد ما بعت الأجابات
    quizForm.querySelector(".submit-btn").disabled = true;

    // هتروح عند النتيجة
    finalResult.scrollIntoView({ behavior: "smooth" });
});
