// ✅ Scroll suave a las secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ✅ Formulario con toast en vez de alerta
const form = document.querySelector("form");
const toast = document.getElementById("toast");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (toast) {
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }
    form.reset(); // limpiar campos
  });
}

// ✅ Carrusel de imágenes con flechas
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove("active");
    if (idx === i) slide.classList.add("active");
  });
}

// Flecha izquierda
if (prev) {
  prev.addEventListener("click", () => {
    index = (index === 0) ? slides.length - 1 : index - 1;
    showSlide(index);
  });
}

// Flecha derecha
if (next) {
  next.addEventListener("click", () => {
    index = (index === slides.length - 1) ? 0 : index + 1;
    showSlide(index);
  });
}

// Mostrar primer slide al cargar
if (slides.length > 0) {
  showSlide(index);
}

// ✅ Mostrar/ocultar descripción de profesores
const toggleBtns = document.querySelectorAll(".toggle-btn");

toggleBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const descripcion = btn.nextElementSibling;

    // Alternar clase "active"
    descripcion.classList.toggle("active");

    // Cambiar flecha según estado
    if (descripcion.classList.contains("active")) {
      btn.textContent = "⬇"; // Flecha hacia abajo cuando se abre
    } else {
      btn.textContent = "➡"; // Flecha hacia la derecha cuando está cerrado
    }
  });
});
