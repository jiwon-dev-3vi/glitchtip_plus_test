'use client';

import { useState } from 'react';

export default function Page() {
  const [result, setResult] = useState('');

  function throwBrowserError() {
    window.setTimeout(() => {
      throw new Error('fixture:next-14.2.35:browser');
    }, 0);
  }

  async function triggerServerError(path) {
    setResult('요청 중…');
    try {
      const response = await fetch(path, { method: 'POST' });
      setResult(`POST ${path} → HTTP ${response.status}`);
    } catch {
      setResult('서버에 요청하지 못했습니다.');
    }
  }

  return (
    <main>
      <h1>Next.js 오류 수집 테스트</h1>
      <p><code>next-14.2.35</code></p>
      <p><button type="button" id="trigger-error" onClick={throwBrowserError}>브라우저 오류 발생</button></p>
      <p><button type="button" id="trigger-node" onClick={() => triggerServerError('/api/node-error')}>Node 런타임 오류 발생</button></p>
      <p><button type="button" id="trigger-edge" onClick={() => triggerServerError('/api/edge-error')}>Edge 런타임 오류 발생</button></p>
      <output id="result" role="status">{result}</output>
    </main>
  );
}
