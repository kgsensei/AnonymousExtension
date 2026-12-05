function parseTimestamp(str) {
    const [day, month, year] = str.split('/').map(Number);
    const fullYear = year < 100 ? 2000 + year : year;
    return new Date(fullYear, month - 1, day);
}

function timeAgo(date) {
    const seconds = Math.round((date - Date.now()) / 1000);

    const units = [
        ['year', 60 * 60 * 24 * 365],
        ['month', 60 * 60 * 24 * 30],
        ['week', 60 * 60 * 24 * 7],
        ['day', 60 * 60 * 24],
        ['hour', 60 * 60],
        ['minute', 60],
        ['second', 1],
    ];

    const rtf = new Intl.RelativeTimeFormat(localStorage, {numeric: 'always'});

    for (const [unit, secondsInUnit] of units) {
    if (Math.abs(seconds) >= secondsInUnit || unit === 'second') {
        return rtf.format(Math.trunc(seconds / secondsInUnit), unit);
    }
  }
}

document.querySelectorAll('a.timestamp[timestamp]').forEach(el => {
    const date = parseTimestamp(el.getAttribute('timestamp'));
    if (isNaN(date)) return;
    el.textContent = timeAgo(date);
    el.title = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
});