// Page catalogue : bouton « Ajouter au panier » et compteur

(function () {
  var compteur = document.getElementById("compteur-panier");
  var boutons = document.querySelectorAll(".btn-panier");
  var total = 0;

  function afficher() {
    compteur.textContent = total;
  }

  boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      total += 1;
      afficher();
    });
  });

  afficher();
})();
