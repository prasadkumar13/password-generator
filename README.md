# Password Generator

A clean, dark-themed web page that generates random passwords of configurable length (8–32 characters) with optional uppercase letters, numbers, and symbols, plus one-click clipboard copy.

## How to Use

Just open `index.html` in any modern web browser, adjust the length slider and character options, and click **Generate** (or **Copy** to copy the password to your clipboard).

## Security Note

`crypto.getRandomValues` is used instead of `Math.random` because it provides cryptographically strong random numbers from the OS entropy source rather than a predictable pseudo-random sequence.
