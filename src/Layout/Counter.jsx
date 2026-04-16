import "./Counter.css";
import { useEffect, useState } from "react";

function CounterItem({ end, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const timer = setInterval(() => {
      start += 1;

      if (start > end) {
        start = 0; // 🔥 reset → loop again
      }

      setCount(start);
    }, 30); // speed (lower = faster)

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="counter-box">
      <h2>
        {count}
        {end >= 50 ? "+" : ""}
      </h2>
      <p>{label}</p>
    </div>
  );
}

export default function Counter() {
  return (
    <section className="counter">
      <div className="counter-inner">

        <CounterItem end={250} label="Happy Clients" />
        <CounterItem end={520} label="Projects Completed" />
        <CounterItem end={5} label="Years Experience" />
        <CounterItem end={50} label="Expert Developers" />

      </div>
    </section>
  );
}