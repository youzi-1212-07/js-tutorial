// 代码编辑器增强：Tab 缩进支持
(function() {
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName !== 'TEXTAREA') return;

        var ta = e.target;
        var start = ta.selectionStart;
        var end = ta.selectionEnd;
        var value = ta.value;
        var spaces = '    '; // 4 个空格

        if (e.key === 'Tab') {
            e.preventDefault();

            if (!e.shiftKey) {
                // Tab：插入缩进
                if (start === end) {
                    // 无选区：光标处插入
                    ta.value = value.slice(0, start) + spaces + value.slice(end);
                    ta.selectionStart = ta.selectionEnd = start + 4;
                } else {
                    // 有选区：每行加缩进
                    var lines = value.split('\n');
                    var lineStart = value.lastIndexOf('\n', start - 1) + 1;
                    var lineEnd = value.indexOf('\n', end);
                    if (lineEnd === -1) lineEnd = value.length;

                    var before = value.slice(0, lineStart);
                    var selected = value.slice(lineStart, lineEnd);
                    var after = value.slice(lineEnd);

                    var indented = selected.split('\n').map(function(l) { return spaces + l; }).join('\n');
                    ta.value = before + indented + after;
                    ta.selectionStart = start + 4;
                    ta.selectionEnd = end + 4 * (selected.split('\n').length);
                }
            } else {
                // Shift+Tab：取消缩进
                var lineStart = value.lastIndexOf('\n', start - 1) + 1;
                var lineEnd = value.indexOf('\n', end);
                if (lineEnd === -1) lineEnd = value.length;

                var before = value.slice(0, lineStart);
                var selected = value.slice(lineStart, lineEnd);
                var after = value.slice(lineEnd);

                var removed = 0;
                var dedented = selected.split('\n').map(function(l) {
                    if (l.startsWith(spaces)) { removed += 4; return l.slice(4); }
                    if (l.startsWith('\t')) { removed += 1; return l.slice(1); }
                    if (l.startsWith('  ')) { var n = Math.min(2, l.length - l.trimStart().length); removed += n; return l.slice(n); }
                    return l;
                }).join('\n');

                ta.value = before + dedented + after;
                ta.selectionStart = Math.max(lineStart, start - 4);
                ta.selectionEnd = Math.max(lineStart, end - removed);
            }
        }

        // Enter 自动缩进
        if (e.key === 'Enter') {
            var lineStart = value.lastIndexOf('\n', start - 1) + 1;
            var currentLine = value.slice(lineStart, start);
            var indent = currentLine.match(/^\s*/)[0];

            // 如果光标后紧跟 }，多加一行缩进再回
            var afterCursor = value.slice(start, end).trim();
            if (value[start - 1] === '{' && value[start] === '}') {
                e.preventDefault();
                var newIndent = indent + spaces;
                var insert = '\n' + newIndent + '\n' + indent;
                ta.value = value.slice(0, start) + insert + value.slice(end);
                ta.selectionStart = ta.selectionEnd = start + 1 + newIndent.length;
            } else if (indent.length > 0) {
                e.preventDefault();
                var insert = '\n' + indent;
                ta.value = value.slice(0, start) + insert + value.slice(end);
                ta.selectionStart = ta.selectionEnd = start + insert.length;
            }
        }
    });
})();
