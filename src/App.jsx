import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await axios.get(
          'https://rickandmortyapi.com/api/character'
        );
        setCharacters(response.data.results);
      } catch (error) {
        console.error('ощибка при загрузке:', error);
      }
    };

    fetchCharacters();
  }, []);

  const getEpisodeNumber = (url) => {
  const parts = url.split('/');
  const lastPart = parts[parts.length - 1];
  return Number(lastPart)
    ? `Episode ${lastPart}`
    : 'Unknown';
};

  return (
    <div className="min-h-screen bg-[#201d5f] px-4 py-6 text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-2">
        {characters.map((character) => {
          const firstEpisode = character.episode[0] || '';
          const episodeDisplay = firstEpisode
            ? getEpisodeNumber(firstEpisode)
            : 'Unknown';

          return (
            <div
              key={character.id}
              className="flex overflow-hidden rounded-lg bg-[#3f3e3e]"
            >
              <img
                src={character.image}
                alt={character.name}
                className="h-full w-[220px] object-cover md:h-auto"
                onError={(e) => {
                  e.target.src =
                    'https://rickandmortyapi.com/api/character/avatar/18.jpeg';
                }}
              />

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="mb-3 text-3xl font-bold">
                    {character.name}
                  </h3>

                  <p className="mb-4 flex items-center text-xl">
                    <span
                      className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${
                        character.status === 'Alive'
                          ? 'bg-green-500'
                          : character.status === 'Dead'
                          ? 'bg-red-500'
                          : 'bg-gray-400'
                      }`}
                    ></span>
                    {character.status} — {character.species}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-400">
                      Last known location:
                    </p>
                    <p className="break-words text-base">
                      {character.location.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">First seen in:</p>
                    <p className="text-base">{episodeDisplay}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
