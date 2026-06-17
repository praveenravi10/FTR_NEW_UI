var jexcelCustomColumn = {
    // Methods
    closeEditor: function (cell, save) {
        var value = cell.children[0].value;
        cell.innerHTML = value;
        return value;
    },
    openEditor: function (cell, el, empty, e) {
        var obj_options = el.jexcel.options;
        // Get cell position
        var y = cell.getAttribute('data-y');
        var x = cell.getAttribute('data-x');

        // Create editor
        var createEditor = function (type) {
            // Cell information
            var info = cell.getBoundingClientRect();

            // Create dropdown
            var editor = document.createElement(type);
            editor.style.width = (info.width) + 'px';
            editor.style.height = (info.height - 2) + 'px';
            editor.style.minHeight = (info.height - 2) + 'px';

            // Edit cell
            cell.classList.add('editor');
            cell.innerHTML = '';
            cell.appendChild(editor);

            // On edition start
            // obj.dispatch('oncreateeditor', el, cell, x, y, editor);

            return editor;
        }

        if (obj_options.columns[x].customEndRow === undefined) {
            obj_options.columns[x].customEndRow = -1;
        }
        if ((obj_options.columns[x].customType == 'dropdown' || obj_options.columns[x].customType == 'autocomplete')
            && obj_options.columns[x].customStartRow <= (parseInt(y) + 1)
            && (obj_options.columns[x].customEndRow == -1 || obj_options.columns[x].customEndRow >= (parseInt(y) + 1))) {
            // Get current value
            var value = obj_options.data[y][x];
            if (obj_options.columns[x].customMultiple && !Array.isArray(value)) {
                value = value.split(';');
            }

            // Create dropdown
            if (typeof (obj_options.columns[x].filter) == 'function') {
                var source = obj_options.columns[x].filter(el, cell, x, y, obj_options.columns[x].source);
            } else {
                var source = obj_options.columns[x].source;
            }
            source = ['as', 'fgf', 'iou'];

            // Do not change the original source
            var data = [];
            for (var j = 0; j < source.length; j++) {
                data.push(source[j]);
            }

            // Create editor
            var editor = createEditor('div');
            var options = {
                data: data,
                multiple: obj_options.columns[x].customMultiple ? true : false,
                autocomplete: obj_options.columns[x].autocomplete || obj_options.columns[x].customType == 'autocomplete' ? true : false,
                opened: true,
                value: value,
                width: '100%',
                height: editor.style.minHeight,
                position: (obj_options.tableOverflow == true || obj_options.fullscreen == true) ? true : false,
                onclose: function () {
                    _mainExcelSpreadsheet.closeEditor(cell, true);
                }
            };
            if (obj_options.columns[x].options && obj_options.columns[x].options.customType) {
                options.type = obj_options.columns[x].options.customType;
            }
            jSuites.dropdown(editor, options);
        } else {
            // Value
            var value = empty == true ? '' : obj_options.data[y][x];

            // Basic editor
            if (obj_options.columns[x].wordWrap != false && (obj_options.wordWrap == true || obj_options.columns[x].wordWrap == true)) {
                var editor = createEditor('textarea');
            } else {
                var editor = createEditor('input');
            }

            editor.focus();
            editor.value = value;

            editor.onblur = function () {
                _mainExcelSpreadsheet.closeEditor(cell, true);
            };

            editor.scrollLeft = editor.scrollWidth;
        }
    },
    getValue: function (cell) {
        return cell.innerHTML;
    },
    setValue: function (cell, value) {
        cell.innerHTML = value;
    }
}