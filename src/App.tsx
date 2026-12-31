import { useMemo, useState } from 'react';
import { Search, Play, ArrowLeft, ExternalLink } from 'lucide-react';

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
];

const CATEGORIES = ['All', 'Action', 'Arcade', 'Horror', 'Racing', 'Sports', 'Board'];

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState<Game | null>(null);

  const visible = useMemo(
    () => GAMES.filter((game) =>
      (category === 'All' || game.category === category) &&
      game.title.toLowerCase().includes(query.trim().toLowerCase())
    ),
    [query, category]
  );

  if (active) {
    return (
      <main className="min-h-screen bg-[#080808] text-white">
        <header className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-10 py-4 border-b border-[#d4af37]/25">
          <button onClick={() => setActive(null)} className="flex items-center gap-2 text-[#e5c45a] hover:text-white">
            <ArrowLeft size={18} /> All games
          </button>
          <strong className="text-lg">{active.title}</strong>
          <a href={active.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-[#e5c45a] hover:text-white">
            Open in new tab <ExternalLink size={15} />
          </a>
        </header>
        <div className="max-w-6xl mx-auto p-3 md:p-6">
          <div className="aspect-video bg-black overflow-hidden border border-white/10">
            <iframe title={active.title} src={active.url} className="w-full h-full" allow="fullscreen; autoplay; gamepad; pointer-lock; clipboard-write" allowFullScreen />
          </div>
          <p className="text-sm text-zinc-500 mt-3">Some games don't allow embedding. If this one doesn't load, open it in a new tab.</p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <header className="sticky top-0 z-30 bg-[#080808] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 min-h-[76px] flex flex-wrap items-center justify-between gap-4 py-3">
          <button onClick={() => { setCategory('All'); setQuery(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3" aria-label="Lovish home">
            <span className="text-2xl font-black tracking-[.12em]">LOVISH<span className="text-[#d4af37]">.</span></span>
          </button>
          <label className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37]" size={17} />
            <input aria-label="Search games" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a game" className="w-full rounded-md bg-[#141414] border border-white/15 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#d4af37]" />
          </label>
        </div>
      </header>

      <main>
        <section className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
            <p className="text-[#d4af37] text-xs font-semibold tracking-[.22em] uppercase mb-3">The game shelf</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Pick a game.<br />Get playing.</h1>
            <p className="mt-4 max-w-xl text-zinc-400 text-sm md:text-base">A collection of games to jump into whenever you feel like playing.</p>
            <a href="#games" className="inline-flex items-center gap-2 mt-7 px-5 py-2.5 bg-[#d4af37] text-black text-sm font-semibold hover:bg-[#f0d36b] transition-colors">
              Browse games <Play size={15} fill="currentColor" />
            </a>
          </div>
        </section>

        <section id="games" className="max-w-7xl mx-auto px-5 md:px-8 py-9 md:py-12">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[.18em] text-zinc-500">Browse the collection</p>
              <h2 className="text-2xl font-semibold mt-1">Games</h2>
            </div>
            <span className="text-xs text-zinc-500">{visible.length} titles</span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
            {CATEGORIES.map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap px-4 py-2 text-sm border transition-colors ${category === item ? 'bg-[#d4af37] border-[#d4af37] text-black font-semibold' : 'bg-transparent border-white/15 text-zinc-400 hover:border-[#d4af37] hover:text-white'}`}>
                {item}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="py-16 text-center text-sm text-zinc-500">No matches. Try a different game name.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {visible.map((game) => (
                <button key={game.title} onClick={() => setActive(game)} className="group text-left bg-[#131313] border border-white/10 hover:border-[#d4af37]/70 transition-colors">
                  <div className="aspect-[4/3] overflow-hidden bg-[#1b1b1b]">
                    <img src={game.image} alt={game.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />
                  </div>
                  <div className="px-3 py-3">
                    <p className="font-semibold text-sm md:text-base truncate">{game.title}</p>
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="text-xs text-zinc-500">{game.category}</span>
                      <span className="text-xs text-[#d4af37] flex items-center gap-1"><Play size={11} fill="currentColor" /> Play</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-wrap justify-between gap-2 text-xs text-zinc-600">
          <span>LOVISH GAMES</span>
          <span>© {new Date().getFullYear()} Lovish</span>
        </div>
      </footer>
    </div>
  );
}
