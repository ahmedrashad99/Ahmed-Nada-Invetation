import type { InvitationConfig } from "../types/invitation";


export const invitationConfig: InvitationConfig = {
  coupleNames: {
    partnerOne: "Ahmed",
    partnerTwo: "Nada",
    monogram: "A & N",
  },

  weddingDateISO: "2026-09-02T19:00:00",

  tagline: "Together with Our families",

  inviteMessage:
    "Love is not about finding the perfect person, but about seeing an imperfect person perfectly. We can't wait to celebrate the beginning of our forever with the people who mean the most to us.",

  hero: {
    backgroundImage: "/images/couple.jpg",
    coupleImage: "/images/couple.jpg",
  },

  gallery: [
    { src: "/images/couple.jpg", alt: "Ahmed and Nada" },
    { src: "/images/couple.jpg", alt: "Engagement photo" },
    { src: "/images/couple.jpg", alt: "Together" },
    { src: "/images/couple.jpg", alt: "Celebration" },
    { src: "/images/couple.jpg", alt: "The proposal" },
    { src: "/images/couple.jpg", alt: "Our story" },
  ],

  event: {
    date: "september 02, 2026",
    time: "8:00 PM",
    venueName: "Tia-Vie",
    address: "Oro Plaza Hotel , near to rehab city, Cairo, Egypt",
    mapsUrl: "https://maps.app.goo.gl/KEoWzRXcLSE73Yaj6?g_st=ic",
  },

  rsvp: {
    enabled: false,
    submitMethod: "both",
    mailtoAddress: "example@email.com",
    whatsappNumber: "15551234567",
    rsvpByDate: "November 1, 2026",
  },

  footerNote: "With love, Ahmed & Nada",

  music: {
    enabled: true,
    src: "/audio/song.mp3",
  },

  sections: {
    countdown: true,
    inviteMessage: true,
    eventDetails: true,
    gallery: false,
    rsvp: false,
  },
};
