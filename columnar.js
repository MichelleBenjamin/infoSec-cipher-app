// JavaScript implementation of
// Columnar Transposition Cipher
// Based on GeeksforGeeks

// Get alphabetical column order
function getKeyOrder(key) {
    return Array.from(key)
        .map((char, index) => ({
            char: char.toUpperCase(),
            index: index
        }))
        .sort((a, b) => {
            if (a.char < b.char) return -1;
            if (a.char > b.char) return 1;
            return a.index - b.index;
        })
        .map(item => item.index);
}

// Encryption
function encryptMessage(msg, key) {

    if (!key || !key.trim()) {
        throw new Error("Please enter a secret key.");
    }

    if (!msg) {
        throw new Error("Please enter plaintext.");
    }

    const msg_lst = Array.from(msg);
    const col = Array.from(key).length;
    const row = Math.ceil(msg_lst.length / col);

    const order = getKeyOrder(key);

    // Add padding character
    const fill_null = (row * col) - msg_lst.length;

    for (let i = 0; i < fill_null; i++) {
        msg_lst.push("_");
    }

    // Create matrix row-wise
    const matrix = [];

    for (let i = 0; i < msg_lst.length; i += col) {
        matrix.push(msg_lst.slice(i, i + col));
    }

    // Read matrix column-wise
    let cipher = "";

    for (const curr_idx of order) {
        for (const currentRow of matrix) {
            cipher += currentRow[curr_idx];
        }
    }

    return cipher;
}

// Decryption
function decryptMessage(cipher, key) {

    if (!key || !key.trim()) {
        throw new Error("Please enter a secret key.");
    }

    if (!cipher) {
        throw new Error("Please enter ciphertext.");
    }

    const col = Array.from(key).length;

    if (cipher.length % col !== 0) {
        throw new Error("Invalid ciphertext length for this key.");
    }

    const msg_lst = Array.from(cipher);
    const row = Math.ceil(msg_lst.length / col);

    const order = getKeyOrder(key);

    // Create empty matrix
    const dec_cipher = [];

    for (let i = 0; i < row; i++) {
        dec_cipher.push(Array(col).fill(null));
    }

    // Fill matrix column-wise
    let msg_indx = 0;

    for (const curr_idx of order) {
        for (let j = 0; j < row; j++) {
            dec_cipher[j][curr_idx] = msg_lst[msg_indx];
            msg_indx++;
        }
    }

    // Read matrix row-wise
    let msg = dec_cipher.flat().join("");

    // Remove padding characters
    const null_count = (msg.match(/_+$/) || [""])[0].length;

    if (null_count > 0) {
        msg = msg.slice(0, -null_count);
    }

    return msg;
}

// Connect with main application
const Columnar = {
    encrypt: encryptMessage,
    decrypt: decryptMessage
};