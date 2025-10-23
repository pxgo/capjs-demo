import express from 'express';
import cookieParser from 'cookie-parser';
import cap from './cap';
import { settings } from './env';

async function main() {
  const app = express();
  app.set('trust proxy', settings.proxy);
  app.use(express.json());
  app.use(cookieParser());
  app.use(express.static('public', { maxAge: '30d' }));

  app.get('/', (req, res) => {
    res.sendFile('home.html', { root: 'public' });
  });

  app.post('/cap/verify', async (req, res) => {
    const { token } = req.body;
    if (token) {
      try {
        const { success } = await cap.validateToken(token as string);
        return res.json({ success });
      } catch (error) {
        return res.json({ success: false, error: (error as Error).message });
      }
    }
    return res.json({ success: false });
  });

  app.post('/cap/challenge', async (req, res) => {
    res.json(await cap.createChallenge());
  });

  app.post('/cap/redeem', async (req, res) => {
    const { token, solutions } = req.body;
    if (!token || !solutions) {
      return res.status(400).json({ success: false });
    }
    res.json(await cap.redeemChallenge({ token, solutions }));
  });

  app.listen(settings.serverPort, settings.serverHost, () => {
    console.log(
      `Server running at http://${settings.serverHost}:${settings.serverPort}`
    );
  });
}

main().catch((err) => {
  console.error('Error starting server:', err);
  process.exit(1);
});
