@echo off
:: build.bat - compile the C examples if a compiler is installed

if not exist palindrome_stack.c (
    echo palindrome_stack.c not found!
    exit /b 1
)

echo Compiling palindrome_stack.c ...
if exist palindrome_stack.exe del palindrome_stack.exe

gcc -Wall -Wextra -o palindrome_stack.exe palindrome_stack.c 2>nul
if %errorlevel% neq 0 (
    echo gcc not found or compilation failed; try using Visual C++ (cl.exe)
    cl /Fe:palindrome_stack.exe palindrome_stack.c || (
        echo Please install a C compiler and ensure it is on your PATH.
        exit /b 1
    )
)

echo Finished building palindrome_stack.exe

:: optional generator program
for %%f in (generator.c from_file.c stack_generator.c) do (
    if exist %%f (
        set "name=generator"
        if "%%f"=="from_file.c" set "name=generator_fromfile"
        if "%%f"=="stack_generator.c" set "name=stack_generator"
        echo Compiling %%f -^> !name!.exe
        gcc -Wall -Wextra -o !name!.exe %%f 2>nul || (
            cl /Fe:!name!.exe %%f >nul 2>&1 || echo could not build %%f
        )
        if exist !name!.exe echo !name!.exe ready
    )
)
echo Build complete.
