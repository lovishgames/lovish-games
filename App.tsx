/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameCard } from './components/GameCard';
import { GamePlayer } from './components/GamePlayer';
import { ManageView } from './components/ManageView';
import { TopBar } from './components/TopBar';
import { HERO_ARTWORK } from './data/games';
import { useGameLibrary } from './hooks/useGameLibrary';
import { GameEntry, NavTab, SortOption } from './types/game';

export default function App() {
  const {
    games,
    loadingPublic,
    publicLoadError,
    refreshPublicGames,
    toggleFavorite,
    recordPlay,
    clearHistory,
  } = useGameLibrary();

  const [activeTab, setActiveTab] = useState<NavTab>('discover');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeGame = useMemo(
    () => (selectedGameId ? games.find((g) => g.id === selectedGameId) ?? null : null),
    [games, selectedGameId]
  );

  const handleSelectTab = (tab: NavTab) => {
    setSelectedGameId(null);
    setActiveTab(tab);
    setConfirmClearHistory(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayGame = (game: GameEntry) => {
    recordPlay(game.id);
    setSelectedGameId(game.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((game) => {
      if (!q) return true;
      const matchTitle = game.title.toLowerCase().includes(q);
      const matchDesc = (game.description ?? '').toLowerCase().includes(q);
      return matchTitle || matchDesc;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'most-played') return b.playCount - a.playCount || b.addedAt - a.addedAt;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return b.addedAt - a.addedAt;
    });
  }, [games, searchQuery, sortBy]);

  const favoriteGames = useMemo(() => games.filter((g) => g.favorite), [games]);

  const recentGames = useMemo(
    () =>
      games
        .filter((g) => Boolean(g.lastPlayedAt))
        .sort((a, b) => (b.lastPlayedAt ?? 0) - (a.lastPlayedAt ?? 0)),
    [games]
  );

  const otherGames = useMemo(
    () => games.filter((g) => g.id !== selectedGameId),
    [games, selectedGameId]
  );

  const scrollToGames = () => {
    const el = document.getElementById('all-games');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayNow = () => {
    if (games.length > 0) {
      handlePlayGame(games[0]);
      return;
    }
    handleSelectTab('discover');
    scrollToGames();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0E1014] text-[#F4F5F7]">
      <TopBar
        activeTab={activeTab}
        hasGames={games.length > 0}
        onSelectTab={handleSelectTab}
        onPlayNow={handlePlayNow}
      />

      <main className="flex-1">
        {activeGame ? (
          <GamePlayer
            game={activeGame}
            otherGames={otherGames}
            onBack={() => setSelectedGameId(null)}
            onPlayOther={handlePlayGame}
            onToggleFavorite={toggleFavorite}
          />
        ) : activeTab === 'favorites' ? (
          <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10">
            <div className="pb-8 border-b border-white/[0.08]">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
                Favorites
              </h1>
              <p className="text-[15px] text-[#9BA2B0] mt-2">
                Quick access to the games you keep coming back to.
              </p>
            </div>

            {favoriteGames.length === 0 ? (
              <div className="py-20 text-center max-w-md mx-auto">
                <p className="font-display text-xl font-semibold text-[#F4F5F7]">
                  No favorites yet
                </p>
                <p className="text-sm text-[#9BA2B0] mt-2 leading-relaxed">
                  Click the heart on any game card or inside the player to pin it here.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectTab('discover')}
                  className="mt-6 px-5 py-2.5 rounded-lg bg-[#15181E] hover:bg-[#1C2028] text-sm font-medium text-[#F4F5F7] transition-colors cursor-pointer"
                >
                  Browse Games
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {favoriteGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onPlay={handlePlayGame}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        ) : activeTab === 'recent' ? (
          <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-8 border-b border-white/[0.08]">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
                  Recently played
                </h1>
                <p className="text-[15px] text-[#9BA2B0] mt-2">
                  Pick up right where you left off.
                </p>
              </div>

              {recentGames.length > 0 && (
                <div className="shrink-0">
                  {confirmClearHistory ? (
                    <div className="inline-flex items-center gap-2 bg-[#15181E] px-3 py-1.5 rounded-lg">
                      <span className="text-xs text-[#F4F5F7]">Clear history?</span>
                      <button
                        type="button"
                        onClick={() => {
                          clearHistory();
                          setConfirmClearHistory(false);
                          notify('Play history cleared.');
                        }}
                        className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-500 text-xs font-semibold text-white cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearHistory(false)}
                        className="px-2 py-1 text-xs text-[#9BA2B0] hover:text-[#F4F5F7] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearHistory(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#15181E] hover:bg-[#1C2028] text-sm font-medium text-[#9BA2B0] hover:text-[#F4F5F7] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Clear History</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {recentGames.length === 0 ? (
              <div className="py-20 text-center max-w-md mx-auto">
                <p className="font-display text-xl font-semibold text-[#F4F5F7]">
                  Nothing played yet
                </p>
                <p className="text-sm text-[#9BA2B0] mt-2 leading-relaxed">
                  Games you launch in the theater player will show up here automatically.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectTab('discover')}
                  className="mt-6 px-5 py-2.5 rounded-lg bg-[#15181E] hover:bg-[#1C2028] text-sm font-medium text-[#F4F5F7] transition-colors cursor-pointer"
                >
                  Browse Games
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {recentGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onPlay={handlePlayGame}
                    onToggleFavorite={toggleFavorite}
                    showLastPlayed
                  />
                ))}
              </div>
            )}
          </section>
        ) : activeTab === 'manage' ? (
          <ManageView games={games} onPlay={handlePlayGame} />
        ) : (
          <>
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/[0.08]">
              <img
                src={HERO_ARTWORK}
                alt="Dark minimalist arcade showcase lit with warm amber light"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0E1014] via-[#0E1014]/85 to-[#0E1014]/25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1014] via-transparent to-[#0E1014]/35"
              />

              <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-28 lg:py-32">
                <div className="max-w-xl">
                  <p className="text-sm font-medium text-[#FB923C] mb-3">
                    Free online games
                  </p>
                  <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#F4F5F7] headline-balance">
                    Play free web games in one clean arcade.
                  </h1>
                  <p className="text-base sm:text-[17px] leading-relaxed text-[#CBD0DA] mt-5 max-w-lg">
                    Pick any game and play right in your browser with fullscreen theater mode,
                    saved favorites, and instant switching between titles.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mt-8">
                    <button
                      type="button"
                      onClick={scrollToGames}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F97316] hover:bg-[#FB923C] text-sm font-semibold text-[#0E1014] transition-colors cursor-pointer"
                    >
                      <span>Browse Games</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {publicLoadError && (
              <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-6">
                <div className="rounded-xl bg-[#15181E] ring-1 ring-white/[0.1] px-5 py-3.5 flex items-center justify-between gap-4 text-sm text-[#9BA2B0]">
                  <span>{publicLoadError}</span>
                  <button
                    type="button"
                    onClick={() => void refreshPublicGames()}
                    className="text-[#FB923C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}

            {/* Flat, category-free Game Grid */}
            <section
              id="all-games"
              className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                    All games
                  </h2>
                  <p className="text-sm text-[#9BA2B0] mt-1 tabular-nums">
                    {loadingPublic && games.length === 0
                      ? 'Loading games…'
                      : `${filteredGames.length} of ${games.length} ${games.length === 1 ? 'game' : 'games'} shown`}
                  </p>
                </div>

                {games.length > 0 && (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-[#6E7686] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search games…"
                        className="w-full sm:w-56 rounded-lg bg-[#15181E] pl-9 pr-3.5 py-2 text-sm text-[#F4F5F7] placeholder:text-[#6E7686] ring-1 ring-white/[0.08] focus:ring-[#F97316] focus:outline-none"
                      />
                    </div>

                    <select
                      aria-label="Sort games"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="rounded-lg bg-[#15181E] px-3.5 py-2 text-sm text-[#F4F5F7] ring-1 ring-white/[0.08] focus:ring-[#F97316] focus:outline-none"
                    >
                      <option value="newest">Recently Added</option>
                      <option value="most-played">Most Played</option>
                      <option value="title">Title A–Z</option>
                    </select>
                  </div>
                )}
              </div>

              {loadingPublic && games.length === 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[0, 1, 2, 3].map((slot) => (
                    <div key={slot} className="space-y-3 animate-pulse">
                      <div className="aspect-[4/3] rounded-xl bg-[#15181E]" />
                      <div className="h-4 w-2/3 rounded bg-[#15181E]" />
                      <div className="h-3 w-1/2 rounded bg-[#15181E]" />
                    </div>
                  ))}
                </div>
              ) : games.length === 0 ? (
                <div className="py-16 px-6 text-center rounded-xl bg-[#15181E] ring-1 ring-white/[0.06]">
                  <p className="font-display text-xl font-semibold text-[#F4F5F7]">
                    Ready to publish your games
                  </p>
                  <p className="text-sm text-[#9BA2B0] mt-2 max-w-md mx-auto leading-relaxed">
                    No games are in the public catalog yet. Add the embed links to make them live for everyone.
                  </p>
                </div>
              ) : filteredGames.length === 0 ? (
                <div className="py-14 text-center rounded-xl bg-[#15181E] ring-1 ring-white/[0.06]">
                  <p className="text-base font-medium text-[#F4F5F7]">
                    No games match &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-3 text-sm font-medium text-[#FB923C] hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onPlay={handlePlayGame}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-white/[0.08] mt-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#9BA2B0]">
          <span>lovish-games</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleSelectTab('discover')}
              className="hover:text-[#F4F5F7] transition-colors cursor-pointer"
            >
              Games
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('favorites')}
              className="hover:text-[#F4F5F7] transition-colors cursor-pointer"
            >
              Favorites
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('manage')}
              className="hover:text-[#F4F5F7] transition-colors cursor-pointer"
            >
              Library
            </button>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#1C2028] ring-1 ring-white/[0.14] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
