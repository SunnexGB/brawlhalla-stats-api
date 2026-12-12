const fs = require('fs');
const axios = require('axios');
const { steamapiurl } = require('../configuration/config');
const path = require('path');
const readline = require('readline');
const envPath = path.join(__dirname, '../configuration/.env');
const loadEnv = () => {
  if (fs.existsSync(envPath)) {
    process.loadEnvFile(envPath);
  }
};

const setSteamKey = (apiKey) => {
  const content = fs.existsSync(envPath) ? `\nSTEAM_API_KEY=${apiKey}` : `STEAM_API_KEY=${apiKey}`;
  fs.appendFileSync(envPath, content, 'utf8');
};

const arg = process.argv.find(a => a.startsWith('--steam-api-key='));
if (arg) {
  const key = arg.split('=')[1];
  if (key) {
    setSteamKey(key);
  }
}
loadEnv();

const askapisteam = () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise((resolve) => {
    rl.question('Please enter your Steam API key: ', (apiKey) => {
      rl.question('Do you want to save this API key in your .env file? (y/n): ', (answer) => {
        if (answer.toLowerCase() === 'y') {
          setSteamKey(apiKey);
        }
        rl.close();
        resolve(apiKey);
      });
    });
  });
};

const SteamId = async (vanity) => {
  let apiKey = process.env.STEAM_API_KEY;
  if (!apiKey) {
    apiKey = await askapisteam();
  }
  const url = `${steamapiurl}${apiKey}&vanityurl=${vanity}`;
  const response = await axios.get(url);
  if (response.data.response.success !== 1) {
    throw new Error('User not found');
  }
  return response.data.response.steamid;
};

const steambhdata = async (steamId) => {
  try {
    const brawlhallaUrl = `https://api.brawlhalla.fr/angularwebapp2/playerMainSteam?name=${steamId}`;
    const response = await axios.get(brawlhallaUrl);
    return response.data;
  } catch (err) {
    throw new Error('Error fetching Brawlhalla data: ' + err.message);
  }
};

module.exports = { SteamId, steambhdata };