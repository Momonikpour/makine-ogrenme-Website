
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.main-nav ul');
  
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
    });
  });
  
  document.addEventListener("DOMContentLoaded", function() {
    const images = document.querySelectorAll(".slider-image");
    let currentIndex = 0;

    images[currentIndex].classList.add("active");

    setInterval(() => {
      images[currentIndex].classList.remove("active");

      currentIndex = (currentIndex + 1) % images.length;

      images[currentIndex].classList.add("active");
    }, 4800); 
  });
