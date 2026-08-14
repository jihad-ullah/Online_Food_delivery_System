/**
 * traffic.js
 * ------------------------------------------------------------------
 * Time-of-day traffic simulation for Dhaka.
 *
 * There's no live traffic/GPS feed behind this app, so "real-time"
 * here means: it reads the ACTUAL current clock time (in Asia/Dhaka)
 * and applies a traffic multiplier based on well-known Dhaka office
 * rush-hour patterns, the same way a rider would mentally adjust
 * their ETA depending on what time it is:
 *
 *   07:30 - 10:30  morning office rush   -> heavy   (1.6x slower)
 *   16:30 - 20:00  evening office rush   -> heavy   (1.6x slower)
 *   10:30 - 16:30  regular daytime       -> normal  (1.0x)
 *   20:00 - 22:30  evening wind-down     -> normal  (1.0x)
 *   22:30 - 07:30  late night / early AM -> light   (0.75x faster)
 *
 * The road TIME values in graph.js already represent "normal"
 * traffic - this module scales them up or down from that baseline.
 * Distance and fuel cost are not affected by traffic, only time.
 *
 * The frontend can also override this with an explicit condition
 * ("rush" | "normal" | "light") for demoing/testing outside of
 * actual rush hour - see /api/traffic and /api/shortest-path.
 * ------------------------------------------------------------------
 */

const CONDITIONS = {
  rush: {
    key: "rush",
    label: "Heavy traffic (office rush hour)",
    multiplier: 1.6,
  },
  normal: {
    key: "normal",
    label: "Normal traffic",
    multiplier: 1.0,
  },
  light: {
    key: "light",
    label: "Light traffic (late night)",
    multiplier: 0.75,
  },
};

function getDhakaTime(date = new Date()) {
  // Format the given instant as Asia/Dhaka wall-clock time, regardless
  // of what timezone the server itself is running in.
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const hour = Number(parts.find((p) => p.type === "hour").value);
  const minute = Number(parts.find((p) => p.type === "minute").value);
  return hour * 60 + minute; // minutes since midnight, Dhaka time
}

function minutesFromClock(h, m) {
  return h * 60 + m;
}

/**
 * Returns the current traffic condition automatically, based on the
 * real current time in Dhaka.
 */
function getAutoCondition(date = new Date()) {
  const nowMin = getDhakaTime(date);

  const morningRushStart = minutesFromClock(7, 30);
  const morningRushEnd = minutesFromClock(10, 30);
  const eveningRushStart = minutesFromClock(16, 30);
  const eveningRushEnd = minutesFromClock(20, 0);
  const nightStart = minutesFromClock(22, 30);
  const nightEnd = minutesFromClock(7, 30);

  const inRange = (start, end, t) => (start <= end ? t >= start && t < end : t >= start || t < end);

  if (inRange(morningRushStart, morningRushEnd, nowMin) || inRange(eveningRushStart, eveningRushEnd, nowMin)) {
    return CONDITIONS.rush;
  }
  if (inRange(nightStart, nightEnd, nowMin)) {
    return CONDITIONS.light;
  }
  return CONDITIONS.normal;
}

/**
 * Resolves the traffic condition to use for a request: an explicit
 * override ("rush" | "normal" | "light") if the frontend supplied a
 * valid one, otherwise whatever the real current Dhaka time implies.
 */
function resolveCondition(override) {
  if (override && CONDITIONS[override]) {
    return { ...CONDITIONS[override], auto: false };
  }
  return { ...getAutoCondition(), auto: true };
}

module.exports = { resolveCondition, getAutoCondition, CONDITIONS };
