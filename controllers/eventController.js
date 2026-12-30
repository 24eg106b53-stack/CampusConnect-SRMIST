const { getEvents, getEventById } = require('../models/dataStore');

exports.listEvents = (req, res) => {
  const allEvents = getEvents();
  const categories = ['All', ...new Set(allEvents.map((e) => e.category))];
  const selectedCategory = req.query.category || 'All';
  const selectedStatus = req.query.status || 'All';
  const searchQuery = (req.query.q || '').trim();

  const events = allEvents.filter((event) => {
    const matchCategory =
      selectedCategory === 'All' || event.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchStatus =
      selectedStatus === 'All' || event.status.toLowerCase() === selectedStatus.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchQuery =
      !q ||
      event.name.toLowerCase().includes(q) ||
      event.department.toLowerCase().includes(q) ||
      event.venue.toLowerCase().includes(q) ||
      event.category.toLowerCase().includes(q) ||
      event.id.toLowerCase().includes(q);
    return matchCategory && matchStatus && matchQuery;
  });

  res.render('events', {
    title: 'Academic Events',
    events,
    totalCount: allEvents.length,
    openCount: allEvents.filter((e) => e.status === 'Open').length,
    categories,
    selectedCategory,
    selectedStatus,
    searchQuery
  });
};

exports.eventDetails = (req, res) => {
  const event = getEventById(req.params.id);

  if (!event) {
    return res.status(404).render('error', {
      title: 'Event Not Found',
      statusCode: 404,
      heading: 'Academic Event Not Found',
      message: `We could not locate an academic event with ID "${req.params.id}". It may have been removed or the URL may be incorrect.`,
      ctaText: 'Browse All Academic Events',
      ctaLink: '/events'
    });
  }

  const seatsLeft = Math.max(0, event.capacity - (event.registeredCount || 0));
  const fillPercent = Math.min(100, Math.round(((event.registeredCount || 0) / event.capacity) * 100));
  const relatedEvents = getEvents()
    .filter((e) => e.id !== event.id)
    .slice(0, 3);

  return res.render('event-details', {
    title: event.name,
    event,
    seatsLeft,
    fillPercent,
    relatedEvents
  });
};

// JSON API endpoint for inspection/dynamic integration (optional bonus)
exports.apiListEvents = (req, res) => {
  res.json({
    institution: 'SRM Institute of Science and Technology',
    count: getEvents().length,
    events: getEvents()
  });
};
