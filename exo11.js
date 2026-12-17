fetch("http://192.168.56.101/test.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("resultat").textContent =
            JSON.stringify(data);
    })
    .catch(error => {
        console.log("Erreur :", error);
    });