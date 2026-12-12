const Otp = {
  encrypt(plaintext, key) {
    // OTP rule: The key MUST be at least as long as the message
    if (!key || key.length < plaintext.length) {
      throw new Error("OTP key must be at least as long as the message");
    }
    
    let ciphertext = '';
    for (let i = 0; i < plaintext.length; i++) {
      // XOR the character code of plaintext with the key character
      // This is the core of the One-Time Pad
      const charCode = plaintext.charCodeAt(i) ^ key.charCodeAt(i);
      // Convert to hex string so it is readable and doesn't break the page
      ciphertext += charCode.toString(16).padStart(2, '0');
    }
    return ciphertext.toUpperCase();
  },

  decrypt(ciphertext, key) {
    if (!key || key.length < (ciphertext.length / 2)) {
      throw new Error("Key is too short to decrypt this ciphertext");
    }
    
    let plaintext = '';
    // Loop through the hex string 2 characters at a time
    for (let i = 0; i < ciphertext.length; i += 2) {
      // Convert the hex back to a number
      const charCode = parseInt(ciphertext.substr(i, 2), 16);
      // XOR it with the key character again to get the original text
      const plainCharCode = charCode ^ key.charCodeAt(i / 2);
      plaintext += String.fromCharCode(plainCharCode);
    }
    return plaintext;
  }
};
