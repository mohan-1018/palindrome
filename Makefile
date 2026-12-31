# Makefile for compiling C programs in the palindrome project

CC := gcc
CFLAGS := -Wall -Wextra

all: palindrome_stack generator generator_fromfile stack_generator

palindrome_stack: palindrome_stack.c
	$(CC) $(CFLAGS) -o $@ $<

generator: generator.c
	$(CC) $(CFLAGS) -o generator $<

generator_fromfile: from_file.c
	$(CC) $(CFLAGS) -o generator_fromfile $<

stack_generator: stack_generator.c
	$(CC) $(CFLAGS) -o stack_generator $<

clean:
	rm -f palindrome_stack generator
