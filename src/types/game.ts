export type GameCategory =
  | 'Action' | 'Arcade' | 'Puzzle' | 'Strategy' | 'Racing' | 'Sports' | 'Card & Board';

export const GAME_CATEGORIES: GameCategory[] = [
  'Action', 'Arcade', 'Puzzle', 'Strategy', 'Racing', 'Sports', 'Card & Board',
];
export type AspectMode = '16:9' | '4:3' | 'fill';
export type NavTab = 'discover' | 'favorites' | 'recent' | 'manage';
export type SortOption = 'newest' | 'most-played' | 'title';
export interface GameEntry {
  id: string; title: string; category: GameCategory; embedUrl: string;
  rawEmbed?: string; thumbnail?: string; description?: string; controls?: string;
  aspectMode: AspectMode; allowPermissions: string[]; favorite: boolean;
  playCount: number; addedAt: number; lastPlayedAt?: number; bundled?: boolean;
  isPublic?: boolean; ownerId?: string; strictSandbox?: boolean;
}
export interface ParsedEmbedResult {
  ok: boolean; embedUrl?: string; suggestedTitle?: string; suggestedAspect?: AspectMode;
  allowPermissions: string[]; warning?: string; error?: string;
}
export interface CoverPreset { id: string; label: string; src: string; categories: GameCategory[]; }
export interface GenreShelf {
  id: string; title: string; subtitle: string; defaultCategory: GameCategory;
  categories: GameCategory[]; cover: string;
}
