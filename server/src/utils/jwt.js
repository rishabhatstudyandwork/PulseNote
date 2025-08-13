import jwt from 'jsonwebtoken';
export const sign = (payload, secret, expiresIn='15m') =>
  jwt.sign(payload, secret, { expiresIn });
export const verify = (token, secret) => jwt.verify(token, secret);
