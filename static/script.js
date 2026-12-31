// Palindrome Checker - Client-side JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('palindromeForm');
    const inputText = document.getElementById('inputText');
    const ignoreSpecial = document.getElementById('ignoreSpecial');
    const resultSection = document.getElementById('resultSection');
    const errorSection = document.getElementById('errorSection');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    // Form submission handler
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            await checkPalindrome();
        });
    }

    // Clear history handler
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', async function() {
            if (confirm('Are you sure you want to clear the history?')) {
                await clearHistory();
            }
        });
    }

    // Load history on page load
    loadHistory();

    // Generator form submission handler
    const generatorForm = document.getElementById('generatorForm');
    if (generatorForm) {
        generatorForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await generatePalindrome();
        });
    }

    // Check palindrome function
    window.checkPalindrome = async function() {
        const text = inputText.value.trim();
        
        if (!text) {
            showError('Please enter a string to check');
            return;
        }

        resultSection.innerHTML = '<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>';
        resultSection.style.display = 'block';
        errorSection.style.display = 'none';

        try {
            const response = await fetch('/api/check', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    input_text: text,
                    ignore: ignoreSpecial.checked
                })
            });

            const data = await response.json();

            if (!response.ok) {
                showError(data.error || 'An error occurred');
                return;
            }

            displayResult(data);
            loadHistory();

        } catch (error) {
            showError('Network error: ' + error.message);
        }
    };

    // Display result function
    function displayResult(result) {
        let resultHTML = `
            <div class="alert ${result.is_palindrome ? 'alert-success' : 'alert-danger'} mt-4">
                <h5>${result.is_palindrome ? '✅ Palindrome Found!' : '❌ Not a Palindrome'}</h5>
                <div class="mt-3">
                    <p><strong>Original:</strong> <code>${escapeHtml(result.original)}</code></p>
                    <p><strong>Filtered:</strong> <code>${escapeHtml(result.filtered)}</code></p>
                    <p><strong>Reversed:</strong> <code>${escapeHtml(result.reversed)}</code></p>
                    <p class="mt-2"><strong>Result:</strong> 
                        <span class="badge ${result.is_palindrome ? 'bg-success' : 'bg-danger'}">
                            ${result.is_palindrome ? 'YES - Palindrome!' : 'NO - Not a palindrome'}
                        </span>
                    </p>
                </div>
            </div>
        `;
        resultSection.innerHTML = resultHTML;
        resultSection.style.display = 'block';
        errorSection.style.display = 'none';
    }

    // Generate palindrome function
    window.generatePalindrome = async function() {
        const generatorInput = document.getElementById('generatorInput');
        const text = generatorInput.value.trim();
        
        if (!text) {
            showError('Please enter text to generate palindrome');
            return;
        }

        const generatorResult = document.getElementById('generatorResult');
        generatorResult.innerHTML = '<div class="spinner-border text-success" role="status"><span class="visually-hidden">Loading...</span></div>';
        generatorResult.style.display = 'block';

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    input_text: text
                })
            });

            const data = await response.json();

            if (!response.ok) {
                showError(data.error || 'Generation failed');
                return;
            }

            let resultHTML = `
                <div class="alert alert-info mt-3">
                    <h5>📝 Generated Palindrome</h5>
                    <p><strong>Original:</strong> <code>${escapeHtml(data.original)}</code></p>
                    <p><strong>Reversed:</strong> <code>${escapeHtml(data.reversed)}</code></p>
                    <p><strong>Generated Palindrome:</strong></p>
                    <div class="bg-light p-3 rounded">
                        <code>${escapeHtml(data.generated_palindrome)}</code>
                    </div>
                </div>
            `;
            generatorResult.innerHTML = resultHTML;
            generatorResult.style.display = 'block';
        } catch (error) {
            showError('Network error: ' + error.message);
        }
    };

    // Show error function
    function showError(message) {
        errorSection.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <strong>Error:</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        errorSection.style.display = 'block';
        resultSection.style.display = 'none';
    }

    // Load history function
    async function loadHistory() {
        try {
            const response = await fetch('/api/history');
            const history = await response.json();

            const historyContainer = document.getElementById('historyContainer');

            if (history.length === 0) {
                historyContainer.innerHTML = '<p class="text-muted text-center">📭 No history yet. Check some palindromes!</p>';
                return;
            }

            let historyHTML = '';
            history.slice().reverse().forEach((item, index) => {
                const timestamp = new Date(item.timestamp).toLocaleTimeString();
                const status = item.is_palindrome ? '✅ Palindrome' : '❌ Not Palindrome';
                const badgeClass = item.is_palindrome ? 'bg-success' : 'bg-danger';
                
                historyHTML += `
                    <div class="card mb-2" style="cursor: pointer;" onclick="document.getElementById('inputText').value = '${escapeHtml(item.original)}'; document.getElementById('palindromeForm').scrollIntoView({behavior: 'smooth'});">
                        <div class="card-body p-3">
                            <div class="d-flex justify-content-between align-items-start">
                                <div class="flex-grow-1">
                                    <code class="text-break">${escapeHtml(item.original)}</code>
                                    <br>
                                    <small class="text-muted">${timestamp}</small>
                                </div>
                                <span class="badge ${badgeClass} ms-2">${status}</span>
                            </div>
                        </div>
                    </div>
                `;
            });
            historyContainer.innerHTML = historyHTML;
        } catch (error) {
            console.error('Error loading history:', error);
        }
    }

    // Clear history function
    window.clearHistory = async function() {
        try {
            const response = await fetch('/api/history/clear', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                loadHistory();
                alert('History cleared!');
            }
        } catch (error) {
            showError('Error clearing history: ' + error.message);
        }
    };

    // Utility function to escape HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
