const axios = require('axios')
const { defurl } = require('../configuration/config.js')
const getpatch = require('../filters/Patchs.js')

const char_winrate = async () => {
  try {
    const patch = await getpatch()
    const response = await axios.get(`${defurl}tauxVictoire?patch=${patch}`)
    return response.data
  } catch (err) {
    console.error('Error showing character winrates:', err)
    throw err
  }
}

const playrate = async () => {
  try {
    const patch = await getpatch()
    const response = await axios.get(`${defurl}tauxJeux?patch=${patch}`)
    return response.data
  } catch (err) {
    console.error('Error showing character playrates:', err)
    throw err
  }
}

const rotation_hero = async () => {
  try {
    const patch = await getpatch()
    const response = await axios.get(`${defurl}variationHebdo?patch=${patch}`)
    return response.data
  } catch (err) {
    console.error('Error showing weekly winrate changes:', err)
    throw err
  }
}

module.exports = { char_winrate, playrate, rotation_hero }