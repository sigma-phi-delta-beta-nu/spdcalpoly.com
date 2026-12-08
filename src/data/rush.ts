// Winter Rush 2027: February 1-6, 2027 (Monday through Saturday).
// Only the dates are confirmed so far. Event names, times and places stay
// "TBA" until the rush chairs announce them; fill them in here when they do.
export const rush = {
  name: "Winter Rush 2027",
  season: "Winter Rush",
  year: "2027",
  // Human-readable range used in copy across the site.
  dateRange: "February 1-6, 2027",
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
  // ISO 8601 date (no time while the schedule is TBA). Present on the open
  // events; omitted on the invite-only block. Used to emit schema.org/Event
  // JSON-LD.
  startDate?: string;
  endDate?: string;
};

export const rushEvents: RushEvent[] = [
  {
    day: "Monday",
    dateLabel: "2/1",
    title: "Open rush night",
    time: "TBA",
    location: "Details TBA",
    description:
      "First open night of rush. Come meet the brothers and ask whatever you want to know.",
    icon: "grill",
    startDate: "2027-02-01",
    endDate: "2027-02-01",
  },
  {
    day: "Tuesday",
    dateLabel: "2/2",
    title: "Open rush night",
    time: "TBA",
    location: "Details TBA",
    description:
      "Second open night. Anyone can come, and you don't need to have been there Monday.",
    icon: "ball",
    startDate: "2027-02-02",
    endDate: "2027-02-02",
  },
  {
    day: "Wednesday",
    dateLabel: "2/3",
    title: "Open rush night",
    time: "TBA",
    location: "Details TBA",
    description:
      "Third open night. Drop by, hang out with the brothers, and see if it feels like your crowd.",
    icon: "cards",
    startDate: "2027-02-03",
    endDate: "2027-02-03",
  },
  {
    day: "Thursday",
    dateLabel: "2/4",
    title: "Open rush night",
    time: "TBA",
    location: "Details TBA",
    description:
      "Last open night. In past rushes Thursday has been professional night, where brothers and alumni talk classes, projects and internships.",
    icon: "briefcase",
    startDate: "2027-02-04",
    endDate: "2027-02-04",
  },
  {
    day: "Friday & Saturday",
    dateLabel: "2/5 & 2/6",
    title: "Invite-only",
    time: "TBD",
    location: "Private events",
    description:
      "Invite-only events for the next round of recruitment.",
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
