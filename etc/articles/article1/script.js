// Función limpia únicamente para alternar clases de pestañas
window.openStepTab = function (evt, tabId) {
    document.querySelectorAll('.tab-content').forEach(panel => {
        panel.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activePanel = document.getElementById(tabId);
    if (activePanel) {
        activePanel.classList.add('active');
    }
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
    }
};


document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide-item");
  const dotsContainer = document.getElementById("slider-dots");
  const counterEl = document.getElementById("step-counter");
  let currentStep = 0;

  // Genera los puntos automáticamente según la cantidad de .slide-item que tengas en el HTML
  slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToStep(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  function updateSlider() {
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentStep);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentStep);
    });

    counterEl.innerText = `Step ${currentStep + 1} of ${slides.length}`;
  }

  window.nextStep = function () {
    currentStep = (currentStep + 1) % slides.length;
    updateSlider();
  };

  window.prevStep = function () {
    currentStep = (currentStep - 1 + slides.length) % slides.length;
    updateSlider();
  };

  window.goToStep = function (index) {
    currentStep = index;
    updateSlider();
  };

  // Inicializa el contador correcto desde el arranque
  updateSlider();
});4