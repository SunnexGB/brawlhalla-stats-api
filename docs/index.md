# Non official Brawlhalla API library

JS library for interacting with Brawlhalla API, providing easy access to player data and more.
Based on https://stats.brawlhalla.fr/ and https://api.brawlhalla.fr/ for api interoperability.

## Navigation

- [Installation](#installation)
- [Getting Started](#getting-started)
- [Features](#features)
- [Usage Examples](#usage-examples)
- [Player Information](#player-information)
- [Clan Information](#clan-information)
- [Leaderboards](#leaderboards)
- [dashboard-statistics](#dashboard-statistics)
- [API Reference](#api-reference)
- [Error Handling](#error-handling)

## Installation

Install the package using npm:

```javascript
npm i brawlhalla-stats-api
```

## Getting Started

To use brawlhalla-stats-api library, first import required functions:

```javascript
const brawlhallaAPI = require("brawlhalla-stats-api");
```

or example

```javascript
const { main_info, search_player, data1v1 } = require("brawlhalla-stats-api");
```

## Features

- **Player information**: Will help you find main information about player such as: statistics on character, ranked stats (1vs1 and 2vs2) and other necessary data.
- **finding best players on a character**: Looking for the best player on a given character
- **Clan Information**: Search for clans and get clan member details
- **Leaderboards**: Access 1v1 and 2v2 leaderboards with filtering options
- **dashboard Statistics**: Retrieve character win rates, play rates, and weekly variations
- **Automatic Patch Management**: All API calls use current game patch automatically
- **search data for steam link** : search data for steam link

## Usage Examples

### Player

```javascript
const { main_info, legends_info, duoranked } = require("brawlhalla-stats-api");

const data = await main_info("playerId");
console.log("Player Info:", data);

const legends = await legends_info("playerId");
console.log("Legends Info:", legends);
```

```javascript
const { search_player, SteamId, steambhdata } = require("brawlhalla-stats-api");

const results = await search_player("nickname", ["all"], ["all"]);
console.log("Search Results:", results);

const steamId = await SteamId("vanityUrl");
console.log("steam id:", steamId);

const bhData = await steambhdata("steamId");
console.log("brawlhalla player data:", bhData);
```

### Clan

```javascript
const { search_clan, clan_list } = require("brawlhalla-stats-api");

const clans = await search_clan("clanName");
console.log("Clan Search Results:", clans);

const clanInfo = await clan_list("clanid");
console.log("Clan Info:", clanInfo);
```

### Leaderboards

```javascript
const { data1v1, data2v2, topcharacter } = require("brawlhalla-stats-api");

const l1v1 = await data1v1(["all"], ["all"], 1);
console.log("1v1 Leaderboard:", l1v1);

const l2v2 = await data2v2(["all"], ["all"], 1);
console.log("2v2 Leaderboard:", l2v2);

const best = await topcharacter("characterName");
console.log("Best Players for Character:", best);
```

### dashboard-statistics

```javascript
const { dashboard } = require("brawlhalla-stats-api");

const winrates = await dashboard.char_winrate();
console.log("Character Win Rates:", winrates);

const playrates = await dashboard.playrate();
console.log("Character Play Rates:", playrates);

const rotation = await dashboard.rotation_hero();
console.log("Weekly Win Rate Variations:", rotation);
```

## API Reference

For detailed information about all available features, parameters, and return values, see the [API Reference](api_reference.md).

## Error Handling

All functions in the Brawlhalla API library use Promise-based error handling. Always wrap calls in try/catch to handle potential errors:

```javascript
try {
  const data = await main_info("playerId");
  console.log(data);
} catch (error) {
  console.error("An error occurred:", error.message);
}
```

**Common errors include:**

- Network connectivity issues
- API rate limiting
- Server-side errors
