// Winter Rush 2027: February 1-6, 2027 (Monday through Saturday).
// Same events, times and places as Fall Rush 2026, on the new dates.
export const rush = {
  name: "Winter Rush 2027",
  season: "Winter Rush",
  year: "2027",
  // Human-readable range used in copy across the site.
  dateRange: "February 1-6, 2027",
  // Same range without the year, for use next to a name or heading that shows it.
  dates: "February 1-6",
  openRange: "Monday, February 1 through Thursday, February 4",
  inviteRange: "Friday, February 5 and Saturday, February 6",
} as const;

export type RushEvent = {
  day: string;
  dateLabel: string;
  title: string;
  time: string;
  location: string;
  description: string;
  icon: "grill" | "ball" | "cards" | "briefcase" | "lock";
  // ISO 8601 start/end with the Pacific offset (PST = -08:00 in February).
  // Present on the open, scheduled events; omitted on the invite-only block
  // whose time is TBD. Used to emit schema.org/Event JSON-LD.
  startDate?: string;
  endDate?: string;
};

export const rushEvents: RushEvent[] = [
  {
    day: "Monday",
    dateLabel: "2/1",
    title: "BBQ @ NOMO",
    time: "6 - 8pm",
    location: "NOMO",
    description:
      "Free BBQ and a chance to meet brothers and get your questions answered.",
    icon: "grill",
    startDate: "2027-02-01T18:00:00-08:00",
    endDate: "2027-02-01T20:00:00-08:00",
  },
  {
    day: "Tuesday",
    dateLabel: "2/2",
    title: "Sports Night @ Doerr Field",
    time: "6 - 8pm",
    location: "Doerr Field",
    description:
      "Play games with the brothers and hang out. Nothing serious.",
    icon: "ball",
    startDate: "2027-02-02T18:00:00-08:00",
    endDate: "2027-02-02T20:00:00-08:00",
  },
  {
    day: "Wednesday",
    dateLabel: "2/3",
    title: "Game Night @ The Island",
    time: "6 - 8pm",
    location: "Meet at PAC for rides",
    description:
      "Meet at the PAC for rides, then play games and hang out at the fraternity house.",
    icon: "cards",
    startDate: "2027-02-03T18:00:00-08:00",
    endDate: "2027-02-03T20:00:00-08:00",
  },
  {
    day: "Thursday",
    dateLabel: "2/4",
    title: "Professional Night @ The Castle",
    time: "6 - 8pm",
    location: "Meet at PAC for rides",
    description:
      "Meet at the PAC for rides. Set up like a career fair. Brothers and alumni answer your questions about classes, clubs, projects, internships, and full-time jobs.",
    icon: "briefcase",
    startDate: "2027-02-04T18:00:00-08:00",
    endDate: "2027-02-04T20:00:00-08:00",
  },
  {
    day: "Friday & Saturday",
    dateLabel: "2/5 & 2/6",
    title: "Invite-only",
    time: "TBD",
    location: "Private events",
    description:
      "Events for the next round of recruitment.",
    icon: "lock",
  },
];

export const eligibleMajors = [
  "Aerospace Engineering",
  "Architectural Engineering",
  "Biomedical Engineering",
  "Bioresource and Agricultural Engineering",
  "Civil Engineering",
  "Computer Engineering",
  "Computer Science",
  "Electrical Engineering",
  "Environmental Engineering",
  "General Engineering",
  "Industrial Engineering",
  "Liberal Arts and Engineering Studies",
  "Manufacturing Engineering",
  "Materials Engineering",
  "Mechanical Engineering",
  "Software Engineering",
];
