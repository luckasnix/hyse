/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query ComicDetails($id: ID!) {\n  comic(id: $id) {\n    title\n    synopsis\n    coverUrl\n    genres\n    socialLinks {\n      ...SocialLinks\n    }\n    chapters {\n      ...ChapterItem\n    }\n    credits {\n      ...CreditItem\n    }\n  }\n}": typeof types.ComicDetailsDocument,
    "fragment SocialLinks on SocialLinks {\n  x\n  instagram\n}\n\nfragment ChapterItem on Chapter {\n  id\n  title\n  synopsis\n}\n\nfragment CreditItem on Credit {\n  roles\n  user {\n    id\n    username\n    avatarUrl\n  }\n}\n\nfragment ComicThumbnail on Comic {\n  id\n  title\n  thumbnailUrl\n}": typeof types.SocialLinksFragmentDoc,
    "query Home {\n  recommendations {\n    id\n    title\n    comics {\n      ...ComicThumbnail\n      synopsis\n    }\n  }\n  advertisements {\n    id\n    imageUrl\n    cta {\n      url\n      label\n      position\n      tone\n    }\n  }\n}": typeof types.HomeDocument,
    "query Profile($id: ID!) {\n  user(id: $id) {\n    profile {\n      username\n      displayName\n      avatarUrl\n      coverUrl\n      socialLinks {\n        ...SocialLinks\n      }\n    }\n    works {\n      roles\n      comic {\n        ...ComicThumbnail\n      }\n    }\n  }\n}": typeof types.ProfileDocument,
    "query ReadChapter($id: ID!) {\n  chapter(id: $id) {\n    id\n    comic {\n      id\n      title\n      synopsis\n      direction\n      orientation\n      chapters {\n        ...ChapterItem\n      }\n    }\n    pages {\n      id\n      imageUrl\n      imageWidth\n      imageHeight\n      backgroundTexture\n    }\n  }\n}\n\nquery ChapterCredits($id: ID!) {\n  chapter(id: $id) {\n    credits {\n      ...CreditItem\n    }\n  }\n}": typeof types.ReadChapterDocument,
};
const documents: Documents = {
    "query ComicDetails($id: ID!) {\n  comic(id: $id) {\n    title\n    synopsis\n    coverUrl\n    genres\n    socialLinks {\n      ...SocialLinks\n    }\n    chapters {\n      ...ChapterItem\n    }\n    credits {\n      ...CreditItem\n    }\n  }\n}": types.ComicDetailsDocument,
    "fragment SocialLinks on SocialLinks {\n  x\n  instagram\n}\n\nfragment ChapterItem on Chapter {\n  id\n  title\n  synopsis\n}\n\nfragment CreditItem on Credit {\n  roles\n  user {\n    id\n    username\n    avatarUrl\n  }\n}\n\nfragment ComicThumbnail on Comic {\n  id\n  title\n  thumbnailUrl\n}": types.SocialLinksFragmentDoc,
    "query Home {\n  recommendations {\n    id\n    title\n    comics {\n      ...ComicThumbnail\n      synopsis\n    }\n  }\n  advertisements {\n    id\n    imageUrl\n    cta {\n      url\n      label\n      position\n      tone\n    }\n  }\n}": types.HomeDocument,
    "query Profile($id: ID!) {\n  user(id: $id) {\n    profile {\n      username\n      displayName\n      avatarUrl\n      coverUrl\n      socialLinks {\n        ...SocialLinks\n      }\n    }\n    works {\n      roles\n      comic {\n        ...ComicThumbnail\n      }\n    }\n  }\n}": types.ProfileDocument,
    "query ReadChapter($id: ID!) {\n  chapter(id: $id) {\n    id\n    comic {\n      id\n      title\n      synopsis\n      direction\n      orientation\n      chapters {\n        ...ChapterItem\n      }\n    }\n    pages {\n      id\n      imageUrl\n      imageWidth\n      imageHeight\n      backgroundTexture\n    }\n  }\n}\n\nquery ChapterCredits($id: ID!) {\n  chapter(id: $id) {\n    credits {\n      ...CreditItem\n    }\n  }\n}": types.ReadChapterDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query ComicDetails($id: ID!) {\n  comic(id: $id) {\n    title\n    synopsis\n    coverUrl\n    genres\n    socialLinks {\n      ...SocialLinks\n    }\n    chapters {\n      ...ChapterItem\n    }\n    credits {\n      ...CreditItem\n    }\n  }\n}"): typeof import('./graphql').ComicDetailsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment SocialLinks on SocialLinks {\n  x\n  instagram\n}\n\nfragment ChapterItem on Chapter {\n  id\n  title\n  synopsis\n}\n\nfragment CreditItem on Credit {\n  roles\n  user {\n    id\n    username\n    avatarUrl\n  }\n}\n\nfragment ComicThumbnail on Comic {\n  id\n  title\n  thumbnailUrl\n}"): typeof import('./graphql').SocialLinksFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Home {\n  recommendations {\n    id\n    title\n    comics {\n      ...ComicThumbnail\n      synopsis\n    }\n  }\n  advertisements {\n    id\n    imageUrl\n    cta {\n      url\n      label\n      position\n      tone\n    }\n  }\n}"): typeof import('./graphql').HomeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Profile($id: ID!) {\n  user(id: $id) {\n    profile {\n      username\n      displayName\n      avatarUrl\n      coverUrl\n      socialLinks {\n        ...SocialLinks\n      }\n    }\n    works {\n      roles\n      comic {\n        ...ComicThumbnail\n      }\n    }\n  }\n}"): typeof import('./graphql').ProfileDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query ReadChapter($id: ID!) {\n  chapter(id: $id) {\n    id\n    comic {\n      id\n      title\n      synopsis\n      direction\n      orientation\n      chapters {\n        ...ChapterItem\n      }\n    }\n    pages {\n      id\n      imageUrl\n      imageWidth\n      imageHeight\n      backgroundTexture\n    }\n  }\n}\n\nquery ChapterCredits($id: ID!) {\n  chapter(id: $id) {\n    credits {\n      ...CreditItem\n    }\n  }\n}"): typeof import('./graphql').ReadChapterDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
