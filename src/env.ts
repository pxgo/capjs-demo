import dotenv from 'dotenv-defaults';
import * as path from 'path';

export const isProd = process.env.NODE_ENV === 'production';
dotenv.config({
  path: path.resolve(
    __dirname,
    `../.env.${isProd ? 'production' : 'development'}`
  ),
  defaults: path.resolve(__dirname, '../.env.defaults'),
});

export const settings = {
  isProd,
  serverPort: process.env.CAPTCHA_SERVER_PORT
    ? parseInt(process.env.CAPTCHA_SERVER_PORT, 10)
    : 0,
  serverHost: process.env.CAPTCHA_SERVER_HOST || '',
  proxy: parseInt(process.env.CAPTCHA_PROXY || '', 10) || 0,
};
