document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('design-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let tool = 'draw';
    let color = '#000000';
    let lineWidth = 5;
    let fontSize = 20;
    let fontFamily = 'Arial';
    let history = [];
    let historyIndex = -1;

    function saveState() {
        history = history.slice(0, historyIndex + 1);
        history.push(canvas.toDataURL());
        historyIndex++;
    }

    function undo() {
        if (historyIndex > 0) {
            historyIndex--;
            loadState();
        }
    }

    function redo() {
        if (historyIndex < history.length - 1) {
            historyIndex++;
            loadState();
        }
    }

    function loadState() {
        const img = new Image();
        img.src = history[historyIndex];
        img.onload = () => ctx.drawImage(img, 0, 0);
    }

    // Buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    document.getElementById('draw-btn').addEventListener('click', () => tool = 'draw');
    document.getElementById('text-btn').addEventListener('click', () => tool = 'text');
    document.getElementById('shape-btn').addEventListener('click', () => tool = 'shape');
    document.getElementById('clear-btn').addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        saveState();
    });
    document.getElementById('undo-btn').addEventListener('click', undo);
    document.getElementById('redo-btn').addEventListener('click', redo);
    document.getElementById('ai-generate-btn').addEventListener('click', () => alert('AI Generation coming soon!'));
    document.getElementById('save-btn').addEventListener('click', () => {
        const name = prompt('Design Name:');
        const content = []; // Collect elements, for now placeholder
        fetch('/save_design/', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name, content})
        }).then(res => res.json()).then(data => {
            if (data.success) alert('Saved! ID: ' + data.id);
        });
    });

    // Customizations
    document.getElementById('color-picker').addEventListener('change', e => color = e.target.value);
    document.getElementById('line-width').addEventListener('change', e => lineWidth = e.target.value);
    document.getElementById('font-size').addEventListener('change', e => fontSize = e.target.value);
    document.getElementById('font-family').addEventListener('change', e => fontFamily = e.target.value);

    // Drawing
    canvas.addEventListener('mousedown', e => {
        drawing = true;
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        saveState();
    });

    canvas.addEventListener('mousemove', e => {
        if (drawing && tool === 'draw') {
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
        }
    });

    canvas.addEventListener('mouseup', () => drawing = false);

    // Text and Shape
    canvas.addEventListener('click', e => {
        if (tool === 'text') {
            const text = prompt('Enter text:');
            if (text) {
                ctx.font = `${fontSize}px ${fontFamily}`;
                ctx.fillStyle = color;
                ctx.fillText(text, e.offsetX, e.offsetY);
                saveState();
            }
        } else if (tool === 'shape') {
            ctx.fillStyle = color;
            ctx.fillRect(e.offsetX - 25, e.offsetY - 25, 50, 50);
            saveState();
        }
    });

    saveState(); // Initial state
});
