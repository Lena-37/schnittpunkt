// Geplante Aufgaben. Zeiten in UTC.
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Jede Nacht um 03:15 UTC: Buchungen löschen, deren Termin mehr als 12 Monate vorbei ist.
crons.daily("alte-buchungen-loeschen", { hourUTC: 3, minuteUTC: 15 }, internal.aufraeumen.alteBuchungenLoeschen, {});

export default crons;
