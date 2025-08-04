(function () {
  console.log("Inicializando EmailJS...");
  emailjs.init("-KBzeGgoVG6wcvgxX");
})();    

document.addEventListener("DOMContentLoaded", function () {
  // Reemplaza por tu clave pública real de EmailJS
  emailjs.init("-KBzeGgoVG6wcvgxX");

  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_xf5g84b", "template_1i490mg", this)
      .then(function (response) {
        console.log("✔️ Mensaje enviado:", response);
        showSuccessMessage();
        form.reset();
      }, function (error) {
        console.error("❌ Error al enviar:", error);
        alert("⚠️ Hubo un problema al enviar el mensaje. Intenta más tarde.");
      });
  });
});

// Rotar preguntas frecuentes automáticamente
document.addEventListener("DOMContentLoaded", function () {
  const faqContainer = document.querySelector(".faq-carousel");
  const items = Array.from(faqContainer.children);
  const visibleCount = 3;
  let currentIndex = 0;

  function rotateFAQs() {
    items.forEach(item => {
      item.style.display = "none";
      item.classList.remove("animated-fade");
    });

    for (let i = 0; i < visibleCount; i++) {
      const index = (currentIndex + i) % items.length;
      items[index].style.display = "block";
      items[index].classList.add("animated-fade");
    }

    currentIndex = (currentIndex + 1) % items.length;
  }

  rotateFAQs();
  setInterval(rotateFAQs, 4000);
});

window.addEventListener('scroll', () => {
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
});

// Cambiar el enlace activo al hacer clic
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("nav a").forEach(el => el.classList.remove("active"));
    link.classList.add("active");
  });
});

// Estilo sticky con cambio al hacer scroll
window.addEventListener("scroll", function () {
  const nav = document.getElementById("main-nav");
  if (window.scrollY > 10) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// Animación al hacer scroll (reveal)
const revealElements = document.querySelectorAll(".scroll-reveal");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.9;

  revealElements.forEach(el => {
    const elTop = el.getBoundingClientRect().top;
    if (elTop < triggerBottom) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);



// function showSuccessMessage() {
//   const msg = document.getElementById("success-message");
//   msg.style.display = "block";
// }

function showSuccessMessage() {
  const msg = document.getElementById("success-message");
  msg.style.display = "block";
  setTimeout(() => {
    msg.style.display = "none";
  }, 5000); // Se oculta después de 5 segundos
}
