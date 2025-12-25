const nav = document.getElementById("navbar");        // Sélection de la navbar
const imgImprovise = document.getElementById("imgImprovise"); // Sélection de l'image "improvise"
const popup = document.getElementById("popup");      // Sélection du pop-up
const closeBtn = document.getElementById("closeBtn"); // Sélection du bouton pour fermer le pop-up

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;                  // Distance scroll depuis le haut
  const windowHeight = window.innerHeight;          // Hauteur de la fenêtre
  const docHeight = document.body.offsetHeight;     // Hauteur totale du document

  if (scrollTop > 0) nav.classList.add("shrink");   // Réduit la navbar quand on descend
  else nav.classList.remove("shrink");              // Rétablit sa taille initiale si tout en haut

  if (scrollTop > 300) imgImprovise.classList.add("active");   // Affiche l'image "improvise" après 300px
  else imgImprovise.classList.remove("active");                // Cache l'image si on remonte

  if (scrollTop + windowHeight >= docHeight - 5) popup.classList.add("active"); // Affiche le pop-up quand on atteint le bas
});

closeBtn.addEventListener("click", () => popup.classList.remove("active")); // Ferme le pop-up au clic
