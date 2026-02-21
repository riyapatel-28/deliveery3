fetch("section.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("faq").innerHTML = data;

    document.getElementById("faq").addEventListener("click", function (e) {
      if (!e.target.classList.contains("faq-question")) return;

      const question = e.target;
      const allQuestions = document.querySelectorAll(".faq-question");

      allQuestions.forEach(q => {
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
  })
  .catch(err => console.error("section load error:", err));