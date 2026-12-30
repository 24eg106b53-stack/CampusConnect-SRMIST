// CampusConnect client-side interactivity
document.addEventListener('DOMContentLoaded', () => {
  // Registration page dropdown switcher: reload /registration/:id when changing event
  const eventSwitcher = document.getElementById('eventSwitcher');
  if (eventSwitcher) {
    eventSwitcher.addEventListener('change', (e) => {
      const id = e.target.value;
      if (id) {
        window.location.href = `/registration/${encodeURIComponent(id)}`;
      }
    });
  }

  // Interactive Monthly Calendar Grid (used on /calendar)
  const calContainer = document.getElementById('interactiveCalendar');
  if (calContainer && window.__CALENDAR_ENTRIES__) {
    const entries = window.__CALENDAR_ENTRIES__;
    const monthLabel = document.getElementById('calMonthLabel');
    const detailPanel = document.getElementById('calDayDetails');
    const prevBtn = document.getElementById('calPrevBtn');
    const nextBtn = document.getElementById('calNextBtn');

    // Start at January 2026 (Even Semester active view)
    let activeYear = 2026;
    let activeMonth = 0; // 0 = Jan

    const minDate = new Date(2025, 6, 1); // Jul 2025
    const maxDate = new Date(2026, 4, 1); // May 2026

    function formatIso(year, month, day) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      return `${year}-${mm}-${dd}`;
    }

    function entriesOnDate(iso) {
      return entries.filter((item) => {
        const end = item.endDate || item.date;
        return iso >= item.date && iso <= end;
      });
    }

    function showDayDetails(iso, list) {
      if (!detailPanel) return;
      if (!list.length) {
        detailPanel.innerHTML = `<p class="text-muted mb-0 small">No scheduled milestones on <strong>${iso}</strong>.</p>`;
        return;
      }
      const itemsHtml = list
        .map(
          (item) => `
          <div class="border rounded-3 p-3 mb-2 bg-light">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="badge badge-cal-${item.type}">${item.type}</span>
              <small class="text-muted">${item.semester} Semester</small>
            </div>
            <div class="fw-bold text-srm">${item.title}</div>
            <p class="small text-muted mb-1">${item.description}</p>
            ${
              item.link
                ? `<a href="${item.link}" class="btn btn-sm btn-outline-srm mt-1">View Event Details →</a>`
                : ''
            }
          </div>`
        )
        .join('');
      detailPanel.innerHTML = `<h6 class="fw-bold text-srm mb-3"><i class="bi bi-calendar-check me-2"></i>Schedule for ${iso}</h6>${itemsHtml}`;
    }

    function renderMonth() {
      const monthDate = new Date(activeYear, activeMonth, 1);
      monthLabel.textContent = monthDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      prevBtn.disabled = monthDate <= minDate;
      nextBtn.disabled = monthDate >= maxDate;

      const firstDay = monthDate.getDay();
      const daysInMonth = new Date(activeYear, activeMonth + 1, 0).getDate();

      const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let html = weekdays.map((d) => `<div class="cal-weekday">${d}</div>`).join('');

      for (let i = 0; i < firstDay; i++) {
        html += '<div class="cal-day empty"></div>';
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const iso = formatIso(activeYear, activeMonth, day);
        const dayEntries = entriesOnDate(iso);
        const cls = dayEntries.length ? 'cal-day has-event' : 'cal-day';
        const pills = dayEntries
          .slice(0, 2)
          .map(
            (item) =>
              `<span class="cal-pill badge-cal-${item.type}" title="${item.title}">${item.title}</span>`
          )
          .join('');
        const extra =
          dayEntries.length > 2
            ? `<span class="small text-muted fw-semibold">+${dayEntries.length - 2} more</span>`
            : '';

        html += `<div class="${cls}" data-iso="${iso}">
          <div class="cal-day-num">${day}</div>
          ${pills}${extra}
        </div>`;
      }

      calContainer.innerHTML = html;

      calContainer.querySelectorAll('.cal-day.has-event').forEach((cell) => {
        cell.addEventListener('click', () => {
          calContainer.querySelectorAll('.cal-day.selected').forEach((el) => el.classList.remove('selected'));
          cell.classList.add('selected');
          const iso = cell.getAttribute('data-iso');
          showDayDetails(iso, entriesOnDate(iso));
        });
      });

      // Automatically highlight first event in the current month
      const firstMatch = entries.find((item) => {
        const d = new Date(item.date + 'T00:00:00');
        return d.getFullYear() === activeYear && d.getMonth() === activeMonth;
      });
      if (firstMatch) {
        const cell = calContainer.querySelector(`[data-iso="${firstMatch.date}"]`);
        if (cell) cell.classList.add('selected');
        showDayDetails(firstMatch.date, entriesOnDate(firstMatch.date));
      } else {
        detailPanel.innerHTML =
          '<p class="text-muted small mb-0">Select any highlighted date to inspect academic milestones and events.</p>';
      }
    }

    prevBtn.addEventListener('click', () => {
      activeMonth -= 1;
      if (activeMonth < 0) {
        activeMonth = 11;
        activeYear -= 1;
      }
      renderMonth();
    });

    nextBtn.addEventListener('click', () => {
      activeMonth += 1;
      if (activeMonth > 11) {
        activeMonth = 0;
        activeYear += 1;
      }
      renderMonth();
    });

    renderMonth();
  }
});
