function checkInput(e) {
  // const pattern = new RegExp(/([a-z0-9áéíóúñü_\-]+ *)+/i);
  const pattern = new RegExp(/^[a-zA-Z\s]+$/);
  let currentValue = e.target.value;
  if (pattern.test(currentValue)) {
    let validValue = currentValue.match(pattern)[0];
    e.target.value = validValue;
  } else {

    e.target.value = "";
  }

}

// Validar Teléfono

function validarTelefonoContacto(valuePhone) {
  var disabledElement = document.getElementById("FormButtonContact");
  telefono = document.getElementById("tel1");
  message = document.querySelector(".phoneClass");
  if (telefono.value !== valuePhone.value) {
    message.innerText =
      "Lo siento, el número de teléfono de confirmación que has proporcionado no coincide con el número previamente registrado.";
    disabledElement.classList.add("button-disabled");

  } else {
    message.innerText = "";

    disabledElement.classList.remove("button-disabled");
  }
}

function validarTelefonoPopup(valuePhone) {
  var disabledButtonElement = document.getElementById("formButtonPopup");
  tel = document.getElementById("tel1Popup");
  message = document.querySelector(".phoneClassWindows");
  if (tel.value != valuePhone.value) {
    message.innerText =
      "Lo siento, el número de teléfono de confirmación que has proporcionado no coincide con el número previamente registrado.";
    disabledButtonElement.classList.add("button-disabled");

  } else {
    message.innerText = "";
    disabledButtonElement.classList.remove("button-disabled");
  }
}
