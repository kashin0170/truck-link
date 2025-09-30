import bcrypt from 'bcryptjs';

const rounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

export const hash = async (plain) => {
  return bcrypt.hash(plain, rounds);
};

export const compare = async (plain, hashed) => {
  return bcrypt.compare(plain, hashed);
};

