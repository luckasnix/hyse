import type { ComicRole } from "@hyse/contracts/comics";
import type {
  Advertisement,
  Chapter,
  Comic,
  Credit,
  Page,
  Recommendation,
  User,
} from "./generated/resolvers.ts";

export type ComicRecord = Omit<Comic, "chapters" | "credits">;
export type ChapterRecord = Omit<Chapter, "comic" | "credits" | "pages">;
export type PageRecord = Omit<Page, "chapter">;
export type UserRecord = Omit<User, "works">;
export type RecommendationRecord = Omit<Recommendation, "comics"> & {
  comicIds: string[];
};
type CreditRecord = { chapterId: string; userId: string; roles: ComicRole[] };
type Work = { comic: ComicRecord; roles: ComicRole[] };

export type Catalog = {
  comics: ComicRecord[];
  chapters: ChapterRecord[];
  pages: PageRecord[];
  users: UserRecord[];
  credits: CreditRecord[];
  recommendations: RecommendationRecord[];
  advertisements: Advertisement[];
};

export interface ComicsRepository {
  comics(): Promise<ComicRecord[]>;
  comic(id: string): Promise<ComicRecord | null>;
  chapters(comicId: string): Promise<ChapterRecord[]>;
  chapter(id: string): Promise<ChapterRecord | null>;
  pages(chapterId: string): Promise<PageRecord[]>;
  page(id: string): Promise<PageRecord | null>;
  comicCredits(comicId: string): Promise<Credit[]>;
  chapterCredits(chapterId: string): Promise<Credit[]>;
  user(id: string): Promise<UserRecord | null>;
  works(userId: string): Promise<Work[]>;
  recommendations(): Promise<RecommendationRecord[]>;
  recommendation(id: string): Promise<RecommendationRecord | null>;
  recommendedComics(
    recommendation: RecommendationRecord,
  ): Promise<ComicRecord[]>;
  advertisements(): Promise<Advertisement[]>;
  advertisement(id: string): Promise<Advertisement | null>;
}

export type ComicsContext = { repository: ComicsRepository };
