/**
 * Exercise: Debounce & Throttle
 *
 * Part 1: implement debounce and throttle from scratch (no libraries)
 * Part 2: use them in the component below
 *
 * To see this in the browser, add to App.tsx:
 *   import DebounceThrottle from './components/DebounceThrottle';
 *   and render <DebounceThrottle /> somewhere
 */

// ─── Part 1: implement these two functions ────────────────────────────────────

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  // TODO: implement
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export function throttle<T extends (...args: unknown[]) => void>(
  fn: T,
  limit: number,
): (...args: Parameters<T>) => void {
  let lastRun = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn(...args);
    }
  };
}

// ─── Part 2: wire them into this component ────────────────────────────────────

import { useEffect, useRef, useState } from "react";

export default function DebounceThrottle() {
  const [query, setQuery] = useState("");
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  const [apiCallCount, setApiCallCount] = useState(0);

  const [scrollY, setScrollY] = useState(0);
  const [rawScrollCount, setRawScrollCount] = useState(0);
  const [throttledScrollCount, setThrottledScrollCount] = useState(0);

  // This simulates an API call — debounce it so it only fires
  // after the user stops typing for 300ms
  const simulateApiCall = (value: string) => {
    console.log("API call:", value);
    setApiCallCount((c) => c + 1);
  };

  // TODO: create debouncedApiCall using debounce(simulateApiCall, 300)
  const debouncedApiCall = useRef(debounce(simulateApiCall, 300));
  // Important: create it once, not on every render (think about where to put it)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setKeystrokeCount((c) => c + 1);
    debouncedApiCall.current(value);
  };

  useEffect(() => {
    // TODO: replace rawScrollHandler with a throttled version (100ms)
    // The throttled version should update scrollY and throttledScrollCount
    const throttledScrollHandler = throttle(() => {
      setScrollY(window.scrollY);
      setThrottledScrollCount((c) => c + 1);
    }, 100);
    const rawScrollHandler = () => {
      setScrollY(window.scrollY);
      setRawScrollCount((c) => c + 1);
    };

    window.addEventListener("scroll", throttledScrollHandler);
    window.addEventListener("scroll", rawScrollHandler);

    return () => {
      window.removeEventListener("scroll", throttledScrollHandler);
      window.removeEventListener("scroll", rawScrollHandler);
    };
  }, []);

  return (
    <div style={{ padding: 32, fontFamily: "monospace", maxWidth: 560 }}>
      <h2>Debounce & Throttle</h2>

      <section style={{ marginBottom: 40 }}>
        <h3>Search — debounced 300ms</h3>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Type quickly..."
          style={{ width: "100%", padding: 8, fontSize: 16, marginBottom: 12 }}
        />
        <p>
          Keystrokes: <strong>{keystrokeCount}</strong>
        </p>
        <p>
          API calls fired: <strong>{apiCallCount}</strong>
        </p>
        <p style={{ color: "#999", fontSize: 12 }}>
          Goal: API calls should be much lower than keystrokes.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h3>Scroll position — throttled 100ms</h3>
        <p>
          Scroll Y: <strong>{scrollY}px</strong>
        </p>
        <p>
          Raw scroll events: <strong>{rawScrollCount}</strong>
        </p>
        <p>
          Throttled handler calls: <strong>{throttledScrollCount}</strong>
        </p>
        <p style={{ color: "#999", fontSize: 12 }}>
          Goal: throttled count should be much lower than raw scroll events.
        </p>
      </section>

      <div
        style={{
          height: 1200,
          background: "linear-gradient(#f5f5f5, #e0e0e0)",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#bbb",
          fontSize: 14,
        }}
      >
        scroll here to test throttle
      </div>
    </div>
  );
}
