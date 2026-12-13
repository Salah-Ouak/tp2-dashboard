/*hna le nom d'utilisateur s'affiche f header*/ 
const nomUtilisateur = document.querySelector("#nom-utilisateur");
if (nomUtilisateur) {
    nomUtilisateur.textContent = localStorage.getItem("nom");
}
/*hna kanthkm ble graphe li 3la lisr */
new Chart(document.querySelector("#graph-inscriptions"), {
type: "line",
data: {
labels: [" Sept.", "Oct.", "Nov.", "Déc."],
datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19] }]
},
options: { responsive: true, maintainAspectRatio: false }
});
/*hna kanthkm ble graphe li 3la limn */
new Chart(document.querySelector("#graph-filieres"), {
type: "doughnut",
data: {
labels: ["Informatique", "Gestion", "Réseaux"],
datasets: [{ data: [42, 35, 23], backgroundColor: ["#5272e9", "#9a72e6", "#f0a35b"], borderColor: "#ffffff", borderWidth: 4, hoverOffset: 5 }]
},
options: { responsive: true, maintainAspectRatio: false, cutout: "70%", plugins: { legend: { display: false } } }
});