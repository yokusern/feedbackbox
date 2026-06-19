(function () {
  'use strict';

  var script = document.currentScript;
  var projectId = script.getAttribute('data-project-id');
  var apiUrl = 'https://feedbackbox.vercel.app/api/feedback';

  if (!projectId) { console.warn('[FeedbackBox] data-project-id が設定されていません'); return; }

  // Inject CSS
  var style = document.createElement('style');
  style.textContent = `
    #fb-btn { position:fixed; bottom:24px; right:24px; background:#f97316; color:#fff; border:none; border-radius:50px; padding:12px 20px; font-size:14px; font-weight:700; cursor:pointer; box-shadow:0 4px 12px rgba(249,115,22,0.4); z-index:9999; font-family:-apple-system,sans-serif; transition:transform .15s; }
    #fb-btn:hover { transform:scale(1.05); }
    #fb-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:9998; display:none; }
    #fb-modal { position:fixed; bottom:80px; right:24px; width:320px; background:#1a1a1a; border:1px solid #2a2a2a; border-radius:16px; padding:20px; z-index:9999; display:none; font-family:-apple-system,sans-serif; box-shadow:0 20px 40px rgba(0,0,0,0.5); }
    #fb-modal h3 { font-size:16px; font-weight:800; color:#f0f0f0; margin:0 0 16px; }
    #fb-modal select, #fb-modal input, #fb-modal textarea { width:100%; background:#111; border:1px solid #333; border-radius:8px; padding:9px 12px; color:#f0f0f0; font-size:13px; box-sizing:border-box; margin-bottom:10px; font-family:inherit; }
    #fb-modal textarea { resize:vertical; min-height:80px; }
    #fb-modal button { width:100%; background:#f97316; color:#fff; border:none; border-radius:8px; padding:11px; font-size:13px; font-weight:700; cursor:pointer; }
    #fb-modal button:disabled { opacity:0.6; cursor:not-allowed; }
    #fb-success { text-align:center; color:#4ade80; font-size:14px; padding:12px 0; display:none; }
  `;
  document.head.appendChild(style);

  // Button
  var btn = document.createElement('button');
  btn.id = 'fb-btn'; btn.textContent = '💬 フィードバック';
  document.body.appendChild(btn);

  // Modal
  var modal = document.createElement('div');
  modal.id = 'fb-modal';
  modal.innerHTML = `
    <h3>フィードバックを送る</h3>
    <select id="fb-cat"><option value="bug">バグ報告</option><option value="feature">機能要望</option><option value="question">質問</option><option value="other">その他</option></select>
    <input id="fb-title" type="text" placeholder="タイトル *" />
    <textarea id="fb-desc" placeholder="詳しく教えてください *"></textarea>
    <input id="fb-email" type="email" placeholder="メール（任意）" />
    <button id="fb-submit">送信</button>
    <div id="fb-success">ありがとうございます！フィードバックを受け取りました。</div>
  `;
  document.body.appendChild(modal);

  var open = false;
  btn.onclick = function () {
    open = !open;
    modal.style.display = open ? 'block' : 'none';
  };

  document.getElementById('fb-submit').onclick = function () {
    var title = document.getElementById('fb-title').value.trim();
    var desc = document.getElementById('fb-desc').value.trim();
    var email = document.getElementById('fb-email').value.trim();
    var category = document.getElementById('fb-cat').value;
    var submitBtn = document.getElementById('fb-submit');
    if (!title || !desc) { alert('タイトルと内容を入力してください'); return; }
    submitBtn.disabled = true;
    submitBtn.textContent = '送信中...';
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: projectId, title: title, description: desc, email: email || null, category: category }),
    }).then(function (r) {
      if (r.ok) {
        submitBtn.style.display = 'none';
        document.getElementById('fb-success').style.display = 'block';
        setTimeout(function () {
          modal.style.display = 'none'; open = false;
          submitBtn.style.display = 'block'; submitBtn.disabled = false; submitBtn.textContent = '送信';
          document.getElementById('fb-success').style.display = 'none';
          document.getElementById('fb-title').value = '';
          document.getElementById('fb-desc').value = '';
          document.getElementById('fb-email').value = '';
        }, 2000);
      } else {
        submitBtn.disabled = false; submitBtn.textContent = '送信';
        alert('送信に失敗しました。もう一度お試しください。');
      }
    }).catch(function () {
      submitBtn.disabled = false; submitBtn.textContent = '送信';
      alert('通信エラーが発生しました。');
    });
  };
})();
