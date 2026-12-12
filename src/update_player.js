const axios = require('axios');
const { defurl } = require('../configuration/config');
const checkId = require('./check_id');

const update_player = async (playerId) => {
  playerId = checkId(playerId, 'playerId');
  try {
    const response = await axios.get(`${defurl}updatep?name=${playerId}`);
    return response.data;
  } catch (err) {
    console.error('Error update player:', err.message);
    throw err;
  }
};

module.exports = update_player;