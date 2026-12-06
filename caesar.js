const Caesar = {
  encrypt(plaintext, key) {
    const shift = parseInt(key, 10);
    if (isNaN(shift)) throw new Error('Caesar key must be a number');

    let result = '';
    for (let i = 0; i < plaintext.length; i++) {
      const char = plaintext[i];
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        result += String.fromCharCode((code - 65 + shift) % 26 + 65);
      } else if (code >= 97 && code <= 122) {
        result += String.fromCharCode((code - 97 + shift) % 26 + 97);
      } else {
        result += char;
      }
    }
    return result;
  },

  decrypt(ciphertext, key) {
    const shift = parseInt(key, 10);
    if (isNaN(shift)) throw new Error('Caesar key must be a number');
    return this.encrypt(ciphertext, -shift);
  }
};
