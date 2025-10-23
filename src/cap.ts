import Cap from '@cap.js/server';
import { resolve } from 'path';

const cap = new Cap({
  tokens_store_path: resolve(__dirname, '../cap-tokens.json'),
});

export default cap;
