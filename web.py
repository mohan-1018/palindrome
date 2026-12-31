from flask import Flask, render_template, request, jsonify
import re
from datetime import datetime

app = Flask(__name__)
app.config['JSON_SORT_KEYS'] = False

# In-memory history (replace with database for production)
check_history = []

def filter_string(s, ignore_non_alnum=True):
    if ignore_non_alnum:
        s = re.sub(r'[^A-Za-z0-9]', '', s)
    return s.lower()

def is_palindrome_using_stack(s):
    """Stack implemented with Python list to mirror LIFO principle."""
    stack = []
    for ch in s:
        stack.append(ch)
    rev = []
    while stack:
        rev.append(stack.pop())
    return ''.join(rev)

@app.route('/', methods=['GET'])
def index():
    """Render main landing page with check form."""
    return render_template('index.html')

@app.route('/api/check', methods=['POST'])
def api_check():
    """API endpoint to check if input is a palindrome."""
    try:
        data = request.get_json()
        original = data.get('input_text', '').strip()
        ignore = data.get('ignore', True)
        if not original:
            return jsonify({'error': 'Input cannot be empty'}), 400
        filtered = filter_string(original, ignore)
        reversed_s = is_palindrome_using_stack(filtered)
        is_pal = (filtered == reversed_s)
        result = {
            'original': original,
            'filtered': filtered,
            'reversed': reversed_s,
            'is_palindrome': is_pal,
            'timestamp': datetime.now().isoformat()
        }
        check_history.append(result)
        if len(check_history) > 50:
            check_history.pop(0)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/history', methods=['GET'])
def api_history():
    """Return check history."""
    return jsonify(check_history), 200

@app.route('/api/history/clear', methods=['POST'])
def api_clear_history():
    """Clear check history."""
    check_history.clear()
    return jsonify({'message': 'History cleared'}), 200

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
