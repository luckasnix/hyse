import type { CodegenConfig } from "@graphql-codegen/cli";

const codegenConfig = {
  schema: "../api/src/modules/comics/schema.graphql",
  documents: "src/graphql/*.graphql",
  generates: {
    "src/graphql/generated/": {
      preset: "client",
      presetConfig: { fragmentMasking: false, skipIndexFile: true },
      config: {
        documentMode: "string",
        useTypeImports: true,
        strictScalars: true,
        avoidOptionals: { field: true },
        scalars: {
          ComicStructure: "@hyse/contracts/comics#ComicStructure",
          ComicGenre: "@hyse/contracts/comics#ComicGenre",
          ContentWarning: "@hyse/contracts/comics#ContentWarning",
          PageBackgroundTexture: "@hyse/contracts/comics#PageBackgroundTexture",
          ComicRole: "@hyse/contracts/comics#ComicRole",
          SupportedLanguage: "@hyse/contracts/comics#SupportedLanguage",
          AdvertisementCtaPosition:
            "@hyse/contracts/comics#AdvertisementCtaPosition",
        },
      },
    },
  },
} satisfies CodegenConfig;

export default codegenConfig;
