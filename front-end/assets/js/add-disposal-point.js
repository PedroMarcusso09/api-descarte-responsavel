const disposalPointForm = document.getElementById("disposalPointForm");
const feedbackMessage = document.getElementById("feedbackMessage");

disposalPointForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const wasteCategories = Array.from(
    document.querySelectorAll("input[name='wasteCategories']:checked")
  ).map((item) => item.value);

  const payload = {
    name: disposalPointForm.name.value,
    neighborhood: disposalPointForm.neighborhood.value,
    placeType: disposalPointForm.placeType.value,
    wasteCategories,
    latitude: Number(disposalPointForm.latitude.value),
    longitude: Number(disposalPointForm.longitude.value)
  };

  const result = await apiPost("/points", payload);

  feedbackMessage.textContent = "Ponto de descarte cadastrado com sucesso!";
  feedbackMessage.style.color = "green";

  disposalPointForm.reset();
});
