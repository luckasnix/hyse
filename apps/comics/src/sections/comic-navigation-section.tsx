import Stack from "@mui/material/Stack";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { ChapterList } from "#/components/chapter-list.tsx";
import { CreditList } from "#/components/credit-list.tsx";
import { TabGroup } from "#/components/tab-group.tsx";
import type {
  ChapterItemFragment,
  CreditItemFragment,
} from "#/graphql/generated/graphql.ts";

export type ComicNavigationSectionProps = Readonly<{
  chapters: Array<ChapterItemFragment>;
  credits: Array<CreditItemFragment>;
}>;

export const ComicNavigationSection = ({
  credits,
  chapters,
}: ComicNavigationSectionProps) => {
  const { t } = useTranslation();

  const { locale } = useParams({ strict: false });

  const navigate = useNavigate();

  const navigateToChapter = (chapterId: string) => {
    navigate({
      to: "/{-$locale}/chapters/$chapterId",
      params: { locale, chapterId: chapterId },
    });
  };

  const navigateToUser = (userId: string) => {
    navigate({
      to: "/{-$locale}/users/$userId",
      params: { locale, userId: userId },
    });
  };

  return (
    <Stack component="section" spacing={2}>
      <TabGroup initialValue={0}>
        <TabGroup.List
          items={[
            { value: 0, label: t("navigation.chapters") },
            { value: 1, label: t("navigation.credits") },
          ]}
        />
        <TabGroup.Panel value={0}>
          <ChapterList
            chapters={chapters}
            selectedChapterId={null}
            onChapterClick={navigateToChapter}
          />
        </TabGroup.Panel>
        <TabGroup.Panel value={1}>
          <CreditList credits={credits} onCreditClick={navigateToUser} />
        </TabGroup.Panel>
      </TabGroup>
    </Stack>
  );
};
