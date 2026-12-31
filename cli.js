#!/usr/bin/env node
// Simple command-line interface replicating C program behavior using Node.js
// Offers palindrome check and generator using stack (LIFO) logic.

const readline = require('readline');

function filterString(s, ignoreNonAlphaNum = true) {
    if (ignoreNonAlphaNum) {
        s = s.replace(/[^A-Za-z0-9]/g, '');
    }
    return s.toLowerCase();
}

function reverseUsingStack(s) {
    const stack = [];
    for (let ch of s) stack.push(ch);
    let rev = '';
    while (stack.length) rev += stack.pop();
    return rev;
}

function isPalindrome(s, ignore = true) {
    const filtered = filterString(s, ignore);
    const reversed = reverseUsingStack(filtered);
    return { filtered, reversed, isPal: filtered === reversed };
}

function generatePalindrome(s) {
    const rev = reverseUsingStack(s);
    return s + rev;
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let ignoreSpecial = true;
let showStack = false;

function displayStack(s) {
    if (s.length === 0) {
        console.log('Stack is empty.');
    } else {
        process.stdout.write('Stack (top -> bottom): ');
        for (let i = s.length - 1; i >= 0; --i) process.stdout.write(s[i]);
        process.stdout.write('\n');
    }
}

function pushStack(stack, str) {
    for (let ch of str) stack.push(ch);
}

function runMenu() {
    console.log('\nPalindrome CLI using Stack (Node.js)');
    console.log('------------------------------------');
    function menu() {
        console.log('\nMenu:');
        console.log('1. Check a string for palindrome');
        console.log(`2. Toggle ignore non-alphanumeric (currently ${ignoreSpecial ? 'ON' : 'OFF'})`);
        console.log(`3. Toggle display stack during execution (currently ${showStack ? 'ON' : 'OFF'})`);
        console.log('4. Generate palindrome from string');
        console.log('5. Exit');
        rl.question('Enter choice: ', (choice) => {
            switch (choice.trim()) {
                case '1':
                    rl.question('Enter string: ', (input) => {
                        const result = isPalindrome(input, ignoreSpecial);
                        console.log('Original:', input);
                        if (showStack) {
                            let tmp = [];
                            pushStack(tmp, filterString(input, ignoreSpecial));
                            displayStack(tmp);
                        }
                        console.log('Filtered:', result.filtered);
                        console.log('Reversed:', result.reversed);
                        console.log('Result:', result.isPal ? 'Palindrome' : 'NOT a palindrome');
                        menu();
                    });
                    break;
                case '2':
                    ignoreSpecial = !ignoreSpecial;
                    console.log('ignore non-alphanumeric set to', ignoreSpecial ? 'ON' : 'OFF');
                    menu();
                    break;
                case '3':
                    showStack = !showStack;
                    console.log('display stack set to', showStack ? 'ON' : 'OFF');
                    menu();
                    break;
                case '4':
                    rl.question('Enter string to generate palindrome: ', (input) => {
                        console.log('Generated palindrome:', generatePalindrome(input));
                        menu();
                    });
                    break;
                case '5':
                    console.log('Goodbye!');
                    rl.close();
                    break;
                default:
                    console.log('Invalid choice.');
                    menu();
            }
        });
    }
    menu();
}

// if command-line args supplied, act accordingly
const args = process.argv.slice(2);
if (args.length > 0) {
    // support simple invocation: node cli.js check "racecar" or generate abc
    const cmd = args[0];
    if (cmd === 'check' && args[1]) {
        const txt = args[1];
        const res = isPalindrome(txt, true);
        console.log(`Original: ${txt}\nFiltered: ${res.filtered}\nReversed: ${res.reversed}`);
        console.log(res.isPal ? 'Palindrome' : 'Not a palindrome');
        process.exit(0);
    } else if (cmd === 'generate' && args[1]) {
        console.log('Generated palindrome:', generatePalindrome(args[1]));
        process.exit(0);
    }
    console.log('Usage: node cli.js [check <text>|generate <text>]');
    process.exit(1);
} else {
    runMenu();
}
