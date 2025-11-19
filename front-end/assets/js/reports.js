// Element references
const topDisposalPoint = document.getElementById("topDisposalPoint");
const mostFrequentWasteType = document.getElementById("mostFrequentWasteType");
const averageDisposalsPerDayLast30Days = document.getElementById("averageDisposalsPerDayLast30Days");
const totalUsers = document.getElementById("totalUsers");
const totalDisposalPoints = document.getElementById("totalDisposalPoints");
const totalDisposals = document.getElementById("totalDisposals");
const growthPercentLast30Days = document.getElementById("growthPercentLast30Days");

// Load reports from backend
async function loadReports() {
  const data = await apiGet("/report");

  topDisposalPoint.textContent =
    data.topDisposalPoint?.name || "Nenhum dado encontrado";

  mostFrequentWasteType.textContent =
    data.mostFrequentWasteType || "Nenhum dado encontrado";

  averageDisposalsPerDayLast30Days.textContent =
    data.averageDisposalsPerDayLast30Days ?? "0";

  totalUsers.textContent = data.totalUsers ?? "0";

  totalDisposalPoints.textContent = data.totalDisposalPoints ?? "0";

  totalDisposals.textContent = data.totalDisposals ?? "0";

  growthPercentLast30Days.textContent =
    data.growthPercentLast30Days !== undefined
      ? data.growthPercentLast30Days + "%"
      : "Sem dados";
}

loadReports();

