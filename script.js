document.addEventListener('DOMContentLoaded', () => {
    
    const API_URL = 'https://rickandmortyapi.com/api/character';
    const characterContainer = document.getElementById('character-container');

    fetchCharacters();
    function fetchCharacters() {
        fetch(API_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro na rede: ' + response.statusText);
                }
                return response.json();
            })
            .then(data => {
                const characters = data.results;
                characterContainer.innerHTML = ''; 
                characters.forEach(character => {
                    createCharacterCard(character);
                });
            })
            .catch(error => {
                console.error('Houve um problema ao buscar os personagens:', error);
                characterContainer.innerHTML = '<p>Não foi possível carregar os personagens. Tente novamente mais tarde.</p>';
            });
    }

    /**
     * @param {object} character 
     */
    function createCharacterCard(character) {
        const card = document.createElement('div');
        card.classList.add('card'); 

        const img = document.createElement('img');
        img.src = character.image;
        img.alt = character.name; 

        const name = document.createElement('h2');
        name.textContent = character.name;

        const species = document.createElement('p');
        species.textContent = `Espécie: ${character.species}`;
        species.classList.add('species'); 

        const origin = document.createElement('p');
        origin.textContent = `Origem: ${character.origin.name}`;
        origin.classList.add('origin');
        
        const location = document.createElement('p');
        location.textContent = `Localização: ${character.location.name}`;
        location.classList.add('location');

        const status = document.createElement('p');
        status.textContent = `Status: ${character.status}`; 
        status.classList.add(character.status); 

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(species);
        card.appendChild(origin); 
        card.appendChild(location); 
        card.appendChild(status);
        characterContainer.appendChild(card);
    }
});