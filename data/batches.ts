// Upcoming batches. Dates are ISO (YYYY-MM-DD). Batches whose start date has passed
// are hidden automatically. Seats are draft values: update them as students enrol.
import type { Batch } from "@/lib/types";

export const batches: Batch[] = [
  { id: "ielts-jan-eve", courseSlug: "ielts-preparation", name: "Evening batch", startDate: "2027-01-16", days: "Sat, Mon, Wed", time: "6:00 PM – 8:00 PM", seatsLeft: 4, totalSeats: 15 },
  { id: "ielts-feb-morn", courseSlug: "ielts-preparation", name: "Morning batch", startDate: "2027-02-06", days: "Sat, Mon, Wed", time: "10:00 AM – 12:00 PM", seatsLeft: 11, totalSeats: 15 },

  { id: "toefl-jan", courseSlug: "toefl-preparation", name: "Evening batch", startDate: "2027-01-24", days: "Sun, Tue, Thu", time: "6:00 PM – 8:00 PM", seatsLeft: 6, totalSeats: 12 },
  { id: "toefl-feb", courseSlug: "toefl-preparation", name: "Afternoon batch", startDate: "2027-02-14", days: "Sun, Tue, Thu", time: "3:00 PM – 5:00 PM", seatsLeft: 10, totalSeats: 12 },

  { id: "spoken-jan", courseSlug: "spoken-english", name: "Evening batch", startDate: "2027-01-16", days: "Sat, Mon, Wed", time: "7:00 PM – 8:30 PM", seatsLeft: 3, totalSeats: 15 },
  { id: "spoken-jan-day", courseSlug: "spoken-english", name: "Day batch", startDate: "2027-01-30", days: "Sat, Mon, Wed", time: "11:00 AM – 12:30 PM", seatsLeft: 9, totalSeats: 15 },

  { id: "grammar-jan", courseSlug: "english-grammar-mastery", name: "Afternoon batch", startDate: "2027-01-17", days: "Sun, Tue, Thu", time: "4:00 PM – 5:30 PM", seatsLeft: 8, totalSeats: 20 },
  { id: "grammar-feb", courseSlug: "english-grammar-mastery", name: "Evening batch", startDate: "2027-02-07", days: "Sun, Tue, Thu", time: "6:30 PM – 8:00 PM", seatsLeft: 14, totalSeats: 20 },

  { id: "writing-jan", courseSlug: "academic-writing", name: "Friday batch", startDate: "2027-01-22", days: "Friday", time: "3:00 PM – 6:00 PM", seatsLeft: 5, totalSeats: 12 },
  { id: "writing-feb", courseSlug: "academic-writing", name: "Friday batch", startDate: "2027-02-12", days: "Friday", time: "3:00 PM – 6:00 PM", seatsLeft: 12, totalSeats: 12 },

  { id: "kids-jan", courseSlug: "kids-english", name: "Weekend batch", startDate: "2027-01-22", days: "Fri, Sat", time: "4:00 PM – 5:00 PM", seatsLeft: 2, totalSeats: 10 },
  { id: "kids-feb", courseSlug: "kids-english", name: "Weekend morning batch", startDate: "2027-02-13", days: "Fri, Sat", time: "Sat 10:00 AM · Fri 4:00 PM", seatsLeft: 7, totalSeats: 10 },

  { id: "business-jan", courseSlug: "business-english", name: "After-office batch", startDate: "2027-01-24", days: "Sun, Tue, Thu", time: "7:00 PM – 8:30 PM", seatsLeft: 5, totalSeats: 12 },
  { id: "business-feb", courseSlug: "business-english", name: "After-office batch", startDate: "2027-02-14", days: "Sun, Tue, Thu", time: "7:00 PM – 8:30 PM", seatsLeft: 12, totalSeats: 12 },

  { id: "interview-jan", courseSlug: "job-interview-english", name: "Evening batch", startDate: "2027-01-23", days: "Sat, Mon, Wed", time: "5:00 PM – 6:30 PM", seatsLeft: 6, totalSeats: 12 },
  { id: "interview-feb", courseSlug: "job-interview-english", name: "Evening batch", startDate: "2027-02-13", days: "Sat, Mon, Wed", time: "5:00 PM – 6:30 PM", seatsLeft: 10, totalSeats: 12 },
];
