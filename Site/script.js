// Simple scroll animation
window.addEventListener('scroll', () => {
  const projects = document.querySelectorAll('.project');
  projects.forEach(project => {
    const rect = project.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      project.style.opacity = 1;
      project.style.transform = 'translateY(0)';
    }
  });
});

// Initial animation setup
document.querySelectorAll('.project').forEach(project => {
  project.style.opacity = 0;
  project.style.transform = 'translateY(30px)';
  project.style.transition = 'all 0.8s ease';
});