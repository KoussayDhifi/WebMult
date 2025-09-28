class Etudiant {
	constructor(nom, note) {
		this.nom = nom;
		this.note = note;
	}

	getMention () {
		if (this.note >= 16) {
			return "Tres Bien";
		}else if (this.note >= 14) {
			return "Bien";
		}else if (this.note >= 10) {
			return "Passable";
		}else {
			return "Echec";
		}

	}


}

let etudiant1 = new Etudiant("Ali", 18);
let etudiant2 = new Etudiant("Sara", 12);
let etudiant3 = new Etudiant("Omar", 8);

console.log(etudiant1.nom + " : " + etudiant1.getMention());
console.log(etudiant2.nom + " : " + etudiant2.getMention());
console.log(etudiant3.nom + " : " + etudiant3.getMention());