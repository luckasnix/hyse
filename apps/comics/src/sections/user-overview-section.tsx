import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import type { CSSProperties } from "react";

import { SocialLinks } from "#/components/social-links.tsx";
import { imageDimensions } from "#/constants/common.ts";
import type { ProfileQuery } from "#/graphql/generated/graphql.ts";

const containerStyle: SxProps<Theme> = {
  marginBottom: 5,
};

const coverStyle: CSSProperties = {
  width: "100%",
  maxWidth: imageDimensions.cover.width,
  height: imageDimensions.cover.height,
  borderRadius: "4px",
  objectFit: "cover",
};

const profileRowStyle: SxProps<Theme> = {
  marginTop: 1,
  alignItems: "start",
};

const avatarStyle: CSSProperties = {
  width: "96px",
  height: "96px",
  borderRadius: "16px",
  borderWidth: "4px",
  borderStyle: "solid",
  borderColor: "#ffffff",
};

const profileTextStyle: SxProps<Theme> = {
  paddingTop: 1,
};

const displayNameStyle: SxProps<Theme> = {
  fontWeight: "bold",
};

const usernameStyle: SxProps<Theme> = {
  color: "text.secondary",
};

const socialLinksStyle: SxProps<Theme> = {
  marginTop: 0.5,
};

export type UserOverviewSectionProps = Readonly<
  NonNullable<ProfileQuery["user"]>["profile"]
>;

export const UserOverviewSection = ({
  username,
  displayName,
  avatarUrl,
  coverUrl,
  socialLinks,
}: UserOverviewSectionProps) => {
  const profileName = displayName ?? username;

  return (
    <Stack component="section" sx={containerStyle}>
      <img
        src={coverUrl ?? "/fallbacks/cover.webp"}
        alt={`${profileName} cover`}
        style={coverStyle}
      />
      <Stack direction="row" spacing={1} sx={profileRowStyle}>
        <img
          src={avatarUrl ?? "/fallbacks/avatar.webp"}
          alt={`${profileName} avatar`}
          style={avatarStyle}
        />
        <Stack sx={profileTextStyle}>
          <Typography variant="h5" sx={displayNameStyle}>
            {profileName}
          </Typography>
          <Typography variant="body2" sx={usernameStyle}>
            @{username}
          </Typography>
        </Stack>
      </Stack>
      <SocialLinks
        name={profileName}
        links={socialLinks}
        sx={socialLinksStyle}
      />
    </Stack>
  );
};
