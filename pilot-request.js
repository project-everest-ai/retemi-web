(() => {
  "use strict";
  const endpoint = "https://qxynlukmolrtbysclwqn.supabase.co/functions/v1/submit-pilot-request";
  const form = document.querySelector("#pilot-request-form");
  if (!(form instanceof HTMLFormElement)) return;
  const startedAt = form.querySelector("#form-started-at");
  const status = form.querySelector("#pilot-request-status");
  if (startedAt instanceof HTMLInputElement) startedAt.value = String(Date.now());
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button[type="submit"]');
    if (button instanceof HTMLButtonElement) button.disabled = true;
    setStatus("Sending your request…", "pending");
    const data = new FormData(form);
    const payload = {
      full_name: data.get("full_name"), email: data.get("email"),
      adult_eligible: data.get("adult_eligible") === "on",
      texas_eligible: data.get("texas_eligible") === "on",
      interest_reason: data.get("interest_reason"), website: data.get("website"),
      device_platform: data.get("device_platform"),
      form_started_at: Number(data.get("form_started_at")),
    };
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const receipt = await response.json();
      if (!response.ok || !receipt.request_id) throw new Error("request_failed");
      form.reset();
      setStatus(`Request received. Save request ID ${receipt.request_id}. Submission does not guarantee acceptance.`, "success");
    } catch (_) {
      setStatus("Your request could not be recorded. Please try again later or use the general pilot email below.", "error");
    } finally {
      if (button instanceof HTMLButtonElement) button.disabled = false;
    }
  });
  function setStatus(message, state) {
    if (!(status instanceof HTMLElement)) return;
    status.textContent = message;
    status.dataset.state = state;
  }
})();
