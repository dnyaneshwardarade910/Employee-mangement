/**
 * Returns the time portion (e.g., "12:30 PM") of a given Date object.
 *
 * @param {Date} date - The Date object to extract the time from.
 * @returns {string} A formatted time string in 12-hour format.
 */
export function getTimeFromDate(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export const getNext7Days = () => {
  const days = [];
  const options = {weekday: 'short'};
  const months = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const day =
      i === 0
        ? 'Today'
        : i === 1
        ? 'Tomorrow'
        : date.toLocaleDateString('en-US', options).toUpperCase();
    const formattedDate = `${date.getDate()} ${months[date.getMonth()]}`;
    days.push({day, date: formattedDate, dateObject: date});
  }
  return days;
};

/**
 * Converts two UTC ISO 8601 time strings to IST and formats them
 * as a human-readable time range.
 *
 * @param {string} startTime - The start time in UTC ISO 8601 format (e.g., '2025-05-26T12:00:00.000Z').
 * @param {string} endTime - The end time in UTC ISO 8601 format (e.g., '2025-05-26T15:00:00.000Z').
 * @returns {string} A string representing the IST time range in 'hh:mm AM/PM to hh:mm AM/PM' format.
 */
export function formatTimeRangeIST(startTime, endTime) {
  const options = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata', // IST Timezone
  };

  const startDate = new Date(startTime);
  const endDate = new Date(endTime);

  const formattedStart = startDate.toLocaleTimeString('en-IN', options);
  const formattedEnd = endDate.toLocaleTimeString('en-IN', options);

  return `${formattedStart} to ${formattedEnd}`;
}

/**
 * Combines the date from a Date object with the time from an ISO 8601 time string.
 *
 * @param {Date} datePart - A JavaScript Date object representing the desired date (e.g., new Date()).
 * @param {string} timeISO - An ISO 8601 string representing the time (e.g., '2025-05-26T12:00:00.000Z').
 * @returns {Date} A new Date object with the combined date and time in UTC.
 */
export function combineDateAndTime(datePart, timeISO) {
  const time = new Date(timeISO);

  const combined = new Date(
    Date.UTC(
      datePart.getUTCFullYear(),
      datePart.getUTCMonth(),
      datePart.getUTCDate(),
      time.getUTCHours(),
      time.getUTCMinutes(),
      time.getUTCSeconds(),
      time.getUTCMilliseconds(),
    ),
  );

  return combined;
}

/**
 * Formats an ISO datetime string into 'DD.MON.YY | hh:mm am/pm' in IST.
 *
 * @param {string} isoString - The ISO 8601 datetime string (e.g., '2025-05-26T12:45:30.000Z').
 * @returns {string} The formatted date-time string in IST.
 */
export function formatISTDateTime(isoString) {
  try {
    const date = new Date(isoString);

    const options = {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      year: '2-digit',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    };

    const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
    const get = type => parts.find(p => p.type === type)?.value;

    const day = get('day');
    const month = get('month')?.toUpperCase();
    const year = get('year');
    const hour = get('hour');
    const minute = get('minute');
    const dayPeriod = get('dayPeriod')?.toLowerCase();

    return `${day}.${month}.${year} | ${hour}:${minute} ${dayPeriod}`;
  } catch (error) {
    console.log(error);
  }
}

/**
 * Formats an ISO datetime string into 'DD MON YY' in IST.
 *
 * @param {string} isoString - The ISO 8601 datetime string (e.g., '2025-05-26T12:45:30.000Z').
 * @returns {string} The formatted date string in IST.
 */
export function formatISTDateOnly(isoString) {
  try {
    const date = new Date(isoString);

    const options = {
      timeZone: 'Asia/Kolkata',
      year: 'numeric', // Use full year
      month: '2-digit',
      day: 'numeric',
    };

    const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
    const get = type => parts.find(p => p.type === type)?.value;

    const day = get('day');
    const month = get('month')?.toUpperCase();
    const year = get('year');

    return `${day}/${month}/${year}`;
  } catch (error) {
    console.log(error);
  }
}

/**
 * Converts an ISO 8601 datetime string to 'hh:mm am/pm' format in IST.
 *
 * @param {string} isoString - The ISO datetime string in UTC (e.g., '2024-04-24T12:45:30.000Z').
 * @returns {string} The formatted time in IST (e.g., '11:24 am').
 */
export function formatISTTimeOnly(isoString) {
  const date = new Date(isoString);

  const options = {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  return date.toLocaleTimeString('en-IN', options).toLowerCase();
}

/**
 * Extracts the date part ('YYYY-MM-DD') from an ISO datetime string.
 *
 * @param {string} isoString - An ISO 8601 datetime string (e.g., '2024-04-24T12:45:30.000Z').
 * @returns {string} The date in 'YYYY-MM-DD' format (UTC).
 */
export function extractDateUTC(isoString) {
  try {
    const date = new Date(isoString);
    return date.toISOString().split('T')[0];
  } catch (error) {
    console.log(error);
  }
}

/**
 * Converts an ISO datetime string to IST and returns the time in hh:mm format with AM/PM.
 *
 * @param {string} isoString - The ISO 8601 datetime string (e.g., '2025-05-26T12:00:00.000Z').
 * @returns {{ time: string, ampm: string }} An object containing the time in 'hh:mm' format and the lowercase am/pm string.
 */
export function extractISTTimeParts(isoString) {
  try {
    const date = new Date(isoString);

    const options = {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
    };

    const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
    const get = type => parts.find(p => p.type === type)?.value;

    const hour = get('hour');
    const minute = get('minute');
    const dayPeriod = get('dayPeriod')?.toLowerCase();

    return {
      time: `${hour}:${minute}`,
      ampm: dayPeriod,
    };
  } catch (error) {
    console.error('Error parsing ISO string:', error);
    return {
      time: '',
      ampm: '',
    };
  }
}

export function formatDateTime(inputDate) {
  const date = new Date(inputDate);

  const options = {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };

  const formatted = date.toLocaleString('en-US', options);
  return formatted.replace(',', ''); // Removes comma after day
}

export function getAgeFromDOB(dobString) {
  const today = new Date();
  const birthDate = new Date(dobString);

  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassedThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassedThisYear) {
    age--;
  }

  return age;
}

export function formatDateinDigit(inputDateStr) {
  if (inputDateStr) {
    const inputDate = new Date(inputDateStr);
    const day = inputDate.getDate().toString().padStart(2, '0');
    const month = (inputDate.getMonth() + 1).toString().padStart(2, '0'); // Note: Month is zero-based
    const year = inputDate.getFullYear().toString();
    return `${day}/${month}/${year}`;
  } else {
    return null;
  }
}

export function formatDateinDigit2(inputDateStr) {
  if (inputDateStr) {
    const inputDate = new Date(inputDateStr);
    const day = inputDate.getDate().toString().padStart(2, '0');
    const month = (inputDate.getMonth() + 1).toString().padStart(2, '0'); // Note: Month is zero-based
    const year = inputDate.getFullYear().toString();
    return `${year}-${month}-${day}`;
  } else {
    return null;
  }
}

const date = new Date();
export const currentFormattedDate = date.toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

/**
 * Returns a background color based on the due date.
 * @param {string|Date} dueDate - The due date (string or Date object).
 * @returns {string} - The background color ('green', 'yellow', 'red').
 */
export function getDueDateBgColor(dueDate) {
    const today = new Date();
    const due = new Date(dueDate);

    // Remove time part for accurate day comparison
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    if (diffDays > 1) {
        return {
            color: 'green',
            title: 'Your rent due soon. Pay on time to avoid late fees',
        }; // Due after two days
    } else if (diffDays === 1) {
        return {
            color: 'yellow',
            title: 'Your rent due tomorrow. Pay on time to avoid late fees',
        }; // Due tomorrow
    } else if (diffDays === 0) {
        return {
            color: 'red',
            title: 'Your rent due today. Pay on time avoid late fees',
        }; // Due today
    } else {
        return {
            color: 'gray',
            title: 'Your rent is overdue or the date is invalid',
        }; // Overdue or invalid
    }
}
