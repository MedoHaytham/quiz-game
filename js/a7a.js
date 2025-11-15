let quiz = document.querySelector('.quiz');
let countSpan = document.querySelector('.quiz-info .count span');
let title = document.querySelector('.quiz-area .question');
let answers = document.querySelector('.answers-area');
let theBullets = document.querySelector('.bullets .spans');
let submitButton = document.querySelector('.submit-button');
let countdownElement = document.querySelector('.countdown');
let results = document.querySelector('.results');


let jsonLink = 'questions2.json';
let randomQuestions = [];
let questionsCount = 10;
let currentQuestion = 0;
let rightAnswers = 0;
let countdownInterval;
let duration = 120;

// get data from json
function getData(jsonLink) {
  fetch(jsonLink)
  .then((response) => response.json())
  .then((questions) => {
    // get 10 random questions from all questions 
    for (let i = 0; i < questionsCount; i++) {
      let randomNum = Math.floor(Math.random() * questions.length);
      randomQuestions.push(questions[randomNum]);
      questions.splice(randomNum, 1);
    }
    // add question data to UI
    addQuestionsData(randomQuestions[currentQuestion]);
    
    countdown(duration);
  });
}


function addQuestionsData(question) {
  countSpan.textContent = questionsCount;
  
  title.textContent = question.title;

  answers.innerHTML = "";

  for (let i = 0; i < question.answers.length; i++) {
    let answer = document.createElement('div');
    let input = document.createElement('input');
    let label = document.createElement('label');

    answer.className = 'answer';
    input.type = 'radio';
    input.id = `answer-${i + 1}`;
    input.name = 'questions';
    input.dataset.answer = question.answers[i];

    i === 0 ? input.checked = true : '';

    label.htmlFor = `answer-${i + 1}`;
    label.textContent = question.answers[i];

    answer.append(input, label);
    answers.appendChild(answer);
  }
}

function createBullets(num) {
  for (let i = 0; i < num; i++) {
    let span = document.createElement('span');

    if(i === 0) {
      span.classList.add('on');
    }

    theBullets.appendChild(span);
  }
}

function checkAnswer(question) {
  let myAnswer = document.querySelector('.answers-area .answer input:checked').getAttribute('data-answer');
  if(question['right_answer'] === myAnswer) {
    rightAnswers++;
  }
  
  currentQuestion++;
  if(currentQuestion < questionsCount) {
    addQuestionsData(randomQuestions[currentQuestion]);
    updateBullets();
    clearInterval(countdownInterval);
    countdown(duration);
  } else {
    clearInterval(countdownInterval);
    showResult();
  }
}

function updateBullets () {
  if (theBullets.children[currentQuestion]) {
    theBullets.children[currentQuestion].classList.add('on');
  }
}

function showResult() {
  quiz.innerHTML = '';
  let rankSpan = document.createElement('span');
  let scoreSpan = document.createElement('span');

  scoreSpan.className = 'score';
  scoreSpan.textContent = rightAnswers;

  if(rightAnswers < 3) {
    rankSpan.textContent = 'Bad';
    rankSpan.className = 'bad';
  }else if(rightAnswers < 7) {
    rankSpan.textContent = 'Good';
    rankSpan.className = 'good';
  }else {
    rankSpan.textContent = 'Perfect';
    rankSpan.className = 'perfect';
  }

  results.innerHTML = `<span class= ${rankSpan.className}>${rankSpan.textContent}</span> You Answer <span class= ${scoreSpan.className}>${scoreSpan.textContent}</span> from ${questionsCount}.`;
}

function countdown(duration) {
  let time = duration;

  countdownInterval = setInterval(() => {
    let minutes = parseInt(time / 60);
    let seconds = parseInt(time % 60);

    minutes = minutes < 10 ? `0${minutes}`: minutes;
    seconds = seconds < 10 ? `0${seconds}`: seconds;
    countdownElement.innerHTML = `${minutes}:${seconds}`;
    
    if(--time < 0) {
      clearInterval(countdownInterval);
      if(currentQuestion < questionsCount - 1) {
        currentQuestion++;
        addQuestionsData(randomQuestions[currentQuestion]);
        updateBullets();
        countdown(duration);
      } else {
        clearInterval(countdownInterval);
        showResult();
      }
    }
  }, 1000);
}



window.onload = () => {
  getData(jsonLink);
  createBullets(questionsCount);
  submitButton.addEventListener('click', () => {
    checkAnswer(randomQuestions[currentQuestion]);
  });
}