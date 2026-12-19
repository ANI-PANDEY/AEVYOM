import app from './app.js';

const PORT = Number(process.env.PORT ?? 5050);

app.listen(PORT, () => {
  console.log(`AEVYOM Backend API listening on http://localhost:${PORT}`);
});
