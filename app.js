const registry = {
  caesar:   () => Caesar,
  columnar: () => Columnar,
  hill:     () => Hill,
  otp:      () => Otp,
  playfair: () => Playfair,
};

const hints = {
  caesar:   "Key = a number 1–25 (e.g. 3)",
  columnar: "Key = a keyword (e.g. ZEBRA)",
  hill:     "Key = 4 numbers for a 2×2 matrix (e.g. 3 3 2 5), invertible mod 26",
  otp:      "Key = random text at least as long as the message",
  playfair: "Key = a keyword (e.g. MONARCHY)",
};

function getAlgorithm() {
  return registry[document.getElementById('algorithm').value]();
}

function updateHint() {
  document.getElementById('keyHint').textContent =
    hints[document.getElementById('algorithm').value];
}

document.getElementById('algorithm').addEventListener('change', updateHint);

document.getElementById('encryptBtn').addEventListener('click', () => {
  const text = document.getElementById('inputText').value;
  const key  = document.getElementById('key').value;
  try {
    document.getElementById('outputText').value = getAlgorithm().encrypt(text, key);
  } catch (e) {
    document.getElementById('outputText').value = 'Error: ' + e.message;
  }
});

document.getElementById('decryptBtn').addEventListener('click', () => {
  const text = document.getElementById('inputText').value;
  const key  = document.getElementById('key').value;
  try {
    document.getElementById('outputText').value = getAlgorithm().decrypt(text, key);
  } catch (e) {
    document.getElementById('outputText').value = 'Error: ' + e.message;
  }
});

updateHint();
