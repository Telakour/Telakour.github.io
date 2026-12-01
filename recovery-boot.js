/* Starts the unchanged published application only after the exact recovery worker controls it. */
(async function () {
  'use strict';
  const tag = document.currentScript;
  const expected = tag.dataset.recoveryVersion;
  const main = tag.dataset.main;
  const root = new URL('./', tag.src);
  const locale = document.documentElement.lang;
  const copy = {
    'zh-CN': ['恢复组件未就绪，请刷新重试。', '重试'],
    'en-US': ['The recovery component is not ready. Please reload and try again.', 'Retry'],
    'ja-JP': ['復旧コンポーネントを準備できませんでした。再読み込みしてください。', '再試行'],
    'ko-KR': ['복구 구성 요소를 준비하지 못했습니다. 새로고침해 주세요.', '다시 시도'],
  }[locale] || ['恢复组件未就绪，请刷新重试。', '重试'];
  function ping(worker) {
    return new Promise(resolve => {
      if (!worker) return resolve(false);
      const channel = new MessageChannel();
      const timer = setTimeout(() => { channel.port1.close(); resolve(false); }, 600);
      channel.port1.onmessage = event => {
        clearTimeout(timer); channel.port1.close();
        resolve(event.data?.version === expected);
      };
      worker.postMessage({ type: 'JOURNEY_RECOVERY_PING' }, [channel.port2]);
    });
  }
  try {
    if (!window.isSecureContext || !navigator.serviceWorker) throw new Error('Secure context with service worker support required');
    const registration = await navigator.serviceWorker.register(new URL('sw.js', root), { scope: root.pathname, updateViaCache: 'none' });
    // Existing GIF export registration uses the same sw.js URL and scope.
    if (registration.waiting) registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    const until = Date.now() + 15000;
    while (Date.now() < until) {
      if (await ping(navigator.serviceWorker.controller)) {
        window.__journeyRecovery = { version: expected, controlled: true };
        const script = document.createElement('script');
        script.type = 'module'; script.crossOrigin = 'anonymous';
        script.src = new URL(main, root).href;
        document.head.appendChild(script);
        return;
      }
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error('Recovery worker activation timed out');
  } catch (error) {
    window.__journeyRecovery = { version: expected, controlled: false, failed: true };
    const host = document.getElementById('root') || document.body;
    const panel = document.createElement('section');
    panel.style.cssText = 'position:fixed;z-index:2147483647;inset:25% 8% auto;background:#fff7e8;color:#352719;padding:24px;border-radius:16px;text-align:center;font:18px sans-serif';
    const message = document.createElement('p'); message.textContent = copy[0];
    const button = document.createElement('button'); button.textContent = copy[1];
    button.onclick = () => location.reload(); panel.append(message, button); host.append(panel);
    console.error('Recovery bootstrap failed:', error?.message || 'unknown');
  }
})();
