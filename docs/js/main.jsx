import React, { useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { Opening, Hero, About, HowItWorks, Trust, Closing, Footer } from "./Layout";
import { Search, Featured, Packages, Story, Temples, FAQ, Details } from "./Catalog";
import { Planner } from "./Planner";
import { initMotion } from "./motion";
import Anim from "./animations";

function App({ temples, packages, faqs }) {
  const [filter, setFilter] = useState("all");
  const [item, show] = useState(null);
  const planner = useRef();
  useLayoutEffect(() => {
    initMotion();
  }, []);
  function plan(id) {
    show(null);
    planner.current.select(id);
    requestAnimationFrame(() => Anim.scrollTo("#plan", { offset: -84, duration: 1.3 }));
  }
  return (
    <>
      <Opening />
      <main id="main">
        <Hero />
        <Search temples={temples} plan={plan} filter={setFilter} />
        <Featured temples={temples} plan={plan} />
        <About />
        <Packages {...{ packages, temples, filter, setFilter, show }} />
        <HowItWorks />
        <Story temples={temples} guide={(id) => show(temples.find((t) => t.id === id))} />
        <Temples temples={temples} plan={plan} />
        <Trust />
        <Planner ref={planner} temples={temples} packages={packages} />
        <FAQ faqs={faqs} />
        <Closing />
      </main>
      <Footer />
      <Details {...{ item, temples, packages, show, plan }} />
      <div className="toast" id="toast" role="status" />
    </>
  );
}
const root = createRoot(document.getElementById("root"));
async function start() {
  try {
    const response = await fetch("/api/catalog");
    if (!response.ok) throw Error();
    const catalog = await response.json();
    root.render(<App {...catalog} />);
  } catch {
    document.body.classList.remove("is-intro");
    root.render(
      <section className="section container">
        <h2>Unable to load journeys</h2>
        <p>Check that Node.js and MySQL are running.</p>
        <button className="btn btn-dark" onClick={() => location.reload()}>
          Try again
        </button>
      </section>,
    );
  }
}
start();
