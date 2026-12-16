/**
 * Store helpers — "open now" status (Asia/Kolkata time) and the WhatsApp enquiry form
 */

(function () {
  "use strict";

  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function nowInJaipur() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return { day: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
  }

  const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };

  const to12h = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
  };

  function statusText(schedule) {
    const { day, minutes } = nowInJaipur();
    const today = schedule.find((s) => s.d.includes(day));

    if (today && minutes >= toMinutes(today.o) && minutes < toMinutes(today.c)) {
      return { open: true, text: `Open now · closes at ${to12h(today.c)}` };
    }
    if (today && minutes < toMinutes(today.o)) {
      return { open: false, text: `Closed now · opens today at ${to12h(today.o)}` };
    }
    const tomorrow = DAYS[(DAYS.indexOf(day) + 1) % 7];
    const next = schedule.find((s) => s.d.includes(tomorrow));
    return { open: false, text: next ? `Closed now · opens tomorrow at ${to12h(next.o)}` : "Closed now" };
  }

  document.querySelectorAll("[data-open-status]").forEach((el) => {
    try {
      const { open, text } = statusText(JSON.parse(el.dataset.openStatus));
      el.textContent = text;
      el.classList.add(open ? "open-status--open" : "open-status--closed");
      el.hidden = false;
    } catch (_) {
      /* leave hidden if the schedule can't be parsed */
    }
  });

  document.querySelectorAll("[data-enquiry-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) return;
      e.preventDefault();
      const data = new FormData(form);
      const message = [
        "Namaste Avantika General Store!",
        `Name: ${String(data.get("name") || "").trim()}`,
        `Topic: ${data.get("topic")}`,
        "",
        String(data.get("text") || "").trim(),
      ].join("\n");
      const url = `${form.action}?text=${encodeURIComponent(message)}`;
      document.dispatchEvent(
        new CustomEvent("ags:track", { detail: { name: "enquiry_form_submit", params: { topic: String(data.get("topic")) } } })
      );
      window.open(url, "_blank", "noopener");
    });
  });
})();
