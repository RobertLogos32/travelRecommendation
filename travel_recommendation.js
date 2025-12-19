
const resultDiv = document.getElementById("dive");
resultDiv.style.display = "none";

function clearbtn() {
    resultDiv.innerHTML = "";
    resultDiv.style.display = "none";
    var input  = document.getElementById("serch");
    input.value = "";
    

}

function clearHtml(){
    resultDiv.innerHTML ="";
}


function search() {


    console.log("Search function called");
    const input  = document.getElementById("serch").value.toLowerCase();
    let dati;
        if(input != ""){
            resultDiv.style.display = "";
        }
        
        

        fetch('travel_recommendation_api.json')
          .then(response => response.json())
          .then(data => {
            

            const countries = data.countries || [];
            const beaches = data.beaches;
            const temples = data.temples; 
            const cities = []; 
           

            
            
            switch(input) {



                case 'countries' :
                    clearHtml();
                            for (const country of data.countries || []) {
                                resultDiv.innerHTML += `<h2>${country.name}</h2>`;
                                for (const city of country.cities || []) {
                                resultDiv.innerHTML += `<h3>${city.name}</h3>`;
                                resultDiv.innerHTML += `<img src="${city.imageUrl}" alt="${city.description}">`;
                                resultDiv.innerHTML += `<p>${city.description}</p>`;
                                }
                            }
            

                     break;
                case 'country':
                    clearHtml();
                            for (const country of data.countries || []) {
                                resultDiv.innerHTML += `<h2>${country.name}</h2>`;
                                for (const city of country.cities || []) {
                                resultDiv.innerHTML += `<h3>${city.name}</h3>`;
                                resultDiv.innerHTML += `<img src="${city.imageUrl}" alt="${city.description}">`;
                                resultDiv.innerHTML += `<p>${city.description}</p>`;
                                }
                            }


                    break;

                case 'beaches':
                    clearHtml();
                            for (const beach of beaches) {
                                resultDiv.innerHTML += `<h2>${beach.name}</h2>`;
                                resultDiv.innerHTML += `<img src="${beach.imageUrl}" alt="${beach.description}">`;
                                resultDiv.innerHTML += `<p>${beach.description}</p>`;
                            }


                    break;

                    
                case 'beach':
                    clearHtml();
                    for (const beach of beaches) {
                        resultDiv.innerHTML += `<h2>${beach.name}</h2>`;
                        resultDiv.innerHTML += `<img src="${beach.imageUrl}" alt="${beach.description}">`;
                        resultDiv.innerHTML += `<p>${beach.description}</p>`;
                    }

                    break;
                case 'temples':
                    clearHtml();
                        for (const temple of temples) {
                                resultDiv.innerHTML += `<h2>${temple.name}</h2>`;
                                resultDiv.innerHTML += `<img src="${temple.imageUrl}" alt="${temple.description}">`;
                                resultDiv.innerHTML += `<p>${temple.description}</p>`;
                            }

                        

                    
                    break;
                
                case "temple":
                    clearHtml();
                        for (const temple of temples) {
                                resultDiv.innerHTML += `<h2>${temple.name}</h2>`;
                                resultDiv.innerHTML += `<img src="${temple.imageUrl}" alt="${temple.description}">`;
                                resultDiv.innerHTML += `<p>${temple.description}</p>`;
                            }

                        

                    
                    break;

                default: 
                    clearHtml();
                        resultDiv.innerHTML = `<h2>Nessun Risultato per ${input}</h2>`    
                break;

            } 

           
            })
}




