const express = require('express');
const path = require('path');
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

// Middleware
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.json());

// In-memory history
let checkHistory = [];

// Helper function to filter string
function filterString(s, ignoreNonAlphaNum = true) {
    if (ignoreNonAlphaNum) {
        s = s.replace(/[^A-Za-z0-9]/g, '');
    }
    return s.toLowerCase();
}

// Helper function to reverse using stack (LIFO)
function reversedUsingStack(s) {
    const stack = [];
    for (let ch of s) {
        stack.push(ch);
    }
    let reversed = '';
    while (stack.length > 0) {
        reversed += stack.pop();
    }
    return reversed;
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'templates', 'index.html'));
});

app.post('/api/check', (req, res) => {
    try {
        const { input_text, ignore } = req.body;
        const original = (input_text || '').trim();

        if (!original) {
            return res.status(400).json({ error: 'Input cannot be empty' });
        }

        const filtered = filterString(original, ignore !== false);
        const reversed = reversedUsingStack(filtered);
        const isPalindrome = filtered === reversed;

        const result = {
            original,
            filtered,
            reversed,
            is_palindrome: isPalindrome,
            timestamp: new Date().toISOString()
        };

        checkHistory.push(result);
        if (checkHistory.length > 50) {
            checkHistory.shift();
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/history', (req, res) => {
    res.json(checkHistory);
});

app.post('/api/history/clear', (req, res) => {
    checkHistory = [];
    res.json({ message: 'History cleared' });
});

// Palindrome Generator endpoint (from generato.txt)
app.post('/api/generate', (req, res) => {
    try {
        const { input_text } = req.body;
        const original = (input_text || '').trim();

        if (!original) {
            return res.status(400).json({ error: 'Input cannot be empty' });
        }

        // Push each character onto stack
        const stack = [];
        for (let ch of original) {
            stack.push(ch);
        }

        // Pop all characters to build reversed string
        let reversed = '';
        while (stack.length > 0) {
            reversed += stack.pop();
        }

        // Combine original and reversed to form palindrome
        const generatedPalindrome = original + reversed;

        const result = {
            original,
            reversed,
            generated_palindrome: generatedPalindrome,
            timestamp: new Date().toISOString()
        };

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
app.listen(PORT, HOST, () => {
    console.log(`🚀 Server running at http://127.0.0.1:${PORT}/`);
    console.log(`📝 Palindrome Checker with Stack (LIFO) Implementation`);
    console.log(`📄 Palindrome Generator (from generato.txt) loaded`);
    console.log(`Press Ctrl+C to stop the server`);
});
