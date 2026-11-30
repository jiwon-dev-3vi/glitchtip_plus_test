'use client';

export default function ErrorBoundary({ error }) {
  return <p id="boundary-fallback" data-digest={error.digest}>Error boundary rendered</p>;
}
