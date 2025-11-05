const vehicules = [
    {
        "id": 1,
        "type": "car",
        "brand": "Toyota",
        "model": "Corolla",
        "year": 2020
    },
    {
        "id": 2,
        "type": "car",
        "brand": "Jeep",
        "model": "Grand Cherokee",
        "year": 2022
    },
    {
        "id": 3,
        "type": "motorcycle",
        "brand": "Harley-Davidson",
        "model": "Street 750",
        "year": 2019
    },
    {
        "id": 4,
        "type": "truck",
        "brand": "Ford",
        "model": "F-150",
        "year": 2021
    }
]




// Afficher le premier élément du tableau
console.log(vehicules[0]);

// Ajouter un attribur au premier véhicule
vehicules[0].color = "Red";

// Avant suppression
console.log(vehicules);


// Suppression du dernier véhicule
vehicules.pop();

// Après suppression
console.log(vehicules);

// Ajout d'un nouveau véhicule

vehicules.push({
    "id": 5,
    "type": "car",
    "brand": "Honda",
    "model": "Civic",
    "year": 2023
});

// Affichage après ajout
console.log(vehicules);

// Chercher et afficher un véhicule par son nom
console.log("On cherche : Grand Cherokee");
console.log(vehicules.find(v => v.model === "Grand Cherokee"));



// Méthode pour supprimer le dernier élément d'un tableau : pop()
function supprimerDernierElement(arr) {
    arr.pop();
}

// Méthode pour ajouter un élément à la fin d'un tableau : push()
function ajouterElement(arr, element) {
    arr.push(element);
}

// Methode pour chercher un élement 
function chercherElementByModel(arr, model) {
    return arr.find(v => v.model === model);
}



// Tester les méthodes

// Suppression du dernier élément
supprimerDernierElement(vehicules);
console.log("Après suppression du dernier élément :");
console.log(vehicules);

// Ajout d'un nouvel élément
ajouterElement(vehicules, {
    "id": 6,
    "type": "motorcycle",  
    "brand": "Ducati",
    "model": "Monster",
    "year": 2024
});
console.log("Après ajout d'un nouvel élément :");
console.log(vehicules);

// Rechercher
console.log("Recherche du modèle 'Civic' :");
console.log(chercherElementByModel(vehicules, "Civic")); 