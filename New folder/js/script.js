  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(question => {
    question.addEventListener("click", () => {
      questions.forEach(q => {
        if (q !== question) {
          q.classList.remove("active");
          q.nextElementSibling.style.maxHeight = null;
        }
      });

      question.classList.toggle("active");
      const answer = question.nextElementSibling;

      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
      } else {
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });