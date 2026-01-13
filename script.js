// Select all buttons and roadmaps
const buttons = document.querySelectorAll('.lang-btn');
const roadmaps = document.querySelectorAll('.roadmap');

// Show default roadmap (HTML/CSS)
document.getElementById('html').classList.add('active');

// Add click event to buttons
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    roadmaps.forEach(rm => {
      rm.classList.remove('active');
    });
    document.getElementById(lang).classList.add('active');
  });
});
