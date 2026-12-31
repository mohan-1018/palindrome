# 📚 Palindrome Checker & Generator Using Stack (LIFO)

A complete multi-language **Data Structures & Algorithms** project implementing palindrome **checking and generation** using a **Stack (LIFO — Last-In, First-Out)** across **C, Node.js (Express + CLI), Python (Flask + CLI)**, and an interactive **GitHub Pages Web Visualizer**.

![JavaScript](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-Flask-3776AB?logo=python&logoColor=white)
![C](https://img.shields.io/badge/C-Stack_LIFO-A8B9CC?logo=c&logoColor=black)
![Complexity](https://img.shields.io/badge/Time%20%2F%20Space-O(n)-10B981)
![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563EB?logo=github)

---

## 🌐 Live Interactive Visualizer

👉 **https://mohan-1018.github.io/palindrome/**

---

## ✨ What's Included

- **Interactive Web Visualizer (`index.html`):** Animated Push/Pop LIFO stack checker deployed on GitHub Pages.
- **Node.js / Express Server (`server.js`):** REST API with `/api/check`, `/api/generate`, `/api/history`, and `/api/history/clear`, serving `templates/` & `static/`.
- **Node.js CLI Tools (`cli.js`, `stack_generator.js`):** Interactive menu & command-line palindrome generator using a custom `Stack` class.
- **C Implementation (`generator.c`):** Classic struct-based LIFO stack palindrome generator (`Makefile` & `build.bat` included).
- **Python Implementation (`palindrome_stack.py`, `web.py`):** Clean CLI checker + Flask API backend.
- **API Tests (`tests/api_test.js`):** Quick smoke tests for `/api/check` and `/api/generate`.

---

## 📂 Structure

```text
palindrome/
├── index.html            # GitHub Pages interactive Push/Pop visualizer
├── server.js             # Express REST API server (port 5000)
├── cli.js                # Node.js CLI tool
├── stack_generator.js    # Interactive stack palindrome generator (Node.js)
├── generator.c           # Stack palindrome generator in C
├── palindrome_stack.py   # Clean Python CLI checker
├── web.py                # Python Flask API server
├── static/               # Frontend CSS & JS for Express/Flask app
├── templates/            # HTML template for Express/Flask app
├── tests/api_test.js     # API smoke tests
├── Makefile / build.bat  # C build scripts
├── package.json
└── requirements.txt
```

---

## 🚀 Run Locally

### Node.js Web App & CLI
```bash
git clone https://github.com/mohan-1018/palindrome.git
cd palindrome
npm install
npm start          # Starts Express server at http://127.0.0.1:5000
npm run cli        # Interactive CLI
npm run stack-gen  # Stack generator menu
npm test           # Run API tests (with server running)
```

### Python (CLI or Flask)
```bash
python palindrome_stack.py
# Or Flask server:
pip install -r requirements.txt
python web.py
```

### C Program
```bash
gcc generator.c -o generator
./generator
```

---

## 👤 Author

**Mohanram C** (`@mohan-1018`) — B.E. Electronics & Communication Engineering
