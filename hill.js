
const Hill = (() => {

  // Convert any number into positive modulo 26
  function mod(n) {
    return ((n % 26) + 26) % 26;
  }

  // Find modular multiplicative inverse
  function modInverse(a) {
    for (let x = 1; x < 26; x++) {
      if (mod(a * x) === 1) {
        return x;
      }
    }
    throw new Error("Invalid key: matrix has no inverse modulo 26.");
  }

  // Convert key into a 2x2 matrix
  function getKeyMatrix(key) {
    const values = key.trim().split(/[\s,]+/).map(Number);

    if (
      values.length !== 4 ||
      values.some(n => !Number.isInteger(n))
    ) {
      throw new Error("Enter 4 integer values, e.g. 3 3 2 5.");
    }

    return [
      [mod(values[0]), mod(values[1])],
      [mod(values[2]), mod(values[3])]
    ];
  }

  // Calculate inverse key matrix
  function inverseKey(matrix) {
    const a = matrix[0][0];
    const b = matrix[0][1];
    const c = matrix[1][0];
    const d = matrix[1][1];

    const determinant = mod(a * d - b * c);
    const inverseDet = modInverse(determinant);

    return [
      [mod(d * inverseDet), mod(-b * inverseDet)],
      [mod(-c * inverseDet), mod(a * inverseDet)]
    ];
  }

  // Multiply a 2x2 matrix by a 2-letter vector
  function transform(pair, matrix) {
    const x = pair.charCodeAt(0) - 65;
    const y = pair.charCodeAt(1) - 65;

    const first = mod(matrix[0][0] * x + matrix[0][1] * y);
    const second = mod(matrix[1][0] * x + matrix[1][1] * y);

    return String.fromCharCode(first + 65, second + 65);
  }

  // Encryption
  function encrypt(text, key) {
    const matrix = getKeyMatrix(key);

    let message = text.toUpperCase().replace(/[^A-Z]/g, "");

    if (message.length === 0) {
      throw new Error("Please enter a message containing letters A-Z.");
    }

    // Add X if message length is odd
    if (message.length % 2 !== 0) {
      message += "X";
    }

    let result = "";

    for (let i = 0; i < message.length; i += 2) {
      result += transform(message.substring(i, i + 2), matrix);
    }

    return result;
  }

  // Decryption
  function decrypt(text, key) {
    const matrix = getKeyMatrix(key);
    const inverseMatrix = inverseKey(matrix);

    const cipher = text.toUpperCase().replace(/[^A-Z]/g, "");

    if (cipher.length === 0 || cipher.length % 2 !== 0) {
      throw new Error("Ciphertext must contain an even number of letters.");
    }

    let result = "";

    for (let i = 0; i < cipher.length; i += 2) {
      result += transform(cipher.substring(i, i + 2), inverseMatrix);
    }

    return result;
  }

  return { encrypt, decrypt };

})();