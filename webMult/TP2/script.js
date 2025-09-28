 let taches = JSON.parse(localStorage.getItem("taches")) || [];
        console.log("Bonjour");

        function getTache() {
            let input = document.getElementById("tache");
            let tache = input.value;
            taches.push({"texte":tache, "terminee": false});
            localStorage.setItem("taches", JSON.stringify(taches));
            document.getElementById("tache").value = "";
            afficherTaches();
            
        }

        function afficherTaches() {
            
            let liste = document.getElementById("tasklist");
            liste.innerHTML = "";
            let terminee = 0;
            let encours = 0;
            for (let i = 0; i < taches.length; i++) {
                let item = document.createElement("li");
                item.innerHTML = `<span id="specificTask${i}">${taches[i]['texte']}</span> <button onclick="supprimerTache(${i})">Supprimer</button> <button onclick="TerminerTache(${i})">Terminer</button>`;
                liste.appendChild(item);   
                if (taches[i]['terminee']) {
                    document.getElementById(`specificTask${i}`).style.textDecoration = "line-through";
                    terminee++;
                }else {
                    encours++;
                }
                
            }
            document.getElementById("terminee").innerText = `Taches terminées : ${terminee}`;
            document.getElementById("encours").innerText = `Taches en cours : ${encours}`;
            
        }

        function supprimerTache(index) {
            taches.splice(index, 1);
            localStorage.setItem("taches", JSON.stringify(taches));
            afficherTaches();
        }

        function TerminerTache(index) {
            let item = document.getElementById(`specificTask${index}`);
            taches[index]['terminee'] = !taches[index]['terminee'];
            localStorage.setItem("taches", JSON.stringify(taches));
            afficherTaches();
        }

        function viderTaches() {
            taches = [];
            localStorage.setItem("taches", JSON.stringify(taches));
            afficherTaches();
        }

        function rechercheTache () {
            let input = document.getElementById("recherche").value.toLowerCase();
            let liste = document.getElementById("tasklist");
            liste.innerHTML = "";
            for (let i = 0; i < taches.length; i++) {
                if (taches[i]['texte'].toLowerCase().includes(input)) {
                    let item = document.createElement("li");
                    item.innerHTML = `<span id="specificTask${i}">${taches[i]['texte']}</span> <button onclick="supprimerTache(${i})">Supprimer</button> <button onclick="TerminerTache(${i})">Terminer</button>`;
                    liste.appendChild(item);   
                    if (taches[i]['terminee']) {
                        document.getElementById(`specificTask${i}`).style.textDecoration = "line-through";
                    }
                }
            }
        }
