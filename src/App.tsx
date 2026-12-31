import { useMemo, useState } from 'react';
import { Search, Play, ArrowLeft, Maximize2 } from 'lucide-react';

type Game = { title: string; category: string; url: string; image: string; };
const GAMES: Game[] = [
 {title:'GTA 3',category:'Action',url:'https://gta3.fiveplay.lol/game.html',image:'https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg'},
 {title:'GTA Vice City',category:'Action',url:'https://vc.fiveplay.lol/game.html',image:'https://subwaysurferscity.io/data/image/game/gta-vice-city.jpg'},
 {title:'Temple Run 2',category:'Action',url:'https://lovishm875-jpg.github.io/temple-run-2/',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNY6vQuxBPY8hv2rHmUxxTHKpksip3XZHrcMAIA6bxTg&s=10'},
 {title:'Granny 1',category:'Action',url:'https://web-games.io/granny.embed',image:'https://play-lh.googleusercontent.com/P8BbkQ6m0eCYYAx2tXTESBiIDQ2RESsSQp6oD8ZAP35rmEjmaXHMboYT6P807sAnfcuskKTdYbTyH5R0GCFk8Q'},
 {title:'Granny 2',category:'Action',url:'https://grannyonline.io/granny-2.embed',image:'https://play-lh.googleusercontent.com/X_9WQbosx62FK2V2BK1Tuh2f3FuwyhrznBBodZ6nxGphIC0PwU0YxTVDRpOhbVKquz4UzgZ4SbjwQhVYOvEGnA'},
 {title:'Granny 3',category:'Strategy',url:'https://web-games.io/granny-3.embed',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmOVy8xjBTWcSn1Fv9kjMTI8VFHdZ3nu64gibqdkhgxQ&s'},
 {title:'Cafe Racer',category:'Racing',url:'https://www.madkidgames.com/full/cafe-racer',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJYES1Dr_t1cV7XzjZ9XsZJyGRiv5r_6PeF-MRMB3hjBaTVzpLr30dnTU&s=10'},
 {title:'Shadow Fight 2',category:'Strategy',url:'https://www.madkidgames.com/full/shadow-fight-2',image:'https://store-images.s-microsoft.com/image/apps.33932.13834504625081463.cce24e98-ffbf-4503-9187-9da1cbb1d191.b1a4f7b2-5a45-4d05-98d4-205e1b5f9acf'},
 {title:'Chess Titans',category:'Action',url:'https://www.madkidgames.com/full/chess-titans',image:'https://upload.wikimedia.org/wikipedia/en/9/99/Chess_Titans_7.png'},
 {title:'Real Cricket 20',category:'Sports',url:'https://www.madkidgames.com/full/real-cricket-20',image:'https://play-lh.googleusercontent.com/Qg8lS42nDaRMqmu9jrr2Dtm0mdq_zTXsOsrwqJXhxcwhJfNQdNHCxz4jWGqF4Dxlvt0etRpflSBiSPaFd5iM'},
 {title:"Five Nights at Freddy's",category:'Strategy',url:'https://www.madkidgames.com/full/five-nights-at-freddys',image:'https://m.media-amazon.com/images/I/81+P6YZOiBL.png'},
 {title:'Geometry Dash',category:'Puzzle',url:'https://www.madkidgames.com/full/geometry-dash',image:'https://m.media-amazon.com/images/I/61mVIP6Oo1L.png'},
 {title:'Subway Surfers',category:'Arcade',url:'https://www.madkidgames.com/full/subway-surfers',image:'https://m.media-amazon.com/images/I/814fiB3EjKL.png'}
];
export default function App() {
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('All');
 const [active,setActive]=useState<Game|null>(null);
 const categories=['All','Action','Arcade','Puzzle','Strategy','Racing','Sports'];
 const visible=useMemo(()=>GAMES.filter(g=>(category==='All'||g.category===category)&&g.title.toLowerCase().includes(query.toLowerCase())),[query,category]);
 if(active) return <main className="min-h-screen bg-[#080808] text-white">
  <header className="flex items-center justify-between px-5 md:px-10 py-4 border-b border-[#d4af37]/30"><button onClick={()=>setActive(null)} className="flex items-center gap-2 text-[#e5c45a]"><ArrowLeft size={18}/> Back to games</button><strong className="text-lg">{active.title}</strong><a href={active.url} target="_blank" rel="noreferrer" className="text-[#e5c45a] flex gap-2 items-center">Open separately <Maximize2 size={16}/></a></header>
  <div className="max-w-6xl mx-auto p-3 md:p-6"><div className="aspect-video bg-black rounded-xl overflow-hidden border border-[#d4af37]/40"><iframe title={active.title} src={active.url} className="w-full h-full" allow="fullscreen; autoplay; gamepad; pointer-lock; clipboard-write" allowFullScreen/></div><p className="text-sm text-zinc-400 mt-3">If the game does not load here, use “Open separately”. Some game sites block embedding.</p></div>
 </main>;
 return <div className="min-h-screen bg-[#080808] text-white">
  <header className="sticky top-0 z-30 bg-[#080808]/95 backdrop-blur border-b border-[#d4af37]/30">
   <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap items-center gap-4 justify-between">
    <button onClick={()=>{setCategory('All');setQuery('')}} className="flex items-center gap-3"><span className="w-10 h-10 rounded-full border-2 border-[#d4af37] grid place-items-center text-[#f5d76e] font-black">L</span><span className="text-xl md:text-2xl font-black tracking-[.16em]">LOVISH</span></button>
    <div className="relative w-full sm:w-72"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37]" size={18}/><input aria-label="Search games" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search games..." className="w-full rounded-full bg-[#171717] border border-[#6e5b25] py-2.5 pl-10 pr-4 text-white outline-none focus:border-[#f5d76e]"/></div>
   </div>
  </header>
  <section className="relative overflow-hidden border-b border-[#d4af37]/20"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(212,175,55,.20),transparent_55%)]"/><div className="relative max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24"><p className="text-[#f5d76e] uppercase tracking-[.3em] text-xs font-bold mb-4">Your gaming destination</p><h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-2xl">PLAY BIG.<br/><span className="text-[#d4af37]">STAY LEGENDARY.</span></h1><p className="text-zinc-400 mt-5 max-w-lg">Discover your next favourite game. Choose a game and jump straight into the action.</p><button onClick={()=>document.getElementById('games')?.scrollIntoView({behavior:'smooth'})} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d4af37] text-black font-bold px-6 py-3 hover:bg-[#f5d76e] transition">Explore games <Play size={17} fill="currentColor"/></button></div></section>
  <main id="games" className="max-w-7xl mx-auto px-5 md:px-8 py-10"><div className="flex flex-wrap items-end justify-between gap-4 mb-7"><div><p className="text-[#d4af37] text-xs tracking-[.25em] uppercase font-bold">The collection</p><h2 className="text-3xl font-bold mt-2">Explore Games</h2></div><span className="text-sm text-zinc-500">{visible.length} games</span></div>
   <div className="flex gap-2 overflow-x-auto pb-4 mb-5">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm border transition ${category===c?'bg-[#d4af37] text-black border-[#d4af37] font-bold':'bg-[#151515] text-zinc-300 border-zinc-800 hover:border-[#d4af37]'}`}>{c}</button>)}</div>
   {visible.length===0?<p className="text-zinc-400 py-16 text-center">No games found. Try another search.</p>:<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">{visible.map(g=><button key={g.title} onClick={()=>setActive(g)} className="group text-left rounded-2xl overflow-hidden bg-[#151515] border border-[#d4af37]/20 hover:border-[#d4af37] transition-all duration-300 hover:scale-[1.035] hover:shadow-[0_12px_35px_rgba(212,175,55,.16)]"><div className="aspect-[4/3] overflow-hidden bg-[#202020]"><img src={g.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" onError={e=>{e.currentTarget.style.opacity='0'}}/></div><div className="p-3 md:p-4"><p className="font-bold truncate">{g.title}</p><div className="flex justify-between items-center mt-2"><span className="text-xs text-[#d4af37]">{g.category}</span><span className="text-xs text-zinc-500 flex items-center gap-1"><Play size={12}/> Play</span></div></div></button>)}</div>}
  </main><footer className="border-t border-[#d4af37]/20 text-center py-7 text-xs text-zinc-500">© {new Date().getFullYear()} LOVISH GAMES. Play your way.</footer>
 </div>;
}
