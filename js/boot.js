/* سيال برو — يُحمَّل قبل باقي الملفات */

/* منع عرض الموقع داخل iframe في موقع آخر (حماية من Clickjacking) */
if (window.top !== window.self) {
  try { window.top.location = window.self.location.href; }
  catch (e) { document.documentElement.style.display = 'none'; }
}

/* رابط الخادم (Google Apps Script) */
window.SP_API_URL = 'https://script.google.com/macros/s/AKfycbyG6OdeT6C5AKS70xuWzPDsmbpvM6eiqfa5vNqpykC5ppJptiQZjyvcC6lRMxwJtiSgmQ/exec';

/* رسالة عامة عند أي خطأ غير متوقع، والتفاصيل في الـconsole فقط */
window.addEventListener('error', function (e) {
  if (window.console) console.error(e.error || e.message);
  var a = document.getElementById('app');
  if (a && !document.getElementById('app-err')) {
    var div = document.createElement('div');
    div.id = 'app-err';
    div.className = 'app-err';
    div.textContent = 'حدث خطأ غير متوقع. حدّث الصفحة، وإذا تكرر الخطأ أبلغ المدير.';
    a.appendChild(div);
  }
});
