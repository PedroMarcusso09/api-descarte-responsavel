// Elements
const filterForm = document.getElementById("filterForm");
const historyTable = document.querySelector("#historyTable tbody");
const filterPointId = document.getElementById("filterPointId");

// Load points into dropdown (for filtering)
async function loadHistoryPoints() {
  const points = await apiGet("/points");

  filterPointId.innerHTML = '<option value="">Todos</option>';

  points.forEach((point) => {
    const option = document.createElement("option");
    option.value = point._id; // MongoDB ID
    option.textContent = point.name;
    filterPointId.appendChild(option);
  });
}

loadHistoryPoints();

// Process filter submit
filterForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Build query params based on real backend names
  const params = new URLSearchParams({
    pointId: filterForm.filterPointId.value,
    wasteType: filterForm.filterWasteType.value,
    userName: filterForm.filterUserName.value,
    startDate: filterForm.filterStartDate.value,
    endDate: filterForm.filterEndDate.value
  });

  // GET request
  const results = await apiGet(`/disposal?${params.toString()}`);

  // Clear table
  historyTable.innerHTML = "";

  // Fill table with results
  results.forEach((item) => {
    const row = document.createElement("tr");

    // Format date
    const date = new Date(item.disposalDate).toLocaleDateString("pt-BR");

    row.innerHTML = `
      <td>${date}</td>
      <td>${item.userName}</td>
      <td>${item.wasteType}</td>
      <td>${item.pointId}</td> <!-- You may replace this with point name if backend populates -->
    `;

    historyTable.appendChild(row);
  });
});
