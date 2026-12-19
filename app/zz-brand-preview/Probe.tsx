"use client";

import { useEffect, useState } from "react";

// TEMPORARY hydration probe
if (typeof window !== "undefined") {
  console.log("PROBE module evaluated");
  window.addEventListener("error", (e) => console.log("PROBE window error:", e.message, e.filename, e.lineno));
  window.addEventListener("unhandledrejection", (e) => console.log("PROBE unhandled rejection:", String(e.reason)));
}

export default function Probe() {
  const [state, setState] = useState("SSR-ONLY");
  if (typeof window !== "undefined") console.log("PROBE render on client");
  useEffect(() => {
    console.log("PROBE effect ran");
    setState("HYDRATED");
  }, []);
  return <p id="probe">{state}</p>;
}
