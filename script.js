function calculer() {
  const affichage = document.getElementById("affichage");
  let expression = affichage.textContent;

  if (/^[0-9+\-*/.]+$/.test(expression)) {
    let result = eval(expression);
    if (isFinite(result)) {
      affichage.textContent = result;
    } else {
      affichage.textContent = "Erreur";
    }
  }
}