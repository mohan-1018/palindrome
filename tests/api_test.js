const BASE = 'http://127.0.0.1:5000';

async function check(text) {
    const res = await fetch(`${BASE}/api/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input_text: text, ignore: true })
    });
    const json = await res.json();
    console.log('check', text, '=>', json);
}

async function generate(text) {
    const res = await fetch(`${BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input_text: text })
    });
    const json = await res.json();
    console.log('generate', text, '=>', json);
}

(async () => {
    try {
        await check('RaceCar');
        await check('Hello');
        await generate('abc');
        console.log('API tests completed successfully.');
    } catch (err) {
        console.error('API tests failed:', err);
        // do not call process.exit to avoid libuv shutdown assertion on Windows
    }
})();