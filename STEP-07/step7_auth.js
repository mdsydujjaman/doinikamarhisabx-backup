import { hashPinPBKDF2 } from './step4_security.js';
export const makeReferral = (serial) => 'REF' + String(serial).padStart(6, '0');
export async function hashPin(pin) {
  const r = await hashPinPBKDF2(pin);
  return 'pbkdf2:' + r.salt + ':' + r.hash;
}
export async function verifyPin(storedHash, pin) {
  if (!storedHash?.startsWith('pbkdf2:')) return false;
  const parts = storedHash.split(':');
  const r = await hashPinPBKDF2(pin, parts[1]);
  return ('pbkdf2:' + r.salt + ':' + r.hash) === storedHash;
}
export async function registerUser({ mobile, name, pin, profilePic }) {
  if (!/^(01)[0-9]{9}$/.test(mobile)) throw new Error('সঠিক মোবাইল নম্বর দাও');
  if (!/^[0-9]{4,6}$/.test(pin)) throw new Error('PIN ৪-৬ সংখ্যার হবে');
  const pin_hash = await hashPin(pin);
  return { mobile, name, profile_pic: profilePic || '', pin_hash, referral_code: 'PENDING' };
}
