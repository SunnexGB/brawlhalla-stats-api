const axios = require('axios')
const { defurl } = require('../configuration/config.js')
const getpatch = require('../filters/Patchs.js')
const data2v2 = async (listTier, listRegion, page = 1, order = "desc", sort = "rating") => {
  try {
    const patch = await getpatch()
    const response = await axios.post(`${defurl}leaderboard2v21`, {
      listTier,
      listRegion,
      order,
      page,
      patch,
      sort
    })
    return response.data
  } catch (error) {
    console.error('Error showing 2v2 leaderboard data:', error)
    throw error
  }
}
module.exports = data2v2