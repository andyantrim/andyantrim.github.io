document.addEventListener('DOMContentLoaded', function () {
  var el = document.getElementById('typing-command');
  if (!el) return;

  var text = el.textContent;
  el.textContent = '';
  var i = 0;

  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, 80);
    }
  }

  setTimeout(type, 500);
});
