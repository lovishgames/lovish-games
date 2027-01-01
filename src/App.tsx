import { useMemo, useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';

type Game = { title: string; category: string; url: string; image: string };

const GAMES: Game[] = [
  { title: 'GTA 3', category: 'Action', url: 'https://gta3.fiveplay.lol/game.html', image: 'https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg' },
  { title: 'GTA Vice City', category: 'Action', url: 'https://vc.fiveplay.lol/game.html', image: 'https://subwaysurferscity.io/data/image/game/gta-vice-city.jpg' },
  { title: 'Temple Run 2', category: 'Arcade', url: 'https://lovishm875-jpg.github.io/temple-run-2/', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNY6vQuxBPY8hv2rHmUxxTHKpksip3XZHrcMAIA6bxTg&s=10' },
  { title: 'Granny', category: 'Horror', url: 'https://web-games.io/granny.embed', image: 'https://play-lh.googleusercontent.com/P8BbkQ6m0eCYYAx2tXTESBiIDQ2RESsSQp6oD8ZAP35rmEjmaXHMboYT6P807sAnfcuskKTdYbTyH5R0GCFk8Q' },
  { title: 'Granny 2', category: 'Horror', url: 'https://grannyonline.io/granny-2.embed', image: 'https://play-lh.googleusercontent.com/X_9WQbosx62FK2V2BK1Tuh2f3FuwyhrznBBodZ6nxGphIC0PwU0YxTVDRpOhbVKquz4UzgZ4SbjwQhVYOvEGnA' },
  { title: 'Granny 3', category: 'Horror', url: 'https://web-games.io/granny-3.embed', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmOVy8xjBTWcSn1Fv9kjMTI8VFHdZ3nu64gibqdkhgxQ&s' },
  { title: 'Cafe Racer', category: 'Racing', url: 'https://www.madkidgames.com/full/cafe-racer', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJYES1Dr_t1cV7XzjZ9XsZJyGRiv5r_6PeF-MRMB3hjBaTVzpLr30dnTU&s=10' },
  { title: 'Shadow Fight 2', category: 'Action', url: 'https://www.madkidgames.com/full/shadow-fight-2', image: 'https://store-images.s-microsoft.com/image/apps.33932.13834504625081463.cce24e98-ffbf-4503-9187-9da1cbb1d191.b1a4f7b2-5a45-4d05-98d4-205e1b5f9acf' },
  { title: 'Chess Titans', category: 'Board', url: 'https://www.madkidgames.com/full/chess-titans', image: 'https://upload.wikimedia.org/wikipedia/en/9/99/Chess_Titans_7.png' },
  { title: 'Real Cricket 20', category: 'Sports', url: 'https://www.madkidgames.com/full/real-cricket-20', image: 'https://play-lh.googleusercontent.com/Qg8lS42nDaRMqmu9jrr2Dtm0mdq_zTXsOsrwqJXhxcwhJfNQdNHCxz4jWGqF4Dxlvt0etRpflSBiSPaFd5iM' },
  { title: "Five Nights at Freddy's", category: 'Horror', url: 'https://www.madkidgames.com/full/five-nights-at-freddys', image: 'https://m.media-amazon.com/images/I/81+P6YZOiBL.png' },
  { title: 'Geometry Dash', category: 'Arcade', url: 'https://www.madkidgames.com/full/geometry-dash', image: 'https://m.media-amazon.com/images/I/61mVIP6Oo1L.png' },
  { title: 'Subway Surfers', category: 'Arcade', url: 'https://www.madkidgames.com/full/subway-surfers', image: 'https://m.media-amazon.com/images/I/814fiB3EjKL.png' },
  { title: 'Minecraft', category: 'Sandbox', url: 'https://mathlibassets.calcmath.net/embed/minecraft-112/index.html', image: 'https://images.stopgame.ru/games/logos/11972/c896x896/EHSfgnTQUVhDyC5BTNbNJA/minecraft-square.jpg' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<Game | null>(null);

  const visible = useMemo(
    () => GAMES.filter((game) => game.title.toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  );

  if (active) {
    return (
      <main className="h-screen w-screen overflow-hidden bg-black text-white">
        <header className="site-header relative z-10 flex h-12 items-center justify-between gap-4 px-4 md:px-6">
          <button onClick={() => setActive(null)} className="flex items-center gap-2 text-zinc-300 hover:text-white">
            <ArrowLeft size={18} /> All games
          </button>
          <strong className="text-base md:text-lg">{active.title}</strong>
        </header>
        <div className="h-[calc(100vh-3rem)] w-full overflow-hidden bg-black">
          {active.title === 'Minecraft' ? (
            <iframe
              src="https://mathlibassets.calcmath.net/embed/minecraft-112/index.html"
              title="Minecraft"
              allow="autoplay; fullscreen *; gamepad; pointer-lock"
              sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-modals allow-orientation-lock allow-presentation"
              allowFullScreen
              referrerPolicy="no-referrer"
              className="w-full h-full block border-0 bg-[#07080A]"
            />
          ) : (
            <iframe
              title={active.title}
              src={active.url}
              className="block h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-orientation-lock"
              allow="fullscreen; autoplay; gamepad; pointer-lock"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#101113] text-white">
      <header className="site-header sticky top-0 z-30">
        <div className="max-w-[1500px] mx-auto px-4 md:px-7 min-h-[78px] flex items-center gap-5">
          <button onClick={() => setQuery('')} aria-label="Lovish home" className="shrink-0">
            <img src="/Regal%20Lion%20Gaming%20Logo.png" alt="Lovish Games" className="w-[154px] md:w-[176px] h-auto" />
          </button>
          <div className="ml-auto relative w-full max-w-[330px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={17} />
            <input
              aria-label="Search games"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="search-field w-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>
        </div>
      </header>

      <main id="games" className="max-w-[1500px] mx-auto px-4 md:px-7 pt-7 pb-12">
        {visible.length === 0 ? (
          <p className="py-16 text-center text-sm text-zinc-500">No games found.</p>
        ) : (
          <div className="game-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {visible.map((game) => (
              <button key={game.title} onClick={() => setActive(game)} className="game-tile text-left">
                <div className="game-shot aspect-[4/3] overflow-hidden bg-[#1b1c1f]">
                  <img src={game.image} alt={game.title} loading="lazy" className="game-image w-full h-full object-cover" onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />
                  <div className="game-name">
                    <span className="font-semibold text-sm md:text-[15px]">{game.title}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
