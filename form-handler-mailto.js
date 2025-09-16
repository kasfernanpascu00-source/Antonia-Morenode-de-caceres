/**
 * Solución garantizada para el formulario de contacto
 * Utiliza el cliente de correo electrónico del usuario para asegurar la entrega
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
        <h4>¡Mensaje preparado!</h4>
        <p>Solo confirma el envío en tu aplicación de correo.</p>
      </div>
    `;
    document.body.appendChild(newToast);
  }
  
  if (contactoForm) {
    // Manejar envío del formulario
    contactoForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      // Obtener los valores del formulario
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const telefono = document.getElementById("telefono").value || "No proporcionado";
      const mensaje = document.getElementById("mensaje").value;
      
      // Mostrar indicador de carga
      const submitBtn = contactoForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparando...';
      submitBtn.disabled = true;
      
      // Crear enlace mailto
      const asunto = "Nuevo mensaje del sitio web del colegio";
      // Usar codificación URI para el cuerpo del mensaje
      const cuerpoMensaje = `
Nombre: ${nombre}
Correo: ${correo}
Teléfono: ${telefono}

Mensaje:
${mensaje}
      `;
      
      const mailtoLink = `mailto:antoniamorenocaceres36@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpoMensaje)}`;
      
      // Abrir el cliente de correo electrónico del usuario
      setTimeout(() => {
        window.location.href = mailtoLink;
        
        // Restaurar el botón
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          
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
        }, 1000);
      }, 500);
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