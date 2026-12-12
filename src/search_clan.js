const axios = require('axios');
const { defurl } = require('../configuration/config');
const update_clan = require('./update_clan');

const search_clan = async (clanName) => {
  try {
    const response = await axios.get(`${defurl}searchClan`, {
      params: { name: clanName }
    });
    const clanData = response.data;
    if (clanData?.id) {
      const updateResult = await update_clan(clanData.id);
      return { searchResult: clanData, updateResult };
    }
    return { searchResult: clanData };
  } catch (err) {
    console.error('Error searching clan:', err);
    throw err;
  }
};

module.exports = search_clan;