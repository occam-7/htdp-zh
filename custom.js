/* 中文版补充脚本：窄屏下把边注收成「注」标签，点击展开（宽屏由 CSS 保持原样） */
(function () {
  function setup() {
    var notes = document.querySelectorAll('aside.note');
    for (var i = 0; i < notes.length; i++) {
      var note = notes[i];
      if (note.classList.contains('note-ready')) continue;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'note-toggle';
      btn.textContent = '注';
      btn.setAttribute('aria-expanded', 'false');
      btn.title = '显示/隐藏注释';
      note.insertBefore(btn, note.firstChild);
      var body = document.createElement('div');
      body.className = 'note-body';
      while (btn.nextSibling) body.appendChild(btn.nextSibling);
      note.appendChild(body);
      btn.addEventListener('click', function () {
        var open = this.parentNode.classList.toggle('open');
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      note.classList.add('note-ready');
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
