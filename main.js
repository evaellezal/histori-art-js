/* day/night mode */
console.log("mode jour/nuit")

const themeToggle = document.getElementById("themeToggle");
//appelle le bouton qui change en mode jour ou nuit

themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.dataset.theme === "dark";
    //change en mode sombre au click sur le bouton

    html.dataset.theme = isDark ? "light" : "dark";
    // si le thème est sombre, on passe en clair, sinon on passe en sombre

    themeToggle.textContent = isDark ? "Mode sombre" : "Mode clair";
    // si le thème est clair, on passe en sombre, sinon on passe en clair

    themeToggle.classList.add("clicked");
    // On ajoute une classe "clicked" pour animer le bouton

    setTimeout(() => themeToggle.classList.remove("clicked"), 200);
    // On retire la classe "clicked" après 200ms pour réinitialiser l'animation
});


/* tabs */
console.log("tabs")

const tabs = document.querySelectorAll(".tab");
// On récupère tous les éléments avec la classe "tab"
const contents = document.querySelectorAll(".tab-content");
//same avec tab-content

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        //evenement au click

        tabs.forEach(t => t.classList.remove("active"));
        //remove l'ancien onglet pour le remplacer par un nouveau 
        tab.classList.add("active");
        //ajoute un nouveau bouton

        contents.forEach(c => c.classList.remove("visible"));
        //retire visible, donc c'est caché, donc en gros si on appuis sur rare, commun se cache
        document.getElementById(tab.dataset.target).classList.add("visible");
        //et maintenant rare est visible, youpi! (ça marche pour toutes les possibilités ofc)
    });
});
