const express = require('express');
const app = express();

app.get('/', (_req, res) => res.type('html').send(`<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Node.js 오류 수집 테스트</title>
  <style>
    body { margin: 0; background: #f3f6fa; color: #172033; font: 1rem/1.55 system-ui, sans-serif; }
    main { width: min(38rem, calc(100% - 3rem)); margin: 4rem auto; }
    button { padding: .65rem 1rem; border: 0; border-radius: .4rem; background: #204c9b; color: white; font: inherit; cursor: pointer; }
    button:disabled { opacity: .6; cursor: wait; }
    button:focus-visible, a:focus-visible { outline: 3px solid #295ec2; outline-offset: 3px; }
    a { margin-inline-start: .75rem; color: #204c9b; }
    output { display: block; min-height: 1.5em; margin-block-start: 1rem; font-family: monospace; }
  </style>
</head>
<body>
  <main>
    <h1>Node.js 오류 수집 테스트</h1>
    <p><code>node-22.12.0</code></p>
    <button id="trigger-error" type="button">서버 오류 발생</button>
    <a href="/health">헬스 체크</a>
    <output id="result" role="status"></output>
  </main>
  <script>
    const trigger = document.getElementById('trigger-error');
    const result = document.getElementById('result');

    trigger.addEventListener('click', async () => {
      trigger.disabled = true;
      result.textContent = '요청 중…';
      try {
        const response = await fetch('/error', { method: 'POST' });
        result.textContent = 'POST /error → HTTP ' + response.status;
      } catch {
        result.textContent = '서버에 요청하지 못했습니다.';
      } finally {
        trigger.disabled = false;
      }
    });
  </script>
</body>
</html>
`));

app.get('/health', (_req, res) => res.json({ fixture: 'node-22.12.0', status: 'ok' }));
app.post('/error', () => {
  throw new Error('fixture:node-22.12.0:express');
});

app.listen(process.env.PORT || 3000);
