import crypto from "node:crypto";
import fs from "node:fs";

// Asymmetric encryption


if (fs.existsSync("publicKey.pem") && fs.existsSync("privateKey.pem")) {
  console.log("Key already generated");
} else {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "pkcs1",
      format: "pem",
    },
    privateKeyEncoding: {
      type: "pkcs1",
      format: "pem",
    },
  });
  fs.writeFileSync("publicKey.pem", publicKey);
  fs.writeFileSync("privateKey.pem", privateKey);
}
const PUBLIC_KEY = fs.readFileSync("publicKey.pem", "utf8");
const PRIVATE_KEY = fs.readFileSync("privateKey.pem", "utf8");

//Encryption

export const encryptAsymmetric =  (text) => {

  const bufferText = Buffer.from(text);
  const encrypted = crypto.publicEncrypt(
    {
      key: PUBLIC_KEY,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    },
    bufferText
  );
  return encrypted.toString("hex");
};

// decryption

export const decryptAsymmetric =  (encryptedData) => {
 
  const bufferHex = Buffer.from(encryptedData, "hex");
  const decryption = crypto.privateDecrypt(
    {
      key: PRIVATE_KEY,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    },
    bufferHex
  );
  return decryption.toString("utf-8");
};
