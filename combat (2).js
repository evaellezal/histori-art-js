let joueur1 = {
  name: prompt("Choisissez un nom pour le joueur 1"),
  pv: 20,
  attack: 3,
  precision: 0.5,
};

let joueur2 = {
  name: prompt("Choisissez un nom pour le joueur 2"),
  pv: 30,
  attack: 2,
  precision: 0.7,
};

function precis(joueur) {
  return Math.random() < joueur.precision;
}
//renvoie un notre entre 0 et 1, plus la valeur est proche de 1,
// plus l'attaque a une chance d'aboutir, et vice-versa, si le nombre est inférieur a la precision, alors l'attaque fonctionne


function attack(attaquant, defenseur) {
  console.log(attaquant.name, "attaque", defenseur.name);
  if (precis(attaquant)) {
    defenseur.pv -= attaquant.attack;
    console.log(attaquant.name, "a infligé", attaquant.attack, "dégâts à", defenseur.name);
  } else {
    console.log("L'attaque de", attaquant.name, "a raté !");
  }
  console.log(defenseur.name, "a maintenant", defenseur.pv, "points de vie restants.\n");
}

while (joueur1.pv > 0 && joueur2.pv > 0) {
  attack(joueur1, joueur2);
  if (joueur2.pv <= 0) {
    console.log(joueur2.name, "n'a plus de points de vie. ", joueur1.name , " remporte la partie !");
    break;
  }

  attack(joueur2, joueur1);
  if (joueur1.pv <= 0) {
    console.log(joueur1.name, "n'a plus de points de vie. ", joueur2.name , " remporte la partie !");
    break;
  }
}
