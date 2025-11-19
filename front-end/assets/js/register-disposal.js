const disposalForm = document.getElementById("disposalForm");
const pointIdSelect = document.getElementById("pointId");
const feedbackMessage = document.getElementById("feedbackMessage");

// Load disposal points into dropdown
async function loadPoints() {
  const points = await apiGet("/points");

  pointIdSelect.innerHTML = '<option value="">Selecione um ponto</option>';

  points.forEach((point) => {
    const option = document.createElement("option");
    option.value = point._id; // MongoDB returns _id
    option.textContent = point.name;
    pointIdSelect.appendChild(option);
  });
}

loadPoints();

// Submit disposal
disposalForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    userName: disposalForm.userName.value,
    pointId: disposalForm.pointId.value,
    wasteType: disposalForm.wasteType.value,
    disposalDate: disposalForm.disposalDate.value
  };

  const response = await apiPost("/disposal", payload);

  feedbackMessage.textContent = "Descarte registrado com sucesso!";
  feedbackMessage.style.color = "green";

  disposalForm.reset();
});
