const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '..', 'data');

function readJson(filename) {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

function getUniversity() {
  return readJson('university.json');
}

function getEvents() {
  return readJson('events.json');
}

function getEventById(id) {
  const events = getEvents();
  return events.find((event) => event.id.toLowerCase() === String(id).toLowerCase()) || null;
}

function getAnnouncements() {
  return readJson('announcements.json');
}

function getCalendarEntries() {
  return readJson('calendar.json');
}

module.exports = {
  getUniversity,
  getEvents,
  getEventById,
  getAnnouncements,
  getCalendarEntries
};
