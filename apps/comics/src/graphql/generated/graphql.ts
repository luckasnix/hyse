/* eslint-disable */
import type { AdvertisementCtaPosition, ComicGenre, ComicRole, PageBackgroundTexture } from '@hyse/contracts/comics';
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AdvertisementCtaTone =
  | 'dark'
  | 'light';

export type ComicDirection =
  | 'eastern'
  | 'western';

export type ComicOrientation =
  | 'landscape'
  | 'portrait';

export type ComicDetailsQueryVariables = Exact<{
  id: string | number;
}>;


export type ComicDetailsQuery = { comic: { title: string, synopsis: string, coverUrl: string, genres: Array<ComicGenre>, socialLinks: { x: string | null, instagram: string | null }, chapters: Array<{ id: string, title: string, synopsis: string }>, credits: Array<{ roles: Array<ComicRole>, user: { id: string, username: string, avatarUrl: string | null } }> | null } | null };

export type SocialLinksFragment = { x: string | null, instagram: string | null };

export type ChapterItemFragment = { id: string, title: string, synopsis: string };

export type CreditItemFragment = { roles: Array<ComicRole>, user: { id: string, username: string, avatarUrl: string | null } };

export type ComicThumbnailFragment = { id: string, title: string, thumbnailUrl: string };

export type HomeQueryVariables = Exact<{ [key: string]: never; }>;


export type HomeQuery = { recommendations: Array<{ id: string, title: string, comics: Array<{ synopsis: string, id: string, title: string, thumbnailUrl: string }> }>, advertisements: Array<{ id: string, imageUrl: string, cta: { url: string, label: string, position: AdvertisementCtaPosition, tone: AdvertisementCtaTone } }> | null };

export type ProfileQueryVariables = Exact<{
  id: string | number;
}>;


export type ProfileQuery = { user: { profile: { username: string, displayName: string | null, avatarUrl: string | null, coverUrl: string | null, socialLinks: { x: string | null, instagram: string | null } }, works: Array<{ roles: Array<ComicRole>, comic: { id: string, title: string, thumbnailUrl: string } }> } | null };

export type ReadChapterQueryVariables = Exact<{
  id: string | number;
}>;


export type ReadChapterQuery = { chapter: { id: string, comic: { id: string, title: string, synopsis: string, direction: ComicDirection, orientation: ComicOrientation, chapters: Array<{ id: string, title: string, synopsis: string }> }, pages: Array<{ id: string, imageUrl: string, imageWidth: number, imageHeight: number, backgroundTexture: PageBackgroundTexture | null }> } | null };

export type ChapterCreditsQueryVariables = Exact<{
  id: string | number;
}>;


export type ChapterCreditsQuery = { chapter: { credits: Array<{ roles: Array<ComicRole>, user: { id: string, username: string, avatarUrl: string | null } }> } | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const SocialLinksFragmentDoc = new TypedDocumentString(`
    fragment SocialLinks on SocialLinks {
  x
  instagram
}
    `, {"fragmentName":"SocialLinks"}) as unknown as TypedDocumentString<SocialLinksFragment, unknown>;
export const ChapterItemFragmentDoc = new TypedDocumentString(`
    fragment ChapterItem on Chapter {
  id
  title
  synopsis
}
    `, {"fragmentName":"ChapterItem"}) as unknown as TypedDocumentString<ChapterItemFragment, unknown>;
export const CreditItemFragmentDoc = new TypedDocumentString(`
    fragment CreditItem on Credit {
  roles
  user {
    id
    username
    avatarUrl
  }
}
    `, {"fragmentName":"CreditItem"}) as unknown as TypedDocumentString<CreditItemFragment, unknown>;
export const ComicThumbnailFragmentDoc = new TypedDocumentString(`
    fragment ComicThumbnail on Comic {
  id
  title
  thumbnailUrl
}
    `, {"fragmentName":"ComicThumbnail"}) as unknown as TypedDocumentString<ComicThumbnailFragment, unknown>;
export const ComicDetailsDocument = new TypedDocumentString(`
    query ComicDetails($id: ID!) {
  comic(id: $id) {
    title
    synopsis
    coverUrl
    genres
    socialLinks {
      ...SocialLinks
    }
    chapters {
      ...ChapterItem
    }
    credits {
      ...CreditItem
    }
  }
}
    fragment SocialLinks on SocialLinks {
  x
  instagram
}
fragment ChapterItem on Chapter {
  id
  title
  synopsis
}
fragment CreditItem on Credit {
  roles
  user {
    id
    username
    avatarUrl
  }
}`) as unknown as TypedDocumentString<ComicDetailsQuery, ComicDetailsQueryVariables>;
export const HomeDocument = new TypedDocumentString(`
    query Home {
  recommendations {
    id
    title
    comics {
      ...ComicThumbnail
      synopsis
    }
  }
  advertisements {
    id
    imageUrl
    cta {
      url
      label
      position
      tone
    }
  }
}
    fragment ComicThumbnail on Comic {
  id
  title
  thumbnailUrl
}`) as unknown as TypedDocumentString<HomeQuery, HomeQueryVariables>;
export const ProfileDocument = new TypedDocumentString(`
    query Profile($id: ID!) {
  user(id: $id) {
    profile {
      username
      displayName
      avatarUrl
      coverUrl
      socialLinks {
        ...SocialLinks
      }
    }
    works {
      roles
      comic {
        ...ComicThumbnail
      }
    }
  }
}
    fragment SocialLinks on SocialLinks {
  x
  instagram
}
fragment ComicThumbnail on Comic {
  id
  title
  thumbnailUrl
}`) as unknown as TypedDocumentString<ProfileQuery, ProfileQueryVariables>;
export const ReadChapterDocument = new TypedDocumentString(`
    query ReadChapter($id: ID!) {
  chapter(id: $id) {
    id
    comic {
      id
      title
      synopsis
      direction
      orientation
      chapters {
        ...ChapterItem
      }
    }
    pages {
      id
      imageUrl
      imageWidth
      imageHeight
      backgroundTexture
    }
  }
}
    fragment ChapterItem on Chapter {
  id
  title
  synopsis
}`) as unknown as TypedDocumentString<ReadChapterQuery, ReadChapterQueryVariables>;
export const ChapterCreditsDocument = new TypedDocumentString(`
    query ChapterCredits($id: ID!) {
  chapter(id: $id) {
    credits {
      ...CreditItem
    }
  }
}
    fragment CreditItem on Credit {
  roles
  user {
    id
    username
    avatarUrl
  }
}`) as unknown as TypedDocumentString<ChapterCreditsQuery, ChapterCreditsQueryVariables>;