// Formulario de reserva
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Obtener datos del formulario
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const service =
    document.getElementById("service").options[
      document.getElementById("service").selectedIndex
    ].text;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  // Validar campos
  if (!name || !phone || !email || !service || !date || !time) {
    showNotification(
      "Por favor, completa todos los campos del formulario.",
      "error"
    );
    return;
  }

  // Formatear fecha
  const formattedDate = new Date(date).toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Crear mensaje para WhatsApp
  const message =
    `Hola, me gustaría reservar un turno en Barbería Elite:%0A%0A` +
    `*Nombre:* ${name}%0A` +
    `*Teléfono:* ${phone}%0A` +
    `*Email:* ${email}%0A` +
    `*Servicio:* ${service}%0A` +
    `*Fecha:* ${formattedDate}%0A` +
    `*Hora:* ${time}%0A%0A` +
    `Por favor, confirmen mi reserva. ¡Gracias!`;

  // Redirigir a WhatsApp
  window.open(`https://wa.me/1234567890?text=${message}`, "_blank");

  // Mostrar mensaje de confirmación
  showNotification(
    "¡Gracias por tu reserva! Serás redirigido a WhatsApp para confirmar tu cita.",
    "success"
  );

  // Limpiar formulario
  this.reset();

  // Restablecer validación de fecha
  setMinDate();
});

// Validar que la fecha seleccionada no sea anterior a hoy
function setMinDate() {
  const dateInput = document.getElementById("date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

// Inicializar validación de fecha al cargar la página
document.addEventListener("DOMContentLoaded", setMinDate);

// Mostrar notificación
function showNotification(message, type) {
  // Crear elemento de notificación
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${
              type === "success" ? "fa-check-circle" : "fa-exclamation-circle"
            }"></i>
            <span>${message}</span>
        </div>
    `;

  // Estilos para la notificación
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === "success" ? "#4CAF50" : "#f44336"};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1001;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;

  // Agregar estilos de animación
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
    `;
  document.head.appendChild(style);

  // Agregar notificación al documento
  document.body.appendChild(notification);

  // Remover notificación después de 5 segundos
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);

  // Agregar keyframes para salida
  const slideOutStyle = document.createElement("style");
  slideOutStyle.textContent = `
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
  document.head.appendChild(slideOutStyle);
}

// Validación en tiempo real para el formulario
document.querySelectorAll(".form-control").forEach((input) => {
  input.addEventListener("blur", function () {
    validateField(this);
  });
});

function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = "";

  switch (field.type) {
    case "text":
      if (value.length < 2) {
        isValid = false;
        errorMessage = "El nombre debe tener al menos 2 caracteres";
      }
      break;
    case "tel":
      const phoneRegex = /^[0-9+\-\s()]{10,}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMessage = "Ingresa un número de teléfono válido";
      }
      break;
    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = "Ingresa un correo electrónico válido";
      }
      break;
  }

  if (field.id === "date" && value) {
    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      isValid = false;
      errorMessage = "No puedes seleccionar una fecha pasada";
    }
  }

  // Mostrar/ocultar mensaje de error
  let errorElement = field.parentNode.querySelector(".error-message");

  if (!isValid) {
    if (!errorElement) {
      errorElement = document.createElement("span");
      errorElement.className = "error-message";
      field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = errorMessage;
    errorElement.style.cssText =
      "color: #f44336; font-size: 0.8rem; margin-top: 5px; display: block;";
    field.style.borderColor = "#f44336";
  } else {
    if (errorElement) {
      errorElement.remove();
    }
    field.style.borderColor = "#4CAF50";

    // Remover el color verde después de un tiempo
    setTimeout(() => {
      field.style.borderColor = "#ddd";
    }, 2000);
  }

  return isValid;
}
