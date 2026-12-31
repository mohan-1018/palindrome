#include <stdio.h>
#include <string.h>
#include <stdlib.h>

#define MAX 100

typedef struct {
    char items[MAX];
    int top;
} Stack;

void init(Stack *s) {
    s->top = -1;
}

void push(Stack *s, char ch) {
    if (s->top < MAX - 1) {
        s->items[++s->top] = ch;
    }
}

char pop(Stack *s) {
    if (s->top >= 0) {
        return s->items[s->top--];
    }
    return '\0';
}

int is_empty(Stack *s) {
    return s->top == -1;
}

void generate_palindrome(const char *input) {
    Stack s;
    init(&s);

    // Push characters
    for (int i = 0; i < strlen(input); i++) {
        push(&s, input[i]);
    }

    // Build reversed string
    char reversed[MAX] = "";
    int idx = 0;
    while (!is_empty(&s)) {
        reversed[idx++] = pop(&s);
    }
    reversed[idx] = '\0';

    // Combine
    printf("Palindrome: %s%s\n", input, reversed);
}

int main() {
    char input[MAX];
    printf("Enter a string: ");
    scanf("%s", input);

    generate_palindrome(input);

    return 0;
}
