/**
 * Controlador del formulario de contacto
 * Gestiona la validación y visualización de notificaciones
 * Compatible con Formspree para garantizar la entrega de mensajes
 */

document.addEventListener("DOMContentLoaded", function() {
  // Elementos del DOM
  const contactoForm = document.getElementById("contactoForm");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("confirmacionModal");
  const btnCerrarModal = document.querySelector(".cerrar-modal");
  const btnConfirmar = document.querySelector(".btn-confirmar");
  
  // Añadir el toast si no existe
  if (!toast) {
    const newToast = document.createElement("div");
    newToast.id = "toast";
    newToast.className = "toast";
    newToast.innerHTML = `
      <div class="toast-icon"><i class="fas fa-check-circle"></i></div>
      <div class="toast-content">
        <h4>¡Mensaje enviado!</h4>
        <p>Tu mensaje ha sido enviado correctamente.</p>
      </div>
    `;
    document.body.appendChild(newToast);
  }
  
  if (contactoForm) {
    // Manejar envío del formulario
    contactoForm.addEventListener("submit", function(e) {
      e.preventDefault(); // Prevenir el envío normal del formulario
      
      // Obtener los valores del formulario
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const telefono = document.getElementById("telefono").value || "No proporcionado";
      const mensaje = document.getElementById("mensaje").value;
      
      // Mostrar indicador de carga
      const submitBtn = contactoForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
      submitBtn.disabled = true;
      
      // Preparar los datos para enviar a Formspree
      const formData = new FormData();
      formData.append("nombre", nombre);
      formData.append("correo", correo);
      formData.append("telefono", telefono);
      formData.append("mensaje", mensaje);
      
      // Enviar datos a Formspree
      fetch("https://formspree.io/f/antoniamorenocaceres36@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        if (response.ok) {
          // Mostrar confirmación
          if (toast) {
            toast.classList.add("show");
            setTimeout(() => {
              toast.classList.remove("show");
            }, 5000);
          }
          
          // Actualizar información en el modal y mostrarlo
          if (modal) {
            if (document.getElementById("confirmNombre")) {
              document.getElementById("confirmNombre").textContent = nombre;
              document.getElementById("confirmCorreo").textContent = correo;
              document.getElementById("confirmTelefono").textContent = telefono;
            }
            modal.style.display = "flex";
          }
          
          // Limpiar el formulario
          contactoForm.reset();
        } else {
          // Mostrar error
          mostrarError("Ocurrió un problema al enviar tu mensaje. Por favor, intenta de nuevo más tarde.");
        }
      })
      .catch(error => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        mostrarError("Error de conexión. Verifica tu conexión a internet e intenta de nuevo.");
        console.error("Error:", error);
      });
    });
  }
  
  // Función para mostrar mensajes de error
  function mostrarError(mensaje) {
    const errorToast = document.createElement("div");
    errorToast.classList.add("toast", "error-toast");
    errorToast.innerHTML = `
      <div class="toast-icon"><i class="fas fa-exclamation-circle"></i></div>
      <div class="toast-content">
        <h4>Error</h4>
        <p>${mensaje}</p>
      </div>
    `;
    
    document.body.appendChild(errorToast);
    
    // Mostrar y luego quitar después de 5 segundos
    setTimeout(() => errorToast.classList.add("show"), 100);
    setTimeout(() => {
      errorToast.classList.remove("show");
      setTimeout(() => errorToast.remove(), 500);
    }, 5000);
  }
  
  // Cerrar el modal al hacer clic en la X o en el botón Aceptar
  if (btnCerrarModal) {
    btnCerrarModal.addEventListener("click", function() {
      modal.style.display = "none";
    });
  }
  
  if (btnConfirmar) {
    btnConfirmar.addEventListener("click", function() {
      modal.style.display = "none";
    });
  }
  
  // Cerrar el modal al hacer clic fuera de él
  window.addEventListener("click", function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
  
  // Validación de campos mientras se escribe
  if (contactoForm) {
    const inputs = contactoForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
          this.classList.add('error');
        } else {
          this.classList.remove('error');
        }
      });
      
      input.addEventListener('input', function() {
        if (this.classList.contains('error') && this.value.trim()) {
          this.classList.remove('error');
        }
      });
    });
  }
});