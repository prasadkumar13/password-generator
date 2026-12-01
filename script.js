const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?/";

const passwordDisplay = document.getElementById("password-display");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("include-uppercase");
const numbersCheckbox = document.getElementById("include-numbers");
const symbolsCheckbox = document.getElementById("include-symbols");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");

let copyTimeoutId = null;

function buildCharset() {
  let charset = LOWERCASE;
  if (uppercaseCheckbox.checked) charset += UPPERCASE;
  if (numbersCheckbox.checked) charset += NUMBERS;
  if (symbolsCheckbox.checked) charset += SYMBOLS;
  return charset;
}

function generatePassword() {
  const length = Number(lengthSlider.value);
  const charset = buildCharset();
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset[randomValues[i] % charset.length];
  }
  passwordDisplay.value = password;
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", async () => {
  if (!passwordDisplay.value) return;

  try {
    await navigator.clipboard.writeText(passwordDisplay.value);
  } catch {
    passwordDisplay.select();
    document.execCommand("copy");
  }

  copyBtn.textContent = "Copied!";
  clearTimeout(copyTimeoutId);
  copyTimeoutId = setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1000);
});

// Generate an initial password on page load
generatePassword();
