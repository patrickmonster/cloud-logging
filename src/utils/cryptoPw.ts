import crypto from 'crypto';
import { createCipheriv, randomBytes } from 'node:crypto';

const ALGORITHM = 'aes-128-gcm';
const IV_LENGTH = 16; // For AES, this is always 16

export const ENCRYPT_KEY = process.env.JWT_SECRET || Array(32).fill('1').join('');

export const sha256 = (passwd: string, key: string) =>
    crypto.createHmac('sha256', key).update(passwd).digest('base64').replace(/=/gi, '');

export const encrypt = (passwd: string, key: string) => {
    const iv = randomBytes(IV_LENGTH).toString('base64').substring(0, IV_LENGTH);
    const cipher = createCipheriv(ALGORITHM, key, iv); // des알고리즘과 키를 설정

    const encrypted = cipher.update(passwd, 'utf8', 'base64') + cipher.final('base64');
    return {
        iv,
        content: encrypted,
    };
};

export const encryptByIv = (passwd: string, key: string, ivString: string) => {
    // const iv = Buffer.from(ivString.substring(0, IV_LENGTH), 'utf8');
    const iv = ivString.substring(0, IV_LENGTH);
    const cipher = createCipheriv(ALGORITHM, key, iv); // des알고리즘과 키를 설정
    const encrypted = cipher.update(passwd, 'utf8', 'base64') + cipher.final('base64');
    return encrypted;
};

export const decrypt = (content: string, key: string, iv: string) => {
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    return decipher.update(content, 'base64', 'utf8') + decipher.final('utf8');
};

export const decryptByIv = (content: string, key: string, ivString: string) => {
    const decipher = crypto.createDecipheriv(ALGORITHM, key, ivString.substring(0, IV_LENGTH));
    return decipher.update(content, 'base64', 'utf8') + decipher.final('utf8');
};
