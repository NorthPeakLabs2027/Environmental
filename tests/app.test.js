const test = require("node:test");
const assert = require("node:assert");
const { describe, dailyMax } = require("../app.js");

test("AQI categories change at the right values", () => {
  assert.equal(describe(50).label, "Good");
  assert.equal(describe(51).label, "Moderate");
  assert.equal(describe(301).label, "Hazardous");
});

test("daily maximum skips missing hours", () => {
  const times = ["2026-01-01T00:00", "2026-01-01T01:00", "2026-01-02T00:00"];
  assert.deepEqual(dailyMax(times, [10, 30, null]), [["2026-01-01", 30]]);
});
