
// Espera a que el DOM esté listo
document.addEventListener("DOMContentLoaded", function() {
  const dropdownToggle = document.querySelector(".dropdown-toggle");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  // Alternar visibilidad al hacer clic
  dropdownToggle.addEventListener("click", function(e) {
    e.preventDefault(); // Evita el salto por el href="#"
    dropdownMenu.classList.toggle("show");
  });

  // Cierra el menú si se hace clic fuera
  document.addEventListener("click", function(e) {
    if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("show");
    }
  });
});

