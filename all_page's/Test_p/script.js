document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".quiz-form");
  const resultSection = document.getElementById("result");
  const resultCards = document.querySelectorAll(".result_card");

  if (!form || !resultSection) return;

  const submitBtn = form.querySelector(
    'button[type="submit"], input[type="submit"]'
  );
  const totalQuestions = 10;
  const maxScore = totalQuestions * 4;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let totalScore = 0;

    for (let i = 1; i <= totalQuestions; i++) {
      const checkedOption = form.querySelector(`input[name="q${i}"]:checked`);
      if (!checkedOption) {
        alert(`من فضلك أجب على السؤال رقم ${i} أولاً.`);
        return;
      }
      totalScore += Number(checkedOption.value);
    }

    // تعطيل زر الإرسال بعد التأكد من إجابة جميع الأسئلة
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-disabled");
      if (submitBtn.tagName === "BUTTON") {
        submitBtn.textContent = "تم إرسال الإجابات";
      }
      else {
        submitBtn.value = "تم إرسال الإجابات";
      }
    }

    // تعطيل أزرار الاختيار لتجنب تعديل الإجابات بعد الإرسال (اختياري)
    form.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.disabled = true;
    });

    let targetCardId = "r1";
    if (totalScore <= 17) {
      targetCardId = "r1";
    }
    else if (totalScore <= 25) {
      targetCardId = "r2";
    }
    else if (totalScore <= 33) {
      targetCardId = "r3";
    }
    else {
      targetCardId = "r4";
    }

    resultCards.forEach((card) => {
      card.hidden = true;
      const oldScoreBadge = card.querySelector(".score-summary");
      if (oldScoreBadge) {
        oldScoreBadge.remove();
      }
    });

    const chosenCard = document.getElementById(targetCardId);
    if (chosenCard) {
      const scoreBadge = document.createElement("p");
      scoreBadge.className = "score-summary";
      scoreBadge.textContent = `مجموع درجاتك: ${totalScore} من ${maxScore}`;
      chosenCard.prepend(scoreBadge);
      chosenCard.hidden = false;
    }

    resultSection.hidden = false;
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
