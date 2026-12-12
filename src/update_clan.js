const axios = require('axios');
const { defurl } = require('../configuration/config');
const checkId = require('./check_id');

const update_clan = async (clanid) => {
  clanid = checkId(clanid, 'clanid');
  try {
    const response = await axios.get(`${defurl}updatec?name=${clanid}`);
    return response.data;
  } catch (err) {
    console.error('Error update clan:', err.message);
    throw err;
  }
};

module.exports = update_clan;