(function() {
  var css = [
    '#schmersal-widget-wrap{position:fixed;bottom:24px;right:24px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;z-index:9999;font-family:sans-serif}',
    '#sw-menu{display:flex;flex-direction:column;gap:8px;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s;pointer-events:none}',
    '#sw-menu.open{opacity:1;transform:translateY(0);pointer-events:all}',
    '.sw-btn{display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:99px;border:1px solid #c8d0e5;background:#eaeef9;color:#212121;cursor:pointer;font-size:14px;white-space:nowrap;text-decoration:none;transition:background .15s,color .15s}',
    '.sw-btn:hover{background:#0d2d6b;color:#fff}',
    '.sw-icon{width:36px;height:36px;border-radius:50%;background:#0d2d6b;display:flex;align-items:center;justify-content:center;flex-shrink:0}',
    '#sw-fab{width:56px;height:56px;border-radius:50%;background:#0d2d6b;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(13,45,107,.4);transition:background .2s;flex-shrink:0}',
    '#sw-fab:hover{background:#eaeef9}',
    '#sw-ico-close{display:none}',
    '#sw-fab-row{display:flex;align-items:center;gap:10px}',
    '#sw-fab-label{background:#fff;color:#0d2d6b;padding:10px 18px;border-radius:99px;font-size:14px;font-weight:600;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.15);cursor:pointer;transition:background .15s,color .15s;user-select:none}',
    '#sw-fab-label:hover{background:#0d2d6b;color:#fff}',
    '@media (max-width:480px){#sw-fab-label{display:none}}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var html = '<div id="schmersal-widget-wrap">'
    + '<div id="sw-menu">'
    + '<a id="sw-btn-call" class="sw-btn" href="tel:021171723"><span class="sw-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg></span><span>โทร 02-117-1723</span></a>'
    + '<a id="sw-btn-facebook" class="sw-btn" href="https://m.me/SchmersalTH" target="_blank" rel="noopener"><span class="sw-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.438 5.504 3.688 7.2V22l3.37-1.85c.9.25 1.853.384 2.842.384C17.523 20.534 22 16.388 22 11.29 22 6.145 17.523 2 12 2zm1.22 12.41-3.1-3.31-6.05 3.31 6.65-7.05 3.18 3.31 6-3.31-6.68 7.05z"/></svg></span><span>Facebook Messenger</span></a>'
    + '<a id="sw-btn-line" class="sw-btn" href="https://lin.ee/jsRmrXQ" target="_blank" rel="noopener"><span class="sw-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg></span><span>Line OA</span></a>'
    + '<a id="sw-btn-email" class="sw-btn" href="mailto:info@schmersal.co.th"><span class="sw-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span><span>info@schmersal.co.th</span></a>'
    + '</div>'
    + '<div id="sw-fab-row">'
    + '<div id="sw-fab-label">Contact us</div>'
    + '<button id="sw-fab" aria-label="ติดต่อเรา">'
    + '<svg id="sw-ico-chat" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
    + '<svg id="sw-ico-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    + '</button>'
    + '</div>'
    + '</div>';

  var div = document.createElement('div');
  div.innerHTML = html;
  document.body.appendChild(div.firstChild);

  var fab = document.getElementById('sw-fab');
  var fabLabel = document.getElementById('sw-fab-label');
  var menu = document.getElementById('sw-menu');
  var iconChat = document.getElementById('sw-ico-chat');
  var iconClose = document.getElementById('sw-ico-close');

  function toggleMenu() {
    var isOpen = menu.classList.toggle('open');
    iconChat.style.display = isOpen ? 'none' : 'block';
    iconClose.style.display = isOpen ? 'block' : 'none';
  }

  fab.addEventListener('click', toggleMenu);
  fabLabel.addEventListener('click', toggleMenu);

  document.getElementById('sw-btn-call').addEventListener('click', function() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'widget_call' });
  });

  document.getElementById('sw-btn-facebook').addEventListener('click', function() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'widget_facebook' });
  });

  document.getElementById('sw-btn-line').addEventListener('click', function() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'widget_line' });
  });

  document.getElementById('sw-btn-email').addEventListener('click', function() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'widget_email' });
  });

})();
