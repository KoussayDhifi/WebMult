class livre {
	
	constructor(titre, auteur, annee) {
		this.titre = titre;
		this.auteur = auteur;
		this.annee = annee
	}

	getInfo () {
		return `titre: ${this.titre}, auteur: ${this.auteur}, annee: ${this.annee}`;
	}


	


}
