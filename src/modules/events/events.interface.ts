export type EventCategory =
  | "ACADEMIC"
  | "CULTURAL"
  | "SPORTS"
  | "WORKSHOP"
  | "SEMINAR"
  | "COMPETITION"
  | "OTHER";

export type EventStatus = "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";

export interface IEvent {
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;

  category: EventCategory;
  status: EventStatus;

  thumbnail: string;
  gallery?: string[];

  startDate: Date;
  endDate: Date;
  startTime: string;
  endTime: string;

  location: {
    venue: string;
    address: string;
    city: string;
  };

  organizer: string;
  organizerEmail?: string;
  organizerPhone?: string;

  isRegistrationRequired: boolean;
  registrationDeadline?: Date;
  registrationLink?: string;
  maxParticipants?: number;
  registeredParticipants?: number;

  requirements?: string[];
  highlights?: string[];
  guestSpeakers?: {
    name: string;
    designation: string;
    image?: string;
  }[];

  isFeatured: boolean;
  isPublished: boolean;

  createdBy: string;
}
