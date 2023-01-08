import { google } from "googleapis";

export const fetchCalendarEvents = async (_, res) => {
  const auth = new google.auth.GoogleAuth({
    keyFile: "./google-api-credentials.json",
    scopes: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/calendar.events",
    ],
  });
  const authClient = await auth.getClient();
  const calendar = google.calendar({ version: "v3", auth: authClient });
  const earliestDate = new Date();
  const {
    data: { items },
  } = await calendar.events.list({
    calendarId: process.env.CALENDAR_ID,
    timeMin: earliestDate.toISOString(),
  });
  return items;
};

export default async function handler(req, res) {
  try {
    const jsonData = await fetchCalendarEvents();
    res.status(200).json(jsonData);
  } catch (e) {
    return res.status(400).json(e);
  }
}
