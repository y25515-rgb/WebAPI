window.addEventListener("DOMContentLoaded", function () {
  let form = document.getElementById("searchForm");
  let questionInput = document.getElementById("question");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let questionText = questionInput.value;

    fetch("https://yesno.wtf/api")
      .then(response => response.json())
      .then(data => {
        showResult(data, questionText);
      })
      .catch(error => {
        console.error("エラー:", error);
      });
  });
});

function showResult(data, questionText) {
  let answer = document.getElementById("answer");
  let showQuestion = document.getElementById("showQuestion");
  let photo_list = document.getElementById("photo_list");

  photo_list.innerHTML = "";
  showQuestion.textContent = "質問：" + questionText;
  let result = data.answer;

  if(result === "maybe"){
    answer.textContent = "答え：MAYBE!";
  }
  else{
  answer.textContent = "答え：" + result;
  }
  
  let img = document.createElement("img");
  img.src = data.image;
  img.alt = result;

  if(result === "yes"){
    answer.style.color="green";
  }
  else if(result === "no"){
    answer.style.color="red";
  }
  else{
    answer.style.color="orange";
  }

  photo_list.appendChild(img);
}
