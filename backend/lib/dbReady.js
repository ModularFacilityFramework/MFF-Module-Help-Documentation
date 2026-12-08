// Waits until this module's database takes connections. Right after a server
// start the database can refuse them for a while (seen on production: "pool
// failed to retrieve a connection"), so start-up work waits here first.
// Tries with growing pauses (2 s, 4 s, ... up to 30 s) for about 10 minutes.
const FIRST_WAIT_MS = 2000;
const MAX_WAIT_MS = 30000;
const GIVE_UP_MS = 10 * 60 * 1000;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function whenDatabaseReady(pool, { log = () => {}, wait = sleep, giveUpMs = GIVE_UP_MS } = {}) {
  let pause = FIRST_WAIT_MS;
  let waited = 0;
  for (let tries = 1; ; tries += 1) {
    try {
      await pool.query('SELECT 1');
      return tries;
    } catch (err) {
      if (waited >= giveUpMs) throw new Error(`The database could not be reached: ${err.message}`);
      log(`the database is not ready (${err.message}); trying again in ${pause / 1000} s.`);
      await wait(pause);
      waited += pause;
      pause = Math.min(pause * 2, MAX_WAIT_MS);
    }
  }
}

module.exports = { whenDatabaseReady };
