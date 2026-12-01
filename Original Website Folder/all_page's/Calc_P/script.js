document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("daily-hours");
  const button = document.querySelector(".calculate-button");
  const results = document.querySelectorAll(".result-value");

  // الحصول على المدخلات من المستخدم
  button.addEventListener("click", function () {
    const dailyHours = input.valueAsNumber;

    // تقييم المدخلات
    if (
      input.value === "" ||
      !Number.isFinite(dailyHours) ||
      dailyHours < 0 ||
      dailyHours > 24 ||
      !input.validity.valid
    ) {
      alert("Please enter a valid number between 0 and 24.");
      return;
    }

    // حساب الأستخدام السنوي
    const annualUsage = dailyHours * 365;

    // حساب الأيام الضايعة 
    const lostDays = annualUsage / 24;

    // عرض النتيجة 
    results[0].textContent = annualUsage.toFixed(2);
    results[1].textContent = lostDays.toFixed(2);

    // قفل زرار الإرسال بعد ما ادخلت البيانات ودوس على الزرار
    input.disabled = true;
    button.disabled = true;
  });
});
