
// Typing Animation
const text = ["Frontend Developer","UI/UX Designer","Creative Thinker"];
let count = 0, index = 0, currentText = '', letter = '';

(function type(){
  if(count === text.length){ count = 0; }
  currentText = text[count];
  letter = currentText.slice(0, ++index);
  document.querySelector('.typing').textContent = letter;
  if(letter.length === currentText.length){
    count++;
    index = 0;
  }
  setTimeout(type,150);
})();

// Dark Mode Toggle
function toggleTheme(){
  document.body.classList.toggle('dark');
}

// Project Filter
function filterProjects(category){
  const projects = document.querySelectorAll('.project-card');
  projects.forEach(p => {
    p.style.display = category === 'all' || p.classList.contains(category) ? 'block' : 'none';
  });
}

// Scroll Animations
ScrollReveal({ distance:'60px', duration:1200, delay:200 });
ScrollReveal().reveal('.section',{origin:'bottom'});
