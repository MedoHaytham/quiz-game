  const buttons = document.querySelectorAll('.lang');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      
      sessionStorage.setItem('quizFile', `../jsons/${btn.dataset.json}`);
      sessionStorage.setItem('category', btn.textContent);
      window.location.href = 'html/quiz.html';
    });
  });