import React, { useState, useLayoutEffect, useRef } from "react";
import { TRAVEL, STAY, NEEDS, validate, today } from "../../choices";
import Anim from "./animations";

function Choices({ name, options }) {
  return options.map(([label, hint]) => (
    <label className="opt" key={label}>
      <input
        type={name === "need" ? "checkbox" : "radio"}
        name={name}
        value={label}
        defaultChecked={label === "Help me choose"}
      />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  ));
}
const initial = { adults: 2, children: 0, seniors: 0 };
export const Planner = React.forwardRef(function Planner({ temples, packages }, ref) {
  const form = useRef();
  const [step, setStep] = useState(1);
  const [counts, setCounts] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [review, setReview] = useState([]);
  function change(key, delta) {
    setCounts((c) => ({ ...c, [key]: Math.max(0, Math.min(20, c[key] + delta)) }));
  }
  function go(n) {
    setStep(n);
    setError("");
  }
  function reset() {
    form.current.reset();
    setCounts(initial);
    setReceipt(null);
    go(1);
  }
  React.useImperativeHandle(ref, () => ({
    select(destination) {
      if (busy) return;
      const f = form.current.elements;
      const search = document.getElementById("searchPanel").elements;
      if (receipt) reset();
      if (!f.wDest.value) setCounts({ ...initial, adults: [1, 2, 3, 5, 9][search.sTrav.selectedIndex] });
      f.wDest.value = destination;
      if (!f.wStart.value) f.wStart.value = search.sDate.value;
      go(2);
    },
  }));
  useLayoutEffect(() => {
    const target = receipt
      ? document.querySelector("#wzSuccess")
      : form.current.querySelector(".wz-step:not([hidden])");
    Anim.pop([...target.querySelectorAll("h3,.sub,.field,.counter,.opt,.review")]);
  }, [step, receipt]);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const f = form.current.elements;
    const values = new FormData(form.current);
    const data = {
      ...counts,
      destination: f.wDest.value,
      start: f.wStart.value,
      end: f.wEnd.value,
      flexible: f.wFlex.checked,
      travel: values.get("travel"),
      stay: values.get("stay"),
      needs: values.getAll("need"),
      language: f.wLang.value,
      notes: f.wNotes.value,
      name: f.wName.value.trim(),
      contact: f.wContact.value.trim(),
      consent: f.wConsent.checked,
    };
    const message = validate(data, step);
    if (message) return setError(message);
    if (step === 6) {
      setReview([
        ["Destination", f.wDest.selectedOptions[0].text],
        ["Dates", data.flexible ? "Flexible" : [data.start, data.end].filter(Boolean).join(" to ")],
        [
          "Travellers",
          counts.adults +
            " adults, " +
            counts.children +
            (counts.children === 1 ? " child, " : " children, ") +
            counts.seniors +
            " seniors",
        ],
        ["Travel", data.travel],
        ["Stay", data.stay || "Not chosen"],
        ["Needs", data.needs.join(", ") || "None noted"],
        ["Language", data.language],
        ["Notes", data.notes || "None"],
      ]);
    }
    if (step < 7) return go(step + 1);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.step) setStep(result.step);
        return setError(result.error);
      }
      setReceipt(result.id);
    } catch {
      setError("Could not confirm your enquiry. Check the server connection.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="section on-maroon" id="plan">
      <div className="container wizard">
        <div className="wizard-intro" data-reveal>
          <span className="kicker">Plan your journey</span>
          <h2>Tell us about your pilgrimage.</h2>
          <p>Seven short steps. Optional questions are marked, and you can go back at any time.</p>
          <ul className="wizard-side">
            <li>Preferences are not reservations.</li>
            <li>Ask for help choosing travel or stay.</li>
            <li>Submitted details are stored in the project database. Use sample data for this demo.</li>
          </ul>
        </div>
        <div className="wizard-card" id="wizard" data-reveal>
          <div
            className="stepper"
            id="stepper"
            aria-hidden="true"
            style={{ display: receipt ? "none" : "flex" }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <i key={n} className={n === step ? "now" : n < step ? "done" : ""} />
            ))}
          </div>
          <form id="wzForm" ref={form} onSubmit={submit} hidden={!!receipt} noValidate>
            <section className="wz-step" data-step="1" hidden={step !== 1}>
              <div className="wz-count">Step 1 of 7</div>
              <h3>Where would you like to go?</h3>
              <p className="sub">Choose a temple or a ready-made route.</p>
              <p className="prefill-note" id="prefillNote" hidden></p>
              <label className="field">
                <span>Destination</span>
                <select id="wDest">
                  <option value="">Select a destination</option>
                  <optgroup label="Temples">
                    {temples.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Ready-made routes">
                    {packages.map((p) => (
                      <option key={p.id} value={"pkg:" + p.id}>
                        {p.title} ({p.days} days)
                      </option>
                    ))}
                  </optgroup>
                </select>
              </label>
            </section>
            <section className="wz-step" data-step="2" hidden={step !== 2}>
              <div className="wz-count">Step 2 of 7</div>
              <h3>When are you thinking of travelling?</h3>
              <p className="sub">Dates are a preference. Availability is not checked here.</p>
              <div className="row2">
                <label className="field">
                  <span>Start date</span>
                  <input type="date" id="wStart" min={today()} />
                </label>
                <label className="field">
                  <span>End date</span>
                  <input type="date" id="wEnd" min={today()} />
                </label>
              </div>
              <label className="check">
                <input type="checkbox" id="wFlex" /> My dates are flexible
              </label>
            </section>
            <section className="wz-step" data-step="3" hidden={step !== 3}>
              <div className="wz-count">Step 3 of 7</div>
              <h3>Who is travelling?</h3>
              <p className="sub">Include everyone who will join.</p>
              <div className="counter">
                <div>
                  <b>Adults</b>
                  <small>Age 18 to 59</small>
                </div>
                <div className="ctl">
                  <button type="button" onClick={() => change("adults", -1)} aria-label="Fewer adults">
                    -
                  </button>
                  <output id="o-adults">{counts.adults}</output>
                  <button type="button" onClick={() => change("adults", 1)} aria-label="More adults">
                    +
                  </button>
                </div>
              </div>
              <div className="counter">
                <div>
                  <b>Children</b>
                  <small>Under 18</small>
                </div>
                <div className="ctl">
                  <button type="button" onClick={() => change("children", -1)} aria-label="Fewer children">
                    -
                  </button>
                  <output id="o-children">{counts.children}</output>
                  <button type="button" onClick={() => change("children", 1)} aria-label="More children">
                    +
                  </button>
                </div>
              </div>
              <div className="counter">
                <div>
                  <b>Senior travellers</b>
                  <small>Age 60 and above</small>
                </div>
                <div className="ctl">
                  <button type="button" onClick={() => change("seniors", -1)} aria-label="Fewer seniors">
                    -
                  </button>
                  <output id="o-seniors">{counts.seniors}</output>
                  <button type="button" onClick={() => change("seniors", 1)} aria-label="More seniors">
                    +
                  </button>
                </div>
              </div>
            </section>
            <section className="wz-step" data-step="4" hidden={step !== 4}>
              <div className="wz-count">Step 4 of 7</div>
              <h3>How would you like to travel?</h3>
              <p className="sub">Not sure? Choose "Help me choose".</p>
              <div className="opts" id="travelOpts">
                <Choices name="travel" options={TRAVEL} />
              </div>
            </section>
            <section className="wz-step" data-step="5" hidden={step !== 5}>
              <div className="wz-count">Step 5 of 7</div>
              <h3>What kind of stay suits you?</h3>
              <p className="sub">These are preferences, not confirmed reservations.</p>
              <div className="opts" id="stayOpts">
                <Choices name="stay" options={STAY} />
              </div>
            </section>
            <section className="wz-step" data-step="6" hidden={step !== 6}>
              <div className="wz-count">Step 6 of 7</div>
              <h3>
                Anything we should know?{" "}
                <small
                  style={{ fontFamily: "var(--font-body)", fontSize: ".5em", color: "var(--ink-soft)" }}
                >
                  Optional
                </small>
              </h3>
              <p className="sub">Skip this if nothing applies.</p>
              <div className="opts" id="needOpts" style={{ marginBottom: "1rem" }}>
                <Choices name="need" options={NEEDS} />
              </div>
              <div className="row2">
                <label className="field">
                  <span>Language preference</span>
                  <select id="wLang">
                    <option>English</option>
                    <option disabled>Telugu (soon)</option>
                    <option disabled>Hindi (soon)</option>
                  </select>
                </label>
                <label className="field">
                  <span>Other notes</span>
                  <input
                    type="text"
                    id="wNotes"
                    maxLength={500}
                    placeholder="Diet, pace, special occasion"
                  />
                </label>
              </div>
            </section>
            <section className="wz-step" data-step="7" hidden={step !== 7}>
              <div className="wz-count">Step 7 of 7</div>
              <h3>Review and send your enquiry</h3>
              <p className="sub">This is an enquiry, not a booking.</p>
              <dl className="review" id="review">
                {review.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="row2">
                <label className="field">
                  <span>Your name</span>
                  <input type="text" id="wName" maxLength={100} autoComplete="name" />
                </label>
                <label className="field">
                  <span>Phone or email</span>
                  <input type="text" id="wContact" maxLength={160} autoComplete="email" />
                </label>
              </div>
              <label className="check">
                <input type="checkbox" id="wConsent" /> I agree to be contacted about this enquiry.
              </label>
            </section>
            <p className="wz-error" id="wzError" role="alert">
              {error}
            </p>
            <div className="wz-actions">
              <button
                className="btn btn-line btn-sm"
                type="button"
                id="wzBack"
                disabled={busy}
                onClick={() => go(step - 1)}
                style={{ color: "var(--charcoal)", visibility: step === 1 ? "hidden" : "visible" }}
              >
                Back
              </button>
              <button className="btn btn-dark" type="submit" id="wzNext" disabled={busy}>
                {busy ? "Saving…" : step === 7 ? "Send enquiry" : "Continue"}
              </button>
            </div>
          </form>
          <div className="success" id="wzSuccess" hidden={!receipt}>
            <h3>Enquiry noted. Thank you.</h3>
            <p>
              Enquiry saved with reference <strong>AA-{receipt}</strong>. No reservation or payment has been
              made.
            </p>
            <ul className="checklist">
              <li>Check the temple's official site for current timings and rules.</li>
              <li>Carry a photo ID for every traveller.</li>
              <li>Pack modest, comfortable clothing and easy-to-remove footwear.</li>
              <li>Keep medicines and emergency contacts handy.</li>
            </ul>
            <button className="btn btn-dark btn-sm" type="button" id="wzRestart" onClick={reset}>
              Start another enquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
