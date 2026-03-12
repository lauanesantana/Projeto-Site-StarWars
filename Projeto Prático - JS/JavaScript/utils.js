function renderList(data, listElement, type) {
    listElement.innerHTML = "";

    data.forEach((item) => {
        const li = document.createElement("li");
        li.className = "list-group-item list-group-item-action";
        li.textContent = item.name || item.title;

        li.addEventListener("click", () => showDetails(item, type));

        listElement.appendChild(li);
    });
}



function showDetails(item, type) {
    
   
    const darkSideCharacters = ["Darth Vader", "Palpatine", "Darth Maul", "Kylo Ren", "Count Dooku", "General Grievous"];
    const characterName = item.name || item.title;
    
 
    const modalElement = document.getElementById("detailsModal");
    modalElement.classList.remove('light-side-modal', 'dark-side-modal');
    
    let sideClass = '';
    if (type === 'personagens' && characterName) {
        if (darkSideCharacters.includes(characterName)) {
            sideClass = 'dark-side-modal'; 
        } else {
            sideClass = 'light-side-modal'; 
        }
    }
    
  
    if (sideClass) {
        modalElement.classList.add(sideClass);
    }
    

    const keyMap = {
        "title": "Título",
        "name": "Nome",
        "model": "Modelo",
        "starship_class": "Classe",
        "manufacturer": "Fabricante",
        "cost_in_credits": "Custo em Créditos",
        "length": "Comprimento",
        "max_atmosphering_speed": "Velocidade Máx. Atmosférica",
        "crew": "Tripulação",
        "passengers": "Passageiros",
        "cargo_capacity": "Capacidade de Carga",
        "consumables": "Consumíveis",
        "hyperdrive_rating": "Rating de Hyperdrive",
        "MGLT": "MGLT (Velocidade)",
        "birth_year": "Ano de Nascimento",
        "eye_color": "Cor dos Olhos",
        "gender": "Gênero",
        "hair_color": "Cor do Cabelo",
        "height": "Altura",
        "mass": "Massa",
        "skin_color": "Cor da Pele",
        "classification": "Classificação",
        "designation": "Designação",
        "average_height": "Altura Média",
        "average_lifespan": "Tempo de Vida Médio",
        "language": "Idioma",
        "diameter": "Diâmetro",
        "rotation_period": "Período de Rotação",
        "orbital_period": "Período Orbital",
        "gravity": "Gravidade",
        "population": "População",
        "climate": "Clima",
        "terrain": "Terreno",
        "surface_water": "Água Superficial",
        "director": "Diretor",
        "producer": "Produtor",
        "release_date": "Data de Lançamento",
        
        
        "url": null, "created": null, "edited": null, "homeworld": null,
        "films": null, "species": null, "vehicles": null, "starships": null, 
        "residents": null, "people": null
    };

    
    let html = ``; 

    
    for (const key in item) {
        
        if (keyMap[key] === null || Array.isArray(item[key]) || typeof item[key] !== "string") {
            continue;
        }

        const label = keyMap[key] || key; 
        let value = item[key];

        
        if (value === 'unknown' || value === 'n/a') {
            value = 'Desconhecido';
        } else if (key === "height" || key === "average_height") {
            value = `${value} cm`;
        } else if (key === "mass") {
            value = `${value} kg`;
        } else if (key === "cost_in_credits") {
            value = `${value} C`;
        }

        
        html += `<p><strong>${label}:</strong> ${value}</p>`;
    }

    
    document.getElementById("modalTitle").innerText = characterName;
    document.getElementById("modalBody").innerHTML = html;

    
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
}



function filterList(search, listElem) {
    const items = listElem.querySelectorAll("li");

    items.forEach(li => {
        li.style.display = li.textContent.toLowerCase().includes(search.toLowerCase())
            ? "block"
            : "none";
    });
}

