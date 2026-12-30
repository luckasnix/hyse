import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";
import { IconBrandInstagram, IconBrandX } from "@tabler/icons-react";

import type { SocialLinksFragment } from "#/graphql/generated/graphql.ts";

const networks = [
  { key: "x", label: "X", Icon: IconBrandX },
  { key: "instagram", label: "Instagram", Icon: IconBrandInstagram },
] as const;

const buttonStyle: SxProps<Theme> = {
  color: "text.secondary",
  borderRadius: 1,
};

export type SocialLinksProps = Readonly<{
  name: string;
  links: SocialLinksFragment;
  sx?: SxProps<Theme>;
}>;

export const SocialLinks = ({ name, links, sx }: SocialLinksProps) => {
  const buttons = networks.map(({ key, label, Icon }) => {
    const href = links[key];
    if (!href) {
      return null;
    }

    return (
      <IconButton
        key={key}
        aria-label={`${name} on ${label}`}
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        size="small"
        sx={buttonStyle}
      >
        <Icon />
      </IconButton>
    );
  });

  if (!buttons.some(Boolean)) {
    return null;
  }

  return (
    <Stack direction="row" spacing={0.5} sx={sx}>
      {buttons}
    </Stack>
  );
};
