/* v39 mini calculators: overtime + minimum wage arrears. Pure functions exported for Node tests. */
(function () {
  "use strict";
  function overtime(rate, hoursPerWeek, multiplier) {
    var perHour = rate * multiplier;
    var perWeek = perHour * hoursPerWeek;
    return { perHour: perHour, perWeek: perWeek, perYear: perWeek * 52 };
  }
  function arrears(paidRate, dueRate, hoursPerWeek, weeks) {
    var shortfall = Math.max(0, dueRate - paidRate);
    return { shortfallPerHour: shortfall, total: shortfall * hoursPerWeek * weeks };
  }
  function fmt(n) {
    return "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { overtime: overtime, arrears: arrears };
  }
  if (typeof document === "undefined") return;
  function num(id) { var el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; }
  function updateOvertime() {
    var out = document.getElementById("v39-ot-out");
    if (!out) return;
    var r = overtime(num("v39-ot-rate"), num("v39-ot-hours"), num("v39-ot-mult"));
    out.textContent = "Overtime rate " + fmt(r.perHour) + " an hour = " + fmt(r.perWeek) +
      " a week, " + fmt(r.perYear) + " a year before tax.";
  }
  function updateArrears() {
    var out = document.getElementById("v39-ar-out");
    if (!out) return;
    var r = arrears(num("v39-ar-paid"), num("v39-ar-due"), num("v39-ar-hours"), num("v39-ar-weeks"));
    out.textContent = r.total > 0
      ? "You are owed " + fmt(r.shortfallPerHour) + " an hour, " + fmt(r.total) + " in total before tax."
      : "No arrears on these figures: the rate paid is at or above the rate due.";
  }
  function init() {
    ["v39-ot-rate", "v39-ot-hours", "v39-ot-mult"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateOvertime);
    });
    ["v39-ar-paid", "v39-ar-due", "v39-ar-hours", "v39-ar-weeks"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateArrears);
    });
    updateOvertime();
    updateArrears();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
