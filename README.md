# 📚 Palindrome Checker Using Stack

A clean **Data Structures & Algorithms** mini-project demonstrating palindrome detection using a **Stack (LIFO — Last-In, First-Out)** in Python, paired with an interactive browser-based **Stack Visualizer**.

![Python](https://img.shields.io/badge/Python-3.8%2B-3776AB?logo=python&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-Visualizer-E34F26?logo=html5&logoColor=white)
![Complexity](https://img.shields.io/badge/Time%20%2F%20Space-O(n)-10B981)
![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563EB?logo=github)

---

## 🌐 Live Demo

Try the interactive Stack Push/Pop visualizer directly in your browser:  
👉 **https://mohan-1018.github.io/palindrome/**

---

## ✨ Features

- **Python Stack Implementation (`palindrome_stack.py`):**
  - Uses a standard LIFO stack (`append()` to push, `pop()` to reverse)
  - Optional normalization to ignore letter casing, spaces, and punctuation (e.g. `"Race Car"`, `"A man, a plan, a canal: Panama"`)
  - Built-in sample tests + interactive CLI prompt
- **Interactive Web Visualizer (`index.html`):**
  - Animated step-by-step **Push** and **Pop** operations
  - Instant side-by-side comparison of original vs. reversed string
  - Quick-try sample buttons and live complexity summary

---

## 🧠 How the Algorithm Works

1. **Normalize** the input string (lowercase & alphanumeric only, when phrase mode is enabled).
2. **Push** every character onto a stack.
3. **Pop** characters one by one to construct the reversed string (LIFO reverses order automatically).
4. **Compare** the original string with the reversed string: equal → **Palindrome**, otherwise **Not a Palindrome**.

| Metric | Complexity |
| :--- | :---: |
| **Time Complexity** | `O(n)` |
| **Space Complexity** | `O(n)` |

---

## 🚀 Run Locally

### Python CLI
```bash
git clone https://github.com/mohan-1018/palindrome.git
cd palindrome
python palindrome_stack.py
```

Sample output:
```text
=== Stack Palindrome Checker (Examples) ===
  'madam'                            -> Palindrome
  'hello'                            -> Not a palindrome
  'Race Car'                         -> Palindrome
  'A man, a plan, a canal: Panama'   -> Palindrome
  '12321'                            -> Palindrome
  'stack'                            -> Not a palindrome
```

### Web Visualizer
Open `index.html` directly in any web browser.

---

## 📂 Repository Structure

```text
palindrome/
├── palindrome_stack.py   # Clean Python stack implementation + CLI
├── index.html            # Interactive Push/Pop visualizer (GitHub Pages)
└── README.md             # Documentation
```

---

## 👤 Author

**Mohanram C** (`@mohan-1018`) — B.E. Electronics & Communication Engineering
