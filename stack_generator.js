#!/usr/bin/env node
/**
 * Stack-based Palindrome Generator
 * Uses the exact Stack implementation from palindrome_stack.c, translated to Node.js
 */

const readline = require('readline');

class Stack {
    constructor(max = 1000) {
        this.items = [];
        this.max = max;
        this.top = -1;
    }

    isFull() {
        return this.top === this.max - 1;
    }

    isEmpty() {
        return this.top === -1;
    }

    push(c) {
        if (this.isFull()) {
            return false;
        }
        this.items[++this.top] = c;
        return true;
    }

    pop() {
        if (this.isEmpty()) {
            return '\0';
        }
        return this.items[this.top--];
    }

    displayStack() {
        if (this.isEmpty()) {
            console.log('Stack is empty.');
            return;
        }
        process.stdout.write('Stack (top -> bottom): ');
        for (let i = this.top; i >= 0; --i) {
            process.stdout.write(this.items[i]);
        }
        process.stdout.write('\n');
    }
}

function generatePalindromeWithStack(input, showStack) {
    const s = new Stack();

    // Push each character onto stack
    for (let i = 0; i < input.length; i++) {
        if (!s.push(input[i])) {
            console.log('Error: stack overflow while pushing characters.');
            return;
        }
    }

    if (showStack) {
        console.log('After pushing all characters:');
        s.displayStack();
    }

    // Pop all characters to build reversed string
    let reversed = '';
    while (!s.isEmpty()) {
        reversed += s.pop();
    }

    if (showStack) {
        console.log('After popping all characters (now reversed):', reversed);
    }

    // Combine original and reversed
    console.log(`Generated Palindrome: ${input}${reversed}`);
}

function runMenu() {
    let showStack = true;

    console.log('===========================================');
    console.log('Palindrome String Generator Using Stack');
    console.log('(Using palindrome_stack.c stack implementation in Node.js)');
    console.log('===========================================');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    function menu() {
        console.log('\nMenu:');
        console.log('1. Generate palindrome from string');
        console.log(`2. Toggle display stack (currently ${showStack ? 'ON' : 'OFF'})`);
        console.log('3. Exit');

        rl.question('Enter choice: ', (choice) => {
            switch (choice.trim()) {
                case '1':
                    rl.question('Enter string to generate palindrome: ', (input) => {
                        if (input.trim().length > 0) {
                            generatePalindromeWithStack(input.trim(), showStack);
                        } else {
                            console.log('Empty input. Try again.');
                        }
                        menu();
                    });
                    break;
                case '2':
                    showStack = !showStack;
                    console.log(`Stack display set to ${showStack ? 'ON' : 'OFF'}`);
                    menu();
                    break;
                case '3':
                    console.log('Exiting. Goodbye!');
                    rl.close();
                    break;
                default:
                    console.log('Invalid choice. Please try again.');
                    menu();
            }
        });
    }

    menu();
}

// Handle command-line arguments
const args = process.argv.slice(2);
if (args.length > 0 && args[0] === 'generate' && args[1]) {
    generatePalindromeWithStack(args[1], false);
} else if (args.length === 0) {
    runMenu();
} else {
    console.log('Usage: node stack_generator.js [generate <text>]');
    console.log('       node stack_generator.js          (interactive menu)');
}
