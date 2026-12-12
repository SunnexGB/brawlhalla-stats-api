const axios = require('axios');
const { defurl } = require('../configuration/config');
const getpatch = require('../filters/Patchs.js');
const update_player = require('./update_player');
const checkId = require('./check_id');

const legends_info = async (playerId) => {
  playerId = checkId(playerId, 'playerId');
  try {
    const patch = await getpatch();
    const response = await axios.get(`${defurl}playerLegends?name=${playerId}&patch=${patch}`);
    const playerData = response.data;
    const updateResult = await update_player(playerId);
    return { mainResult: playerData, updateResult };
  } catch (err) {
    console.error('Error showing player legends info:', err);
    throw err;
  }
};

module.exports = legends_info;