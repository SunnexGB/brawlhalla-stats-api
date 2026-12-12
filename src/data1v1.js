const axios = require('axios')
const { defurl } = require('../configuration/config.js')
const getpatch = require('../filters/Patchs.js')
const data1v1 = async (listTier, listRegion, page = 1, order = "desc", sort = "rating") => {
  try {
    const patch = await getpatch()
    const response = await axios.post(`${defurl}leaderboard0.2`, {
      listTier,
      listRegion,
      order,
      page,
      patch,
      sort
    })
    return response.data
  } catch (error) {
    console.error('Error showing 1v1 leaderboard data:', error)
    throw error
  }
}
module.exports = data1v1