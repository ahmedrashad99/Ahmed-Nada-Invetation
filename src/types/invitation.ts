export interface VenueDetail {
  date: string;
  time: string;
  venueName: string;
  address: string;
  mapsUrl?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface RsvpConfig {
  enabled: boolean;
  /**
   * "mailto" opens the guest's email app with a prefilled RSVP; "whatsapp" opens
   * a WhatsApp chat with a prefilled RSVP message; "both" lets the guest choose.
   */
  submitMethod: "mailto" | "whatsapp" | "both";
  mailtoAddress?: string;
  /** International format, digits only, no "+" or spaces, e.g. "15551234567" */
  whatsappNumber?: string;
  rsvpByDate?: string;
}

export interface InvitationConfig {
  coupleNames: {
    partnerOne: string;
    partnerTwo: string;
    /** short initials shown on the envelope wax seal, e.g. "A & I" */
    monogram: string;
  };
  weddingDateISO: string;
  tagline: string;
  inviteMessage: string;
  hero: {
    backgroundImage: string;
    coupleImage?: string;
  };
  gallery: GalleryImage[];
  event: VenueDetail;
  rsvp: RsvpConfig;
  footerNote: string;
  music?: {
    enabled: boolean;
    src: string;
  };
  sections: {
    countdown: boolean;
    inviteMessage: boolean;
    eventDetails: boolean;
    gallery: boolean;
    rsvp: boolean;
  };
}
