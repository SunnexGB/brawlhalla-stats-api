# Brawlhalla-stats-api Reference

document for all functions for brawlhalla lib and explanation of the basics

## Navigation

- [player Information](#player-information)
- [main_info](#main_info)
- [legends_info](#legends_info)
- [duoranked](#duoranked)
- [search_player](#search_player)
- [SteamId](#steamid)
- [steambhdata](#steambhdata)
- [clan Information](#clan-information)
- [clan_list](#clan_list)
- [search_clan](#search_clan)
- [leaderboards](#leaderboards)
- [data1v1](#data1v1)
- [data2v2](#data2v2)
- [topcharacter](#topcharacter)
- [dashboard-statistics](#dashboard-statistics)
- [char_winrate](#char_winrate)
- [playrate](#playrate)
- [rotation_hero](#rotation_hero)
- [utility Functions](#utility-functions)
- [update_player](#update_player)
- [update_clan](#update_clan)
- [Request Parameters](#request-parameters)

## player Information

### main_info

Retrieves main information about a player and total time played.

Example usage:

```javascript
const { main_info } = require("brawlhalla-stats-api");

const data = await main_info("playerId");
console.log(data);
```

**Parameters:**

- playerId (string): ID of the player whose information is being requested.

**Returns:**

- `Promise` that resolves to an object with following properties:
- `mainResult` – JSON object containing player's main profile data.
- `legends` – array of legend statistics.
- `inGame` – string representing total playtime across all legends, formatted as `"Xh Ym Zs"`.

---

### legends_info

Gets information about legends of the specified player.

Example usage:

```javascript
const { legends_info } = require("brawlhalla-stats-api");

const data = await legends_info("playerId");
console.log(data);
```

**Parameters:**

- playerId (string): ID of the player for whom you want to get legend information.

**Return:**

- Promise that resolves to an object containing player legend information in json.

---

### duoranked

Gets 2v2 ranking information for a player.

Example usage:

```javascript
const { duoranked } = require("brawlhalla-stats-api");

const data = await duoranked("playerId");
console.log(data);
```

**Parameters:**

- playerId (string): ID of the player for which to get ranking information.

**Return:**

- Promise that resolves to an object containing 2v2 player rank information in json.

---

### search_player

Search players by nickname with additional filters.

Example usage:

```javascript
const { search_player } = require("brawlhalla-stats-api");

const data = await search_player("nickname", listTier, listRegion);
console.log(data);
```

**Parameters:**

- nickname (string): Nickname for search.
- listTier (array): List of tier's to filter.
- listRegion (array): List of regions to filter.

**Return:**

- Promise that resolves to an object containing player search results in json.

**Additional Conditions:**

- The listTier and listRegion parameters are used to restrict search results to specific tiers and regions.
- Available values for listTier are:
  "Diamond", "Platinum 0", "Platinum 1", "Platinum 2", "Platinum 3", "Platinum 4", "Platinum 5", "Bronze 0", "Bronze 1", "Bronze 2", "Bronze 3", "Bronze 4", "Bronze 5", "Gold 0", "Gold 1", "Gold 2", "Gold 3", "Gold 4", "Gold 5", "Silver 0", "Silver 1", "Silver 2", "Silver 3", "Silver 4", "Silver 5", "Tin 0", "Tin 1", "Tin 2", "Tin 3", "Tin 4", "Tin 5", "Unranked"
- Available values for listRegion:
  "AUS", "BRZ", "EU", "JPN", "SEA", "US-E", "US-W", "Unranked with no region"

---

### SteamId

Search players by Steam vanity URL.

Example usage:

```javascript
const { SteamId } = require("brawlhalla-stats-api");

const steamId = await SteamId("vanityUrl");
console.log(steamId);
```

**Parameters:**

- vanityUrl (string): Vanity URL steam user.

**Return:**

- Promise that resolves to a string representing the user's steam ID.

Steam API key can be set via CLI:

```bash
--steam-api-key="your_key"
```

---

### steambhdata

Search players by Steam ID.

Example usage:

```javascript
const { steambhdata } = require("brawlhalla-stats-api");

const data = await steambhdata("steamId");
console.log(data);
```

**Parameters:**

- steamId (string): Steam ID player whose brawlhalla data is being requested.

**Return:**

- Promise that resolves to a JSON object containing player's brawlhalla data.

---

## clan information

### clan_list

Gets information about a player's clan (displays a list of clan members and information such as level, name, join date, etc.).

Example usage:

```javascript
const { clan_list } = require("brawlhalla-stats-api");

const data = await clan_list("clanid");
console.log(data);
```

**Parameters:**

- clanid (string): ID of the clan for whom you want to get clan information.

**Return:**

- Promise that resolves to an object containing the player's clan information in json.

---

### search_clan

Search for clans by name.

Example usage:

```javascript
const { search_clan } = require("brawlhalla-stats-api");

const data = await search_clan("clanName");
console.log(data);
```

**Parameters:**

- clanName (string): search clan for name.

**Return:**

- Promise that resolves to an array clan objects matching the json search criteria.

---

## leaderboards

### data1v1

Retrieves 1v1 leaderboard data with filters.

Example usage:

```javascript
const { data1v1 } = require("brawlhalla-stats-api");

const data = await data1v1(listTier, listRegion, page);
console.log(data);
```

**Parameters:**

- listTier (array): List of tiers to filter.
- listRegion (array): List of regions to filter.
- page (number): Page number.

**Additional Conditions:**

- order: Sorting direction (e.g., "desc" for descending).
- patch: Automatically determined current patch.
- sort: Field for sorting (e.g., "rating").

**Returns:**

- A promise that resolves to an object containing 1v1 leaderboard data in json.

---

### data2v2

Retrieves 2v2 leaderboard data with filters.

Example usage:

```javascript
const { data2v2 } = require("brawlhalla-stats-api");

const data = await data2v2(listTier, listRegion, page);
console.log(data);
```

**Parameters:**

- listTier (array): List of tiers to filter.
- listRegion (array): List of regions to filter.
- page (number): Page number.

**Additional Conditions:**

- order: Sorting direction (e.g., "desc" for descending).
- patch: Automatically determined current patch.
- sort: Field for sorting (e.g., "rating").

**Returns:**

- A promise that resolves to an object containing 2v2 leaderboard data in json.

---

### topcharacter

Retrieves information about the best players for a specific character.

Example usage:

```javascript
const { topcharacter } = require("brawlhalla-stats-api");

const data = await topcharacter("characterName");
console.log(data);
```

**Parameters:**

- characterName (string): The name character to get best players.

**Returns:**

- Promise that resolves to an object containing information about the best players for the specified character.

---

## dashboard-statistics

### char_winrate

Retrieves character win rates for current patch.

Example usage:

```javascript
const { dashboard } = require("brawlhalla-stats-api");

const data = await dashboard.char_winrate();
console.log(data);
```

**Parameters:**

- None

**Returns:**

- Promise that resolves to an object containing character win rate data in json.

---

### playrate

Retrieves character play rates for current patch.

Example usage:

```javascript
const { dashboard } = require("brawlhalla-stats-api");

const data = await dashboard.playrate();
console.log(data);
```

**Parameters:**

- None

**Returns:**

- Promise that resolves to an object containing character play rate data in json.

---

### rotation_hero

Retrieves weekly variation in character win rates.

Example usage:

```javascript
const { dashboard } = require("brawlhalla-stats-api");

const data = await dashboard.rotation_hero();
console.log(data);
```

**Parameters:**

- None

**Returns:**

- Promise that resolves to an object containing weekly character win rate variation data json.

---

## utility functions

### update_player

Updates player information based on player ID.

Example usage:

```javascript
const { update_player } = require("brawlhalla-stats-api");

const data = await update_player("playerId");
console.log(data);
```

**Parameters:**

- playerId (string): The ID of the player to be updated.

**Return:**

- Promise that resolves to the updated player information in JSON format.

---

### update_clan

Updates clan information based on clan ID.

Example usage:

```javascript
const { update_clan } = require("brawlhalla-stats-api");

const data = await update_clan("clanId");
console.log(data);
```

**Parameters:**

- clanId (string): The ID of the clan to be updated.

**Return:**

- Promise that resolves to the updated clan information in JSON format.

---

## Request Parameters

Parameter: listTier
Values:

- "Diamond"
- "Platinum 0"
- "Platinum 1"
- "Platinum 2"
- "Platinum 3"
- "Platinum 4"
- "Platinum 5"
- "Bronze 0"
- "Bronze 1"
- "Bronze 2"
- "Bronze 3"
- "Bronze 4"
- "Bronze 5"
- "Gold 0"
- "Gold 1"
- "Gold 2"
- "Gold 3"
- "Gold 4"
- "Gold 5"
- "Silver 0"
- "Silver 1"
- "Silver 2"
- "Silver 3"
- "Silver 4"
- "Silver 5"
- "Tin 0"
- "Tin 1"
- "Tin 2"
- "Tin 3"
- "Tin 4"
- "Tin 5"
- "Unranked"

Parameter: listRegion
Values:

- "AUS"
- "BRZ"
- "EU"
- "JPN"
- "SEA"
- "US-E"
- "US-W"
- "Unranked with no region"

Parameter: order
Description: A string for sorting, e.g., "desc" (descending)

Parameter: page
Description: page number

Parameter: patch
Description: Automatically determined (current patch)

Parameter: sort
Description: For example, "rating" for sorting a rating