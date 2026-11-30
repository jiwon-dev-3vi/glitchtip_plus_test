'use client';

export default function Page() {
  return <main>
    <h1>next-14.2.35</h1>
    <button id="trigger-error" onClick={() => { throw new Error('fixture:next-14.2.35:browser'); }}>
      Throw browser error
    </button>
    <ul><li><a href="/api/node-error">Throw Node runtime error</a></li>
      <li><a href="/api/edge-error">Throw Edge runtime error</a></li></ul>
  </main>;
}
