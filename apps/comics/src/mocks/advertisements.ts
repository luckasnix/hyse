import type { Advertisement } from "#/types/advertisements.ts";

export const festivalAdvertisementMock: Advertisement = {
  id: "harbor-comics-festival",
  imageUrl: "https://cdn.example.com/events/harbor-comics-festival.webp",
  cta: {
    url: "https://harborfest.example.com/tickets",
    label: "Get tickets",
    position: "bottom-left",
    tone: "light",
  },
};

export const workshopAdvertisementMock: Advertisement = {
  id: "ink-and-paper-workshop",
  imageUrl: "https://cdn.example.com/workshops/ink-and-paper.webp",
  cta: {
    url: "https://inkstudio.example.com/workshops/ink-and-paper",
    label: "Join the workshop",
    position: "bottom-right",
    tone: "dark",
  },
};

export const homeAdvertisementsMock = [
  festivalAdvertisementMock,
  workshopAdvertisementMock,
];
