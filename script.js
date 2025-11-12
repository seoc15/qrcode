const button = document.getElementById("generate");
const input = document.getElementById("url");
const qrDiv = document.getElementById("qrcode");

button.addEventListener("click", () => {
  const url = input.value.trim();
  if (!url) {
    alert("Introduce una URL válida");
    return;
  }

  qrDiv.innerHTML = ""; // Limpiar QR previo

  QRCode.toCanvas(url, { width: 200 }, (err, canvas) => {
    if (err) {
      console.error(err);
      alert("Error generando QR");
      return;
    }
    qrDiv.appendChild(canvas);
  });
});
