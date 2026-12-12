
// Helper functions for Playfair
function toLowerCase(plain) { return plain.toLowerCase(); }
function removeSpaces(plain) { return plain.replace(/\s/g, ''); }

function generateKeyTable(key, keyT) {
    let hash = Array(26).fill(0);
    for (let i = 0; i < key.length; i++) {
        if (key[i] !== 'j') hash[key.charCodeAt(i) - 97] = 2;
    }
    hash['j'.charCodeAt(0) - 97] = 1;

    let i = 0, j = 0;
    for (let k = 0; k < key.length; k++) {
        if (hash[key.charCodeAt(k) - 97] === 2) {
            hash[key.charCodeAt(k) - 97] -= 1;
            keyT[i][j++] = key[k];
            if (j === 5) { i++; j = 0; }
        }
    }
    for (let k = 0; k < 26; k++) {
        if (hash[k] === 0) {
            keyT[i][j++] = String.fromCharCode(k + 97);
            if (j === 5) { i++; j = 0; }
        }
    }
}

function search(keyT, a, b, arr) {
    if (a === 'j') a = 'i';
    if (b === 'j') b = 'i';
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            if (keyT[i][j] === a) { arr[0] = i; arr[1] = j; } 
            else if (keyT[i][j] === b) { arr[2] = i; arr[3] = j; }
        }
    }
}

function prepare(str) {
    if (str.length % 2 !== 0) str += 'z';
    return str;
}

// Connect to website
const Playfair = {
    encrypt(plaintext, key) {
        if (!key.trim()) throw new Error("Key required");
        
        let str = removeSpaces(toLowerCase(plaintext));
        if (str.length === 0) return "";
        
        str = prepare(str);
        let keyT = Array.from({ length: 5 }, () => Array(5));
        generateKeyTable(removeSpaces(toLowerCase(key)), keyT);

        let arr = Array(4);
        let result = str.split('');
        
        for (let i = 0; i < str.length; i += 2) {
            search(keyT, result[i], result[i + 1], arr);
            if (arr[0] === arr[2]) { // Same row
                result[i] = keyT[arr[0]][(arr[1] + 1) % 5];
                result[i + 1] = keyT[arr[0]][(arr[3] + 1) % 5];
            } else if (arr[1] === arr[3]) { // Same col
                result[i] = keyT[(arr[0] + 1) % 5][arr[1]];
                result[i + 1] = keyT[(arr[2] + 1) % 5][arr[1]];
            } else { // Rectangle
                result[i] = keyT[arr[0]][arr[3]];
                result[i + 1] = keyT[arr[2]][arr[1]];
            }
        }
        return result.join('').toUpperCase(); // Return uppercase for display
    },

    decrypt(ciphertext, key) {
        if (!key.trim()) throw new Error("Key required");
        
        let str = removeSpaces(toLowerCase(ciphertext));
        if (str.length === 0) return "";

        let keyT = Array.from({ length: 5 }, () => Array(5));
        generateKeyTable(removeSpaces(toLowerCase(key)), keyT);

        let arr = Array(4);
        let result = str.split('');
        
        for (let i = 0; i < str.length; i += 2) {
            search(keyT, result[i], result[i + 1], arr);
            if (arr[0] === arr[2]) { // Same row (shift left)
                result[i] = keyT[arr[0]][(arr[1] - 1 + 5) % 5];
                result[i + 1] = keyT[arr[0]][(arr[3] - 1 + 5) % 5];
            } else if (arr[1] === arr[3]) { // Same col (shift up)
                result[i] = keyT[(arr[0] - 1 + 5) % 5][arr[1]];
                result[i + 1] = keyT[(arr[2] - 1 + 5) % 5][arr[1]];
            } else { // Rectangle (same as encrypt)
                result[i] = keyT[arr[0]][arr[3]];
                result[i + 1] = keyT[arr[2]][arr[1]];
            }
        }
        return result.join('').toUpperCase();
    }
};
