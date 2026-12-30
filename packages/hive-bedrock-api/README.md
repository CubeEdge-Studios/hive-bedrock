# Hive Bedrock API

An API wrapper for the Hive Minecraft Bedrock Edition server. It provides player statistics, leaderboards, quests, cosmetics, unique player counts, maps, and metadata.

> [!NOTE]
> API responses returned from this package differ from the responses returned directly by the official Hive API. This package transforms responses for consistency and the needs of [Hive Backpack](https://hivebackpack.com).

## Getting started

```bash
npm install hive-bedrock-api
```

You may also include `hive-bedrock-data` if you need useful functions and game information.

## API Versions

Use the `v0` or `v2` namespace to select an API implementation.

```ts
import { v0, v2 } from "hive-bedrock-api";

const apiV0 = new v0.HiveAPI();
const apiV2 = new v2.HiveAPI();
```

The version-specific class names are also available:

```ts
const apiV0 = new v0.HiveAPIv0();
const apiV2 = new v2.HiveAPIv2();
```

## v0 API

The v0 API is the main, currently supported API version.

```ts
import { v0 } from "hive-bedrock-api";

const api = new v0.HiveAPI();
```

Both v0 and v2 accept optional API keys and client options:

```ts
const api = new v0.HiveAPI({
  apiKey: "username:password",
  resolveDynamicHubTitles: true,
  addVariableEntitlements: true,
  leaderboardSource: "modern",
  clientOptions: {
    baseUrl: "https://api.playhive.com",
    defaultTimeout: 5_000,
  },
});
```

Every method returns a `HiveResponse` containing `data`, `error`, and `metadata`:

```ts
const { data, error, metadata } = await api.getPlayer("UCDFiddes");

if (error) {
  console.error(error);
} else {
  console.log(data);
}
```

### Fetch Player Information

```ts
// Returns player profile and all game statistics
const { data, error, metadata } = await api.getPlayer("UCDFiddes");
```

### Fetch Player Search

```ts
// Returns players matching the username prefix
const { data, error, metadata } = await api.searchPlayers("UCDF");
```

### Fetch Player Statistics

```ts
import { Game } from "hive-bedrock-api";

// Returns statistics for one game
const skyWars = await api.getPlayerStatistics("UCDFiddes", Game.SkyWars);

// Returns statistics for all games
const allStatistics = await api.getAllPlayerStatistics("UCDFiddes");
```

### Fetch Quests and Activity

```ts
// Returns the current quest board
const quests = await api.getCurrentQuestBoard();

// Returns a player's quest progress
const progress = await api.getPlayerQuestProgress("UCDFiddes");

// Returns a player's recent activity
const activity = await api.getPlayerRecentActivity("18661b36-5914-3a15-9218-934e989d44e6");
```

### Fetch All-Time, Monthly, or Seasonal Leaderboards

```ts
import { Game } from "hive-bedrock-api";

// Returns an all-time leaderboard
const allTime = await api.getAllTimeLeaderboard(Game.SkyWars);

// Returns a monthly leaderboard
const monthly = await api.getMonthlyLeaderboard(Game.SkyWars, 2026, 1);

// Returns a seasonal leaderboard
const seasonal = await api.getSeasonalLeaderboard(Game.BedWars, 1);
```

Pagination options are available for supported leaderboard and catalogue methods:

```ts
const leaderboard = await api.getMonthlyLeaderboard(Game.SkyWars, 2026, 1, {
  limit: 50,
  offset: 100,
});

const titles = await api.getHubTitles({
  limit: 50,
  offset: 0,
  active: true,
});
```

### Fetch Global Statistics

```ts
// Returns unique player counts for the network and individual games
const { data, error, metadata } = await api.getGlobalPlayerCounts();
```

### Fetch Maps and Metadata

```ts
import { Game } from "hive-bedrock-api";

// Returns currently active maps for a game
const maps = await api.getGameMaps(Game.TreasureWars);

// Returns level, experience, unlock, and prestige metadata
const metadata = await api.getGameMetadata(Game.TreasureWars);
```

## v2 API

> [!NOTE]
> The v2 API is currently unreleased and may change.

It is available under the `v2` namespace for development and testing:

```ts
import { v2 } from "hive-bedrock-api";

const api = new v2.HiveAPI();

const player = await api.findPlayer("UCDFiddes");
const statistics = await api.getPlayerStatistics("18661b36-5914-3a15-9218-934e989d44e6");
```

## Types

Versioned types are available through the `v0` and `v2` namespaces:

```ts
import type { v0, v2 } from "hive-bedrock-api";

function handleV0Player(player: v0.Player) {}
function handleV2Player(player: v2.PlayerProfileDto) {}
```

Shared exports include `Game`, `PlayerRank`, `APIClientOptions`, `APIRequestOptions`, `HiveResponse`, `HiveMetadata`, `HivePagination`, `HiveError`, and `HiveErrorDetail`.
