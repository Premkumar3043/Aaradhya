import React, { useState, useLayoutEffect, useRef } from "react";
import Anim from "./animations";
import { today } from "../../choices";
import { templeArt } from "./art";
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
function Picture({ item, temple = item }) {
  // Only the original local SVG generator supplies markup.
  const colors = item.sky.filter((c) => /^#[0-9a-f]{6}$/i.test(c));
  const svg = React.useMemo(() => templeArt(item.art, colors, item.tiers || 6), [item]);
  return (
    <span className="media">
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={temple.name}
        dangerouslySetInnerHTML={{ __html: svg.slice(svg.indexOf(">") + 1, -6) }}
      />
      {temple.photo && (
        <img
          src={temple.photo}
          alt={temple.name}
          loading="lazy"
          decoding="async"
          onLoad={(e) => e.target.classList.add("ok")}
          onError={(e) => (e.target.hidden = true)}
        />
      )}
    </span>
  );
}
export function Search({ temples, plan, filter }) {
  function search(e) {
    e.preventDefault();
    const form = e.currentTarget.elements;
    if (form.sDest.value) return plan(form.sDest.value);
    filter(form.sType.value);
    document.querySelector("#packages").scrollIntoView({ behavior: "smooth" });
  }
  return (
    <>
      <div className="search-wrap container">
        <form className="search-panel" id="searchPanel" onSubmit={search} aria-label="Journey search">
          <label className="field">
            <span>Destination</span>
            <select id="sDest">
              <option value="">Anywhere in India</option>
              {temples.map((t) => (
                <option value={t.id} key={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Travel date</span>
            <input type="date" id="sDate" min={today()} />
          </label>
          <label className="field">
            <span>Travellers</span>
            <select id="sTrav" defaultValue="2 travellers">
              <option>1 traveller</option>
              <option>2 travellers</option>
              <option>3 to 4 travellers</option>
              <option>5 to 8 travellers</option>
              <option>9 or more</option>
            </select>
          </label>
          <label className="field">
            <span>Journey type</span>
            <select id="sType">
              <option value="all">Any journey</option>
              <option value="family">Family</option>
              <option value="senior">Senior-friendly</option>
              <option value="multi">Multi-temple route</option>
              <option value="short">Short visit</option>
            </select>
          </label>
          <button className="btn btn-gold" type="submit">
            Find journeys
          </button>
        </form>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="track" id="marquee">
          {[...temples, ...temples].map((t, i) => (
            <span key={i}>
              {t.name}
              <i />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
export function Featured({ temples, plan }) {
  return (
    <section className="scroll-float-section" id="featured">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Featured destinations</span>
          <h2>Places that have drawn pilgrims for centuries.</h2>
          <p>
            Start with a destination that speaks to you. Each guide explains what to expect before you plan
            anything.
          </p>
        </div>
        <div className="feature-grid" id="featureGrid" data-stagger>
          {temples
            .filter((t) => t.featured)
            .slice(0, 5)
            .map((t, i) => (
              <button key={t.id} className={"dest f" + (i + 1)} type="button" onClick={() => plan(t.id)}>
                <div className="art">
                  <Picture item={t} />
                </div>
                <div className="dest-body">
                  <small>
                    {t.city}, {t.state}
                  </small>
                  <h3>{t.name}</h3>
                  {i === 0 && <p>{t.summary}</p>}
                  <span className="uline" />
                </div>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}
export function Story({ temples, guide }) {
  return (
    <section className="section on-maroon" id="story">
      <div className="container story">
        <div className="story-art" id="storyArt" data-reveal>
          <Picture item={temples.find((t) => t.id === "varanasi")} />
        </div>
        <div data-reveal>
          <span className="kicker">A deeper destination story</span>
          <h2>Kashi, where the day begins at the river.</h2>
          <p>
            Varanasi rises along the western bank of the Ganga. Pilgrims arrive for darshan at Kashi
            Vishwanath, one of the twelve Jyotirlingas, and stay for the ghats, where mornings begin with
            boat rides and evenings close with the Ganga aarti.
          </p>
          <p>
            The old city is a maze of narrow lanes, so the best plans keep a slow pace, a trusted guide on
            request and clear notes on timings.
          </p>
          <dl className="facts">
            <div>
              <dt>Deity</dt>
              <dd>Lord Vishwanath</dd>
            </div>
            <div>
              <dt>Best season</dt>
              <dd>October to March</dd>
            </div>
            <div>
              <dt>Suggested stay</dt>
              <dd>2 to 4 days</dd>
            </div>
          </dl>
          <button className="btn btn-gold" onClick={() => guide("varanasi")} type="button">
            Read the full guide
          </button>
        </div>
      </div>
    </section>
  );
}
export function FAQ({ faqs }) {
  return (
    <section className="section" id="help">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Help</span>
          <h2>Questions pilgrims often ask.</h2>
        </div>
        <div className="faq" id="faq" data-stagger>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <div className="ans">{a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Temples({ temples, plan }) {
  const [filters, set] = useState({});
  const field = (id) => ({
    id,
    value: filters[id] || (id === "tSort" ? "featured" : ""),
    onChange: (e) => set({ ...filters, [id]: e.target.value }),
  });
  const states = [...new Set(temples.map((t) => t.state))].sort();
  const { tSearch = "", tState, tDeity, tSort } = filters;
  const list = temples.filter(
    (t) =>
      [t.name, t.city, t.state, t.deity].join(" ").toLowerCase().includes(tSearch.trim().toLowerCase()) &&
      (!tState || t.state === tState) &&
      (!tDeity || t.group === tDeity),
  );
  if (tSort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  if (tSort === "state")
    list.sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
  return (
    <section className="section" id="temples">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Explore temples</span>
          <h2>Find a temple by name, place or deity.</h2>
        </div>
        <div className="toolbar" data-reveal>
          <label className="field">
            <span>Search</span>
            <input type="search" {...field("tSearch")} placeholder="Temple, city, state or deity" />
          </label>
          <label className="field">
            <span>State</span>
            <select {...field("tState")}>
              <option value="">All states</option>
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Deity</span>
            <select {...field("tDeity")}>
              <option value="">All</option>
              <option>Shiva</option>
              <option>Vishnu</option>
              <option>Devi</option>
            </select>
          </label>
          <label className="field">
            <span>Sort</span>
            <select {...field("tSort")}>
              <option value="featured">Featured</option>
              <option value="az">A to Z</option>
              <option value="state">State</option>
            </select>
          </label>
          <button
            className="btn btn-line btn-sm"
            id="tReset"
            onClick={() => set({})}
            type="button"
            style={{ color: "var(--charcoal)" }}
          >
            Reset
          </button>
        </div>
        <p className="sr-only" id="tCount" aria-live="polite">
          {list.length} temples shown
        </p>
        <div className="t-grid" id="tGrid" data-stagger>
          {list.map((t) => (
            <button key={t.id} className="t-card" type="button" onClick={() => plan(t.id)}>
              <div className="art">
                <Picture item={t} />
              </div>
              <div className="t-body">
                <span className="t-loc">
                  {t.city}, {t.state}
                </span>
                <h3>{t.name}</h3>
                <p>{t.summary}</p>
                <span className="t-meta">
                  {t.deity} · Best season: {t.season.split(";")[0]}
                </span>
              </div>
            </button>
          ))}
          {!list.length && (
            <div className="empty">
              <h3>No temples match your search</h3>
              <p>Try a different name or clear the filters.</p>
              <button className="btn btn-dark btn-sm" onClick={() => set({})}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
export function Packages({ packages, temples, filter, setFilter, show }) {
  return (
    <section className="scroll-float-section" id="packages">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Curated pilgrimage packages</span>
          <h2>Journeys shaped around how you travel.</h2>
          <p>Choose a route, read what is included and what is not, then send an enquiry.</p>
        </div>
        <div className="chips" id="pkgChips" role="group" aria-label="Filter packages" data-reveal>
          <button
            className="chip"
            data-f="all"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All journeys
          </button>
          <button
            className="chip"
            data-f="family"
            aria-pressed={filter === "family"}
            onClick={() => setFilter("family")}
          >
            Family
          </button>
          <button
            className="chip"
            data-f="senior"
            aria-pressed={filter === "senior"}
            onClick={() => setFilter("senior")}
          >
            Senior-friendly
          </button>
          <button
            className="chip"
            data-f="multi"
            aria-pressed={filter === "multi"}
            onClick={() => setFilter("multi")}
          >
            Multi-temple
          </button>
          <button
            className="chip"
            data-f="short"
            aria-pressed={filter === "short"}
            onClick={() => setFilter("short")}
          >
            Short visit
          </button>
        </div>
        <div className="pkg-grid" id="pkgGrid" data-stagger>
          {packages
            .filter((p) => filter === "all" || p.tags.includes(filter))
            .map((p) => (
              <article className="pkg" key={p.id}>
                <div className="pkg-art">
                  <Picture item={p} temple={temples.find((t) => t.id === p.temples[0])} />
                  <span className="pkg-days">{p.days} days</span>
                </div>
                <div className="pkg-body">
                  <h3>{p.title}</h3>
                  <div className="route">{p.route}</div>
                  <div className="tag-row">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>
                        {
                          {
                            family: "Family",
                            senior: "Senior-friendly",
                            multi: "Multi-temple",
                            short: "Short visit",
                          }[t]
                        }
                      </span>
                    ))}
                  </div>
                  <ul>
                    {p.inc.slice(0, 3).map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <div className="pkg-foot">
                    <div className="price">
                      <small>Demo estimate from</small>
                      <b>{rupee(p.price)}</b>
                      <small>{p.basis}</small>
                    </div>
                    <div className="dlg-actions">
                      <button
                        className="btn btn-line btn-sm"
                        style={{ color: "var(--charcoal)" }}
                        onClick={() => show(p)}
                      >
                        View itinerary
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
        </div>
        <p className="demo-note">
          Demo content: itineraries and prices on this page are examples for design purposes and are not
          live offers or confirmed availability.
        </p>
      </div>
    </section>
  );
}

export function Details({ item, temples, packages, show, plan }) {
  const ref = useRef();
  const close = () => show(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!item) {
      dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    dialog.firstChild.scrollTop = 0;
    Anim.dialogIn(dialog);
  }, [item]);
  const p = item?.title ? item : null;
  const t = p ? null : item;
  const related = packages.filter((pkg) => pkg.temples.includes(t?.id));
  return (
    <dialog
      id="dlg"
      ref={ref}
      aria-label="Details"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dlg" id="dlgBody">
        <button className="dlg-close" type="button" aria-label="Close" onClick={close}>
          ✕
        </button>
        {t && (
          <>
            {" "}
            <div className="dlg-banner">
              <Picture item={t} />
              <div className="dlg-title">
                <small>
                  {t.city}, {t.state}
                </small>
                <h2>{t.name}</h2>
              </div>
            </div>
            <div className="dlg-body">
              <dl className="qfacts">
                <div>
                  <dt>Deity</dt>
                  <dd>{t.deity}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{t.state}</dd>
                </div>
                <div>
                  <dt>Typical visit</dt>
                  <dd>{t.duration}</dd>
                </div>
                <div>
                  <dt>Best season</dt>
                  <dd>{t.season}</dd>
                </div>
                <div>
                  <dt>Official site</dt>
                  <dd>Check the temple's website</dd>
                </div>
              </dl>
              <div>
                <h3>About the temple</h3>
                <p>{t.about}</p>
              </div>
              <div className="dlg-grid">
                <div>
                  <h3>Darshan and visit information</h3>
                  <p className="notice">
                    Timings, entry rules and dress guidance change. Confirm on the official temple website
                    before you travel. Source: Aaradhya demo content, not verified live.
                  </p>
                </div>
                <div>
                  <h3>How to reach</h3>
                  <ul>
                    <li>
                      <b>Rail:</b> {t.reach.rail}
                    </li>
                    <li>
                      <b>Air:</b> {t.reach.air}
                    </li>
                    <li>
                      <b>Road:</b> {t.reach.road}
                    </li>
                  </ul>
                </div>
              </div>
              {related.length ? (
                <div>
                  <h3>Related journeys</h3>
                  <div className="related">
                    {related.map((p) => (
                      <button className="chip" type="button" key={p.id} onClick={() => show(p)}>
                        {p.title}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                ""
              )}
              <div className="dlg-actions">
                <button className="btn btn-dark" type="button" onClick={() => plan(t.id)}>
                  Plan a visit
                </button>
                <button
                  className="btn btn-line"
                  style={{ color: "var(--charcoal)" }}
                  type="button"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
        {p && (
          <>
            {" "}
            <div className="dlg-banner">
              <Picture item={p} temple={temples.find((t) => t.id === p.temples[0])} />
              <div className="dlg-title">
                <small>
                  {p.days} days · {p.route}
                </small>
                <h2>{p.title}</h2>
              </div>
            </div>
            <div className="dlg-body">
              <dl className="qfacts">
                <div>
                  <dt>Suits</dt>
                  <dd>{p.suits}</dd>
                </div>
                <div>
                  <dt>Travel window</dt>
                  <dd>{p.window}</dd>
                </div>
                <div>
                  <dt>Demo estimate</dt>
                  <dd>{rupee(p.price)}</dd>
                </div>
                <div>
                  <dt>Price basis</dt>
                  <dd>{p.basis}</dd>
                </div>
              </dl>
              <div className="two-col">
                <div>
                  <h3>Included</h3>
                  <ul>
                    {p.inc.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Not included</h3>
                  <ul>
                    {p.exc.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3>Day by day</h3>
                <div className="timeline">
                  <span className="tl-line"></span>
                  {p.plan.map((d, i) => (
                    <div className="day" key={i}>
                      <h4>
                        Day {i + 1}: {d[0]} <span className="status">Suggested</span>
                      </h4>
                      <dl>
                        <dt>Morning</dt>
                        <dd>{d[1] || "Free time"}</dd>
                        <dt>Afternoon</dt>
                        <dd>{d[2] || "Free time"}</dd>
                        <dt>Evening</dt>
                        <dd>{d[3] || "Free time"}</dd>
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
              <p className="notice">
                Demo itinerary. Travel times, availability and prices are not confirmed. Final details would
                be shared in writing before any payment.
              </p>
              <div className="dlg-actions">
                <button className="btn btn-dark" type="button" onClick={() => plan("pkg:" + p.id)}>
                  Request this package
                </button>
                <button
                  className="btn btn-line"
                  style={{ color: "var(--charcoal)" }}
                  type="button"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
