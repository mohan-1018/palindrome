"""
Palindrome Checker Using a Stack (LIFO)

Demonstrates how a Last-In, First-Out (LIFO) stack can reverse a string
to verify whether it reads the same forwards and backwards.
"""


def normalize_text(text: str) -> str:
    """Return lowercase alphanumeric characters only for phrase-level checks."""
    return "".join(char.lower() for char in text if char.isalnum())


def is_palindrome_using_stack(input_string: str, ignore_case_and_spaces: bool = True) -> bool:
    """
    Check if a string is a palindrome using a stack.

    Args:
        input_string: The word or phrase to inspect.
        ignore_case_and_spaces: When True, ignores letter casing, spaces,
            and punctuation (e.g., "Race Car" -> True).

    Returns:
        True if input_string is a palindrome, False otherwise.
    """
    processed = normalize_text(input_string) if ignore_case_and_spaces else input_string
    stack: list[str] = []

    # 1. Push all characters onto the stack
    for char in processed:
        stack.append(char)

    # 2. Pop characters in LIFO order to construct the reversed string
    reversed_chars: list[str] = []
    while stack:
        reversed_chars.append(stack.pop())

    reversed_string = "".join(reversed_chars)

    # 3. Compare original processed string with reversed string
    return processed == reversed_string


def run_examples() -> None:
    """Print sample palindrome checks."""
    samples = [
        "madam",
        "hello",
        "Race Car",
        "A man, a plan, a canal: Panama",
        "12321",
        "stack",
    ]
    print("=== Stack Palindrome Checker (Examples) ===")
    for sample in samples:
        result = is_palindrome_using_stack(sample)
        status = "Palindrome" if result else "Not a palindrome"
        print(f"  {sample!r:<34} -> {status}")


def main() -> None:
    """Run sample checks and start an optional interactive prompt."""
    run_examples()
    print("\nEnter a word or phrase to check (press Enter on empty line to quit):")
    while True:
        try:
            user_input = input("> ").strip()
        except (EOFError, KeyboardInterrupt):
            break
        if not user_input:
            break
        is_pal = is_palindrome_using_stack(user_input)
        print(f"  '{user_input}' -> {'Palindrome ✅' if is_pal else 'Not a palindrome ❌'}")


if __name__ == "__main__":
    main()
