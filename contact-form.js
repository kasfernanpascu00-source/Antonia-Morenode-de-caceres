/**
 * Script para manejar el formulario de contacto con método mailto
 * y mostrar una notificación bonita
 */

document.addEventListener("DOMContentLoaded", function() {
  const contactoForm = document.getElementById("contactoForm");
  const notification = document.getElementById("notification");
  
  if (contactoForm) {
    contactoForm.addEventListener("submit", function(e) {
      e.preventDefault(); // Prevenir el envío normal del formulario
      
      // Obtener los valores
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const telefono = document.getElementById("telefono").value || "No proporcionado";
      const mensaje = document.getElementById("mensaje").value;
      
      // Mostrar indicador de carga en el botón
      const submitBtn = contactoForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
      submitBtn.disabled = true;
      
      // Crear el asunto y cuerpo para mailto
      const asunto = "Contacto desde sitio web del colegio";
      const cuerpo = `Nombre: ${nombre}\nCorreo: ${correo}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`;
      
      // Crear y abrir el enlace mailto
      const mailtoLink = `mailto:antoniamorenocaceres36@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
      window.location.href = mailtoLink;
      
      // Mostrar la notificación y restaurar el botón después de un tiempo
      setTimeout(function() {
        showNotification();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        contactoForm.reset(); // Limpiar el formulario
      }, 1500);
    });
  }
  
  // Función para mostrar la notificación bonita
  function showNotification() {
    // Mostrar la notificación
    notification.classList.add("show");
    
    // Ocultar la notificación después de que termine la animación de la barra de progreso (4s)
    setTimeout(function() {
      notification.classList.remove("show");
    }, 4000);
  }
});