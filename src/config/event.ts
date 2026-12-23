/** Event facts shown on the form and the printed copy. */
type EventConfig = {
  name: string;
  edition: string;
  description: string;
  venue: string;
  feeInr: number;
  /** YYYY-MM-DD, both days included */
  dates: { start: string; end: string };
};

export const event: EventConfig = {
  name: "Champions Factory",
  edition: "Edition 2",
  description: "A complete sports performance program for young players",
  venue: "Sport's Zone The Sport's School, Kuju Area, Ramgarh",
  feeInr: 499,
  dates: { start: "2026-12-24", end: "2027-01-13" },
};

export const organiser = {
  name: "ARS Kreedashala Private Limited",
  address: "Daladali Chowk, Near Sarna Hotel, Ranchi, Jharkhand",
  phone: "+91 9205290015",
  website: "www.arskreedashala.com",
};
