// Gerado por mundoblocos-2d v0.367.0 (476423b) — npm run build:net. NÃO EDITE: atualize pelo jogo.
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/net/titan/index.ts
var index_exports = {};
__export(index_exports, {
  TITAN_MAX_PLAYERS: () => TITAN_MAX_PLAYERS,
  TITAN_PROTOCOL_VERSION: () => TITAN_PROTOCOL_VERSION,
  TITAN_ROOMS: () => TITAN_ROOMS,
  TITAN_SNAPSHOT_VERSION: () => TITAN_SNAPSHOT_VERSION,
  TitanRoom: () => TitanRoom,
  parseTitanClientMessage: () => parseTitanClientMessage,
  titanRoomById: () => titanRoomById
});
module.exports = __toCommonJS(index_exports);

// src/world/random.ts
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash2(seed, x, y) {
  let h = (seed ^ Math.imul(x | 0, 668265261) ^ Math.imul(y | 0, 374761393)) >>> 0;
  h = Math.imul(h ^ h >>> 15, 2246822507);
  h = Math.imul(h ^ h >>> 13, 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// src/titan/tiles.json
var tiles_default = {
  tile: 16,
  pad: 2,
  cols: 8,
  iso: {
    tile: 8,
    pad: 1
  },
  tiles: [
    "01-areia-ocre/topo",
    "01-areia-ocre/lateral",
    "01-areia-ocre/base",
    "02-areia-umida/topo",
    "02-areia-umida/lateral",
    "02-areia-umida/base",
    "03-rocha-escura/topo",
    "03-rocha-escura/lateral",
    "03-rocha-escura/base",
    "04-gelo-fosco/topo",
    "04-gelo-fosco/lateral",
    "04-gelo-fosco/base",
    "05-rocha-mae/topo",
    "05-rocha-mae/lateral",
    "05-rocha-mae/base",
    "06-rocha-com-veio/topo",
    "06-rocha-com-veio/lateral",
    "06-rocha-com-veio/base",
    "07-gelo-com-veio/topo",
    "07-gelo-com-veio/lateral",
    "07-gelo-com-veio/base",
    "08-veio-de-cobre-de-duna/topo",
    "08-veio-de-cobre-de-duna/lateral",
    "08-veio-de-cobre-de-duna/base",
    "09-deposito-de-brasa/topo",
    "09-deposito-de-brasa/lateral",
    "09-deposito-de-brasa/base",
    "11-laje-de-rocha/topo",
    "11-laje-de-rocha/lateral",
    "12-revestimento-de-carapaca/topo",
    "12-revestimento-de-carapaca/lateral",
    "12-revestimento-de-carapaca/base",
    "17-braseiro-de-rocha/lateral-comum",
    "17-braseiro-de-rocha/topo-aceso",
    "17-braseiro-de-rocha/topo-apagado",
    "18-veio-de-ambar/topo",
    "18-veio-de-ambar/lateral",
    "18-veio-de-ambar/base",
    "19-bloco-de-ambar-compactado/topo",
    "19-bloco-de-ambar-compactado/lateral",
    "19-bloco-de-ambar-compactado/base",
    "20-esteira-de-junco/topo",
    "20-esteira-de-junco/lateral",
    "21-bloco-de-junco/topo",
    "21-bloco-de-junco/lateral",
    "21-bloco-de-junco/base",
    "22-laje-de-junco/topo",
    "22-laje-de-junco/lateral",
    "orvalis/grama-topo",
    "orvalis/grama-lateral",
    "orvalis/terra",
    "orvalis/pedra-topo",
    "orvalis/pedra-lateral",
    "orvalis/areia",
    "orvalis/tora-carvalho-topo",
    "orvalis/tora-carvalho-lateral",
    "orvalis/folhas-carvalho",
    "orvalis/tora-cerejeira-topo",
    "orvalis/tora-cerejeira-lateral",
    "orvalis/folhas-cerejeira",
    "orvalis/tora-betula-topo",
    "orvalis/tora-betula-lateral",
    "orvalis/folhas-betula",
    "orvalis/tabua-carvalho",
    "orvalis/tabua-cerejeira",
    "orvalis/tabua-betula",
    "orvalis/mesa-topo",
    "orvalis/mesa-frente",
    "orvalis/mesa-lateral",
    "orvalis/pedra-lisa",
    "orvalis/tijolo-pedra",
    "orvalis/laje-topo",
    "orvalis/laje-face",
    "orvalis/terra-arada-seca-topo",
    "orvalis/terra-arada-seca-lateral",
    "orvalis/terra-arada-umida-topo",
    "orvalis/terra-arada-umida-lateral",
    "orvalis/caminho-topo",
    "orvalis/caminho-lateral",
    "orvalis/terra-infertil",
    "orvalis/bloco-argila",
    "orvalis/bloco-tijolos",
    "orvalis/fornalha-topo",
    "orvalis/fornalha-lateral",
    "orvalis/fornalha-frente-apagada",
    "orvalis/fornalha-frente-acesa",
    "orvalis/minerio-carvao",
    "orvalis/bloco-carvao",
    "orvalis/abobora-topo",
    "orvalis/abobora-lateral",
    "orvalis/melancia-topo",
    "orvalis/melancia-lateral",
    "orvalis/alga-seca",
    "orvalis/coral-bloco-tubo-vivo",
    "orvalis/coral-bloco-cerebro-vivo",
    "orvalis/coral-bloco-bolha-vivo",
    "orvalis/coral-bloco-fogo-vivo",
    "orvalis/coral-bloco-chifre-vivo",
    "orvalis/coral-bloco-tubo-morto",
    "orvalis/coral-bloco-cerebro-morto",
    "orvalis/coral-bloco-bolha-morto",
    "orvalis/coral-bloco-fogo-morto",
    "orvalis/coral-bloco-chifre-morto",
    "orvalis/laje-carvalho-topo",
    "orvalis/laje-carvalho-face",
    "orvalis/laje-cerejeira-topo",
    "orvalis/laje-cerejeira-face",
    "orvalis/laje-betula-topo",
    "orvalis/laje-betula-face",
    "orvalis/vidro",
    "orvalis/minerio-cobre",
    "orvalis/minerio-ferro",
    "orvalis/minerio-ouro",
    "orvalis/minerio-diamante",
    "orvalis/bloco-ferro",
    "orvalis/bloco-ouro",
    "orvalis/bloco-cobre",
    "orvalis/bloco-diamante",
    "orvalis/bloco-ferro-bruto",
    "orvalis/bloco-ouro-bruto",
    "orvalis/bloco-cobre-bruto"
  ]
};

// src/titan/voxel.ts
var Y_MIN = -64;
var Y_MAX = 319;
var SECTION = 16;
var SECTIONS = (Y_MAX - Y_MIN + 1) / SECTION;
var LAKE_LAST_Y = 63;
var LAKE_SURFACE_Y = 64;
var REGION_LEGACY = { min: -32, max: 32 };
var REGION_V6 = { min: -64, max: 64 };
var regionFor = (generatorVersion) => generatorVersion >= 6 ? REGION_V6 : REGION_LEGACY;
var REGION_MIN = REGION_LEGACY.min;
var REGION_MAX = REGION_LEGACY.max;
var T = { AIR: 0, SAND: 1, DAMP_SAND: 2, DARK_ROCK: 3, FROST: 4, LAKE: 5, BEDROCK: 6, LANTERN: 7, VEIN_ROCK: 8, VEIN_FROST: 9, WORKBENCH: 10, EMBER: 11, SLAB: 12, WORKBENCH_90: 13, WORKBENCH_180: 14, WORKBENCH_270: 15, SLAB_TOP: 16, SLAB_DOUBLE: 17, MARCO: 18, MARCO_90: 19, MARCO_180: 20, MARCO_270: 21, PAINEL: 22, PAINEL_Z: 23, VEIN_COPPER: 24, BRAZIER: 25, BRAZIER_LIT: 26, CARAPACE: 27, EMBER_VEIN: 28, EMBER_BLOCK: 29, MAT: 30, LADDER: 31, LADDER_90: 32, LADDER_180: 33, LADDER_270: 34, CHEST: 35, CHEST_90: 36, CHEST_180: 37, CHEST_270: 38, BED: 39, BED_90: 40, BED_180: 41, BED_270: 42, BED_HEAD: 43, BED_HEAD_90: 44, BED_HEAD_180: 45, BED_HEAD_270: 46, REED_BLOCK: 47, REED_SLAB: 48, REED_SLAB_TOP: 49, REED_STAIR: 50, REED_STAIR_90: 51, REED_STAIR_180: 52, REED_STAIR_270: 53, REED_CHAIR: 54, REED_CHAIR_90: 55, REED_CHAIR_180: 56, REED_CHAIR_270: 57, DOOR: 58, DOOR_LAST: 89, GRASS: 90, DIRT: 91, STONE: 92, BEACH: 93, LOG_OAK: 94, LEAVES_OAK: 95, LOG_CHERRY: 96, LEAVES_CHERRY: 97, LOG_BIRCH: 98, LEAVES_BIRCH: 99, PLANKS_OAK: 100, PLANKS_CHERRY: 101, PLANKS_BIRCH: 102, CARPENTRY: 103, CARPENTRY_90: 104, CARPENTRY_180: 105, CARPENTRY_270: 106, STONE_SMOOTH: 107, STONE_BRICK: 108, STONE_SLAB: 109, STONE_SLAB_TOP: 110, STONE_STAIR: 111, STONE_STAIR_90: 112, STONE_STAIR_180: 113, STONE_STAIR_270: 114, STONE_WALL: 115, STONE_WALL_LAST: 130, FARMLAND_DRY: 131, FARMLAND_WET: 132, PATH: 133, DIRT_INFERTILE: 134, CLAY_BLOCK: 135, BRICK_BLOCK: 136, FURNACE: 137, FURNACE_90: 138, FURNACE_180: 139, FURNACE_270: 140, FURNACE_LIT: 141, FURNACE_LIT_90: 142, FURNACE_LIT_180: 143, FURNACE_LIT_270: 144, TORCH: 145, TORCH_WALL: 146, TORCH_WALL_90: 147, TORCH_WALL_180: 148, TORCH_WALL_270: 149, COAL_ORE: 150, COAL_BLOCK: 151, MELON: 152, PUMPKIN: 153, SEAGRASS: 154, SEAGRASS_TALL: 155, SEAGRASS_TALL_TOP: 156, KELP: 157, KELP_TOP: 158, DRIED_KELP_BLOCK: 159, CORAL: 160, CORAL_FAN: 170, CORAL_BLOCK: 180, SLAB_OAK: 190, SLAB_OAK_TOP: 191, SLAB_CHERRY: 192, SLAB_CHERRY_TOP: 193, SLAB_BIRCH: 194, SLAB_BIRCH_TOP: 195, STAIR_OAK: 196, STAIR_OAK_270: 199, STAIR_CHERRY: 200, STAIR_BIRCH: 204, STAIR_BIRCH_270: 207, FENCE_OAK: 208, FENCE_BIRCH_LAST: 255, GATE_OAK: 256, GATE_BIRCH_LAST: 279, DOOR_WOOD: 280, DOOR_WOOD_LAST: 375, TRAPDOOR: 376, TRAPDOOR_LAST: 423, CAMPFIRE: 424, GLASS: 425, OBED: 426, OBED_LAST: 441, OCHEST: 442, OCHEST_LAST: 445, OBED_CHERRY: 446, OBED_CHERRY_LAST: 461, OBED_BIRCH: 462, OBED_BIRCH_LAST: 477, OCHEST_CHERRY: 478, OCHEST_CHERRY_LAST: 481, OCHEST_BIRCH: 482, OCHEST_BIRCH_LAST: 485, SAPLING_OAK: 486, SAPLING_CHERRY: 487, SAPLING_BIRCH: 488, COPPER_ORE: 489, IRON_ORE: 490, GOLD_ORE: 491, DIAMOND_ORE: 492, IRON_BLOCK: 493, GOLD_BLOCK: 494, COPPER_BLOCK: 495, DIAMOND_BLOCK: 496, RAW_IRON_BLOCK: 497, RAW_GOLD_BLOCK: 498, RAW_COPPER_BLOCK: 499, MUSHROOM_RED: 500, MUSHROOM_BLUE: 501, COBWEB: 502, FLOWER_DANDELION: 503, FLOWER_POPPY: 504, FLOWER_ORCHID: 505, FLOWER_DAISY: 506 };
var T_MAX = T.FLOWER_DAISY;
var BLOCK_NAMES = { 1: "Areia ocre", 2: "Areia \xFAmida", 3: "Rocha escura", 4: "Gelo fosco", 5: "Lago escuro", 6: "Rocha-m\xE3e", 7: "Lanterna da margem", 8: "Rocha com veio", 9: "Gelo com veio", 10: "Mesa de Trabalho", 11: "Brasa de \xE2mbar", 12: "Laje de rocha", 13: "Mesa de Trabalho", 14: "Mesa de Trabalho", 15: "Mesa de Trabalho", 16: "Laje de rocha", 17: "Laje dupla de rocha", 18: "Marco de Margem", 19: "Marco de Margem", 20: "Marco de Margem", 21: "Marco de Margem", 22: "Painel de Junco", 23: "Painel de Junco", 24: "Veio de Cobre de Duna", 25: "Braseiro de Rocha", 26: "Braseiro de Rocha (aceso)", 27: "Revestimento de Carapa\xE7a", 28: "Veio de \xC2mbar", 29: "Bloco de \xC2mbar Compactado", 30: "Esteira de Junco", 31: "Escada de Junco", 32: "Escada de Junco", 33: "Escada de Junco", 34: "Escada de Junco", 35: "Ba\xFA de Rocha e Junco", 36: "Ba\xFA de Rocha e Junco", 37: "Ba\xFA de Rocha e Junco", 38: "Ba\xFA de Rocha e Junco", 39: "Cama de Junco", 40: "Cama de Junco", 41: "Cama de Junco", 42: "Cama de Junco", 43: "Cama de Junco", 44: "Cama de Junco", 45: "Cama de Junco", 46: "Cama de Junco", 47: "Bloco de Junco", 48: "Laje de Junco", 49: "Laje de Junco", 50: "Degrau de Junco", 51: "Degrau de Junco", 52: "Degrau de Junco", 53: "Degrau de Junco", 54: "Cadeira de Junco", 55: "Cadeira de Junco", 56: "Cadeira de Junco", 57: "Cadeira de Junco" };
for (let id = T.DOOR; id <= T.DOOR_LAST; id++) BLOCK_NAMES[id] = "Porta de Junco";
for (let t = 0; t < 4; t++) {
  BLOCK_NAMES[T.FURNACE + t] = "Fornalha";
  BLOCK_NAMES[T.FURNACE_LIT + t] = "Fornalha acesa";
}
for (let id = T.TORCH; id <= T.TORCH_WALL_270; id++) BLOCK_NAMES[id] = "Tocha";
BLOCK_NAMES[T.CAMPFIRE] = "Fogueira";
BLOCK_NAMES[T.GLASS] = "Vidro";
var WOOD_LABEL = ["Carvalho", "Cerejeira", "B\xE9tula"];
for (let w = 0; w < 3; w++) for (let t = 0; t < 4; t++) BLOCK_NAMES[[T.OCHEST, T.OCHEST_CHERRY, T.OCHEST_BIRCH][w] + t] = w === 0 ? "Ba\xFA de Carvalho" : `Ba\xFA de ${WOOD_LABEL[w]}`;
for (let w = 0; w < 3; w++) for (let b = 0; b < 16; b++) BLOCK_NAMES[[T.OBED, T.OBED_CHERRY, T.OBED_BIRCH][w] + b] = (b < 8 ? "Cama de Palha" : "Cama Branca") + (w === 0 ? "" : ` de ${WOOD_LABEL[w]}`);
BLOCK_NAMES[T.COPPER_ORE] = "Min\xE9rio de Cobre";
BLOCK_NAMES[T.IRON_ORE] = "Min\xE9rio de Ferro";
BLOCK_NAMES[T.GOLD_ORE] = "Min\xE9rio de Ouro";
BLOCK_NAMES[T.DIAMOND_ORE] = "Min\xE9rio de Diamante";
BLOCK_NAMES[T.IRON_BLOCK] = "Bloco de Ferro";
BLOCK_NAMES[T.GOLD_BLOCK] = "Bloco de Ouro";
BLOCK_NAMES[T.COPPER_BLOCK] = "Bloco de Cobre";
BLOCK_NAMES[T.DIAMOND_BLOCK] = "Bloco de Diamante";
BLOCK_NAMES[T.RAW_IRON_BLOCK] = "Bloco de Ferro Bruto";
BLOCK_NAMES[T.RAW_GOLD_BLOCK] = "Bloco de Ouro Bruto";
BLOCK_NAMES[T.RAW_COPPER_BLOCK] = "Bloco de Cobre Bruto";
BLOCK_NAMES[T.COAL_ORE] = "Min\xE9rio de Carv\xE3o";
BLOCK_NAMES[T.COAL_BLOCK] = "Bloco de Carv\xE3o";
BLOCK_NAMES[T.FLOWER_DANDELION] = "Dente-de-le\xE3o";
BLOCK_NAMES[T.FLOWER_POPPY] = "Papoula";
BLOCK_NAMES[T.FLOWER_ORCHID] = "Orqu\xEDdea-azul";
BLOCK_NAMES[T.FLOWER_DAISY] = "Margarida";
BLOCK_NAMES[T.COBWEB] = "Teia";
BLOCK_NAMES[T.MUSHROOM_RED] = "Cogumelo Vermelho";
BLOCK_NAMES[T.MUSHROOM_BLUE] = "Cogumelo Azul";
BLOCK_NAMES[T.SAPLING_OAK] = "Muda de Carvalho";
BLOCK_NAMES[T.SAPLING_CHERRY] = "Muda de Cerejeira";
BLOCK_NAMES[T.SAPLING_BIRCH] = "Muda de B\xE9tula";
BLOCK_NAMES[T.SEAGRASS] = "Erva Marinha";
BLOCK_NAMES[T.SEAGRASS_TALL] = "Erva Marinha Alta";
BLOCK_NAMES[T.SEAGRASS_TALL_TOP] = "Erva Marinha Alta";
BLOCK_NAMES[T.KELP] = "Alga";
BLOCK_NAMES[T.KELP_TOP] = "Alga";
BLOCK_NAMES[T.DRIED_KELP_BLOCK] = "Bloco de Alga Seca";
var CORAL_NOMES = ["Tubo", "C\xE9rebro", "Bolha", "Fogo", "Chifre"];
for (let i = 0; i < 10; i++) {
  const nome = CORAL_NOMES[i % 5], morto = i >= 5 ? " Morto" : "";
  BLOCK_NAMES[T.CORAL + i] = `Coral de ${nome}${morto}`;
  BLOCK_NAMES[T.CORAL_FAN + i] = `Gorg\xF4nia de ${nome}${morto}`;
  BLOCK_NAMES[T.CORAL_BLOCK + i] = `Bloco de Coral de ${nome}${morto}`;
}
for (const [i, w] of ["Carvalho", "Cerejeira", "B\xE9tula"].entries()) {
  BLOCK_NAMES[T.SLAB_OAK + 2 * i] = `Laje de ${w}`;
  BLOCK_NAMES[T.SLAB_OAK + 2 * i + 1] = `Laje de ${w}`;
  for (let t = 0; t < 4; t++) BLOCK_NAMES[T.STAIR_OAK + 4 * i + t] = `Degrau de ${w}`;
}
for (const [i, w] of ["Carvalho", "Cerejeira", "B\xE9tula"].entries()) {
  for (let m = 0; m < 16; m++) BLOCK_NAMES[T.FENCE_OAK + 16 * i + m] = `Cerca de ${w}`;
  for (let t = 0; t < 8; t++) BLOCK_NAMES[T.GATE_OAK + 8 * i + t] = `Port\xE3o de ${w}`;
}
for (const [i, w] of ["Carvalho", "Cerejeira", "B\xE9tula"].entries()) {
  for (let b = 0; b < 32; b++) BLOCK_NAMES[T.DOOR_WOOD + 32 * i + b] = `Porta de ${w}`;
  for (let b = 0; b < 16; b++) BLOCK_NAMES[T.TRAPDOOR + 16 * i + b] = `Al\xE7ap\xE3o de ${w}`;
}
BLOCK_NAMES[T.MELON] = "Melancia";
BLOCK_NAMES[T.PUMPKIN] = "Ab\xF3bora";
Object.assign(BLOCK_NAMES, { 90: "Terra com Grama", 91: "Terra", 92: "Pedregulho", 93: "Areia da Praia", 94: "Tora de Carvalho", 95: "Folhas de Carvalho", 96: "Tora de Cerejeira", 97: "Folhas de Cerejeira", 98: "Tora de B\xE9tula", 99: "Folhas de B\xE9tula" });
Object.assign(BLOCK_NAMES, { 100: "T\xE1buas de Carvalho", 101: "T\xE1buas de Cerejeira", 102: "T\xE1buas de B\xE9tula", 103: "Mesa de Carpintaria", 104: "Mesa de Carpintaria", 105: "Mesa de Carpintaria", 106: "Mesa de Carpintaria" });
var isCarpentry = (id) => id >= T.CARPENTRY && id <= T.CARPENTRY_270;
var isFurnace = (id) => id >= T.FURNACE && id <= T.FURNACE_LIT_270;
var isFurnaceLit = (id) => id >= T.FURNACE_LIT && id <= T.FURNACE_LIT_270;
var furnaceTurn = (id) => isFurnace(id) ? (id - T.FURNACE) % 4 : 0;
var furnaceId = (turn, lit) => (lit ? T.FURNACE_LIT : T.FURNACE) + (turn % 4 + 4) % 4;
var isSapling = (id) => id >= T.SAPLING_OAK && id <= T.SAPLING_BIRCH;
var saplingSoil = (id) => id === T.GRASS || id === T.DIRT;
var isMushroom = (id) => id === T.MUSHROOM_RED || id === T.MUSHROOM_BLUE;
var mushroomSoil = (id) => blocksLight(id);
var isCobweb = (id) => id === T.COBWEB;
var FLOWER_KINDS = ["florDenteDeLeao", "florPapoula", "florOrquidea", "florMargarida"];
var isFlower = (id) => id >= T.FLOWER_DANDELION && id <= T.FLOWER_DAISY;
var flowerSoil = (id) => id === T.GRASS || id === T.DIRT;
var isSmallPlant = (id) => isSapling(id) || isMushroom(id) || isFlower(id);
var isTorch = (id) => id >= T.TORCH && id <= T.TORCH_WALL_270;
var isCampfire = (id) => id === T.CAMPFIRE;
var isGlass = (id) => id === T.GLASS;
var CAMPFIRE_LIGHT = 15;
var isWallTorch = (id) => id >= T.TORCH_WALL && id <= T.TORCH_WALL_270;
var wallTorchTurn = (id) => isWallTorch(id) ? id - T.TORCH_WALL : 0;
var wallTorchId = (turn) => T.TORCH_WALL + (turn % 4 + 4) % 4;
var TORCH_LIGHT = 14;
var carpentryId = (turn) => T.CARPENTRY + (turn % 4 + 4) % 4;
var carpentryTurnFacing = (yaw) => (Math.round(yaw / (Math.PI / 2)) % 4 + 4) % 4;
var isCraftingTable = (id) => isWorkbench(id) || isCarpentry(id);
Object.assign(BLOCK_NAMES, { 107: "Pedra Lisa", 108: "Tijolo de Pedra", 109: "Laje de Pedra", 110: "Laje de Pedra", 111: "Degrau de Pedra", 112: "Degrau de Pedra", 113: "Degrau de Pedra", 114: "Degrau de Pedra" });
for (let m = 0; m < 16; m++) BLOCK_NAMES[115 + m] = "Mureta de Pedra";
Object.assign(BLOCK_NAMES, { 131: "Terra Arada Seca", 132: "Terra Arada \xDAmida", 133: "Caminho de Terra", 134: "Terra Inf\xE9rtil", 135: "Bloco de Argila", 136: "Bloco de Tijolos" });
var isLeaves = (id) => id === T.LEAVES_OAK || id === T.LEAVES_CHERRY || id === T.LEAVES_BIRCH;
var isLog = (id) => id === T.LOG_OAK || id === T.LOG_CHERRY || id === T.LOG_BIRCH;
var isWaterPlant = (id) => id >= T.SEAGRASS && id <= T.KELP_TOP || isCoralPlant(id) || isCoralFan(id);
var CORAL_FAMILIES = ["tubo", "cerebro", "bolha", "fogo", "chifre"];
var isCoralPlant = (id) => id >= T.CORAL && id < T.CORAL + 10;
var isCoralFan = (id) => id >= T.CORAL_FAN && id < T.CORAL_FAN + 10;
var isCoralBlock = (id) => id >= T.CORAL_BLOCK && id < T.CORAL_BLOCK + 10;
var isCoral = (id) => isCoralPlant(id) || isCoralFan(id) || isCoralBlock(id);
var coralBase = (id) => isCoralPlant(id) ? T.CORAL : isCoralFan(id) ? T.CORAL_FAN : T.CORAL_BLOCK;
var isCoralLive = (id) => isCoral(id) && id - coralBase(id) < 5;
var deadCoral = (id) => isCoralLive(id) ? id + 5 : id;
var isLiquidCell = (id) => id === T.LAKE || isWaterPlant(id);
var isSolid = (id) => id !== T.AIR && id !== T.LAKE && !isWaterPlant(id) && id !== T.LANTERN && !isMarco(id) && id !== T.MAT && !isLadder(id) && !isTorch(id) && !isCampfire(id) && !isSmallPlant(id) && !isCobweb(id) && !isGateOpen(id);
var isTarget = (id) => isSolid(id) || isWaterPlant(id) || id === T.LANTERN || isMarco(id) || id === T.MAT || isLadder(id) || isTorch(id) || isCampfire(id) || isSmallPlant(id) || isCobweb(id) || isGateOpen(id);
var blocksLight = (id) => isFull(id) && !isLeaves(id) && !isGlass(id);
var isOccupied = isTarget;
var blockHeight = (id) => blockSpan(id)[1];
var isWoodSlab = (id) => id >= T.SLAB_OAK && id <= T.SLAB_BIRCH_TOP;
var woodOf = (id) => isWoodSlab(id) ? id - T.SLAB_OAK >> 1 : id >= T.STAIR_OAK && id <= T.STAIR_BIRCH_270 ? id - T.STAIR_OAK >> 2 : isFence(id) ? id - T.FENCE_OAK >> 4 : isGate(id) ? id - T.GATE_OAK >> 3 : isDoor(id) && doorFamily(id) > 0 ? doorFamily(id) - 1 : isTrapdoor(id) ? id - T.TRAPDOOR >> 4 : -1;
var isSlab = (id) => id === T.SLAB || id === T.SLAB_TOP || id === T.REED_SLAB || id === T.REED_SLAB_TOP || id === T.STONE_SLAB || id === T.STONE_SLAB_TOP || isWoodSlab(id);
var isSlabBottom = (id) => id === T.SLAB || id === T.REED_SLAB || id === T.STONE_SLAB || isWoodSlab(id) && (id - T.SLAB_OAK & 1) === 0;
function blockSpan(id) {
  if (isWall(id)) return [0, WALL_HEIGHT];
  if (isStair(id) || isChair(id) || isDoor(id) || isTrapdoor(id) || isFence(id) || isGate(id) && !isGateOpen(id)) return [0, 1];
  if (isBrazier(id)) return [0, BRAZIER_HEIGHT];
  if (isChest(id)) return [0, chestHeightOf(id)];
  if (isBed(id)) return [0, BED_HEIGHT];
  if (isPanel(id)) return [0, PANEL_HEIGHT];
  if (isSlab(id)) return isSlabBottom(id) ? [0, 0.5] : [0.5, 1];
  return isSolid(id) ? [0, 1] : [0, 0];
}
var isFull = (id) => isSolid(id) && !isSlab(id) && !isPanel(id) && !isChest(id) && !isBed(id) && !isBrazier(id) && !isStair(id) && !isChair(id) && !isDoor(id) && !isTrapdoor(id) && !isWall(id) && !isFence(id) && !isGate(id);
var isVein = (id) => id === T.VEIN_ROCK || id === T.VEIN_FROST;
var isReedStair = (id) => id >= T.REED_STAIR && id <= T.REED_STAIR_270;
var isStoneStair = (id) => id >= T.STONE_STAIR && id <= T.STONE_STAIR_270;
var isWoodStair = (id) => id >= T.STAIR_OAK && id <= T.STAIR_BIRCH_270;
var isStair = (id) => isReedStair(id) || isStoneStair(id) || isWoodStair(id);
var isChair = (id) => id >= T.REED_CHAIR && id <= T.REED_CHAIR_270;
var stairTurn = (id) => isReedStair(id) ? id - T.REED_STAIR : isStoneStair(id) ? id - T.STONE_STAIR : isWoodStair(id) ? id - T.STAIR_OAK & 3 : 0;
var chairTurn = (id) => isChair(id) ? id - T.REED_CHAIR : 0;
var stairId = (turn, stone = false) => (stone ? T.STONE_STAIR : T.REED_STAIR) + (turn % 4 + 4) % 4;
var woodStairId = (wood, turn) => T.STAIR_OAK + wood * 4 + (turn % 4 + 4) % 4;
var chairId = (turn) => T.REED_CHAIR + (turn % 4 + 4) % 4;
var isFence = (id) => id >= T.FENCE_OAK && id <= T.FENCE_BIRCH_LAST;
var fenceId = (wood, mask) => T.FENCE_OAK + wood * 16 + (mask & 15);
var isGate = (id) => id >= T.GATE_OAK && id <= T.GATE_BIRCH_LAST;
var gateTurn = (id) => isGate(id) ? id - T.GATE_OAK & 3 : 0;
var isGateOpen = (id) => isGate(id) && (id - T.GATE_OAK & 4) !== 0;
var gateId = (wood, turn, open2) => T.GATE_OAK + wood * 8 + (open2 ? 4 : 0) + (turn % 4 + 4) % 4;
var isOpenable = (id) => isDoor(id) || isGate(id) || isTrapdoor(id);
var gateAxisX = (id) => (gateTurn(id) & 1) === 0;
function fenceConnects(id, bit) {
  if (isFence(id)) return true;
  if (isGate(id)) return gateAxisX(id) ? bit === WALL_E || bit === WALL_W : bit === WALL_N || bit === WALL_S;
  return isFull(id) && !isLeaves(id);
}
function fenceMaskFor(get, x, y, z) {
  return (fenceConnects(get(x, y, z - 1), WALL_S) ? WALL_N : 0) | (fenceConnects(get(x + 1, y, z), WALL_W) ? WALL_E : 0) | (fenceConnects(get(x, y, z + 1), WALL_N) ? WALL_S : 0) | (fenceConnects(get(x - 1, y, z), WALL_E) ? WALL_W : 0);
}
function fenceBoxes(mask) {
  const out = [[0.375, 0, 0.375, 0.625, 1, 0.625]];
  if (mask & WALL_N) out.push([0.375, 0, 0, 0.625, 1, 0.375]);
  if (mask & WALL_E) out.push([0.625, 0, 0.375, 1, 1, 0.625]);
  if (mask & WALL_S) out.push([0.375, 0, 0.625, 0.625, 1, 1]);
  if (mask & WALL_W) out.push([0, 0, 0.375, 0.375, 1, 0.625]);
  return out;
}
function gateBoxes(turn, open2) {
  const base = open2 ? [[0, 0, 0.4375, 0.125, 1, 1], [0.875, 0, 0.4375, 1, 1, 1]] : [[0, 0, 0.375, 1, 1, 0.625]];
  return base.map((b) => rotateBox(b, turn));
}
function tallBoxes(belowId) {
  if (!isFence(belowId) && !(isGate(belowId) && !isGateOpen(belowId))) return null;
  const bb = blockBoxes(belowId);
  return bb ? bb.map((b) => [b[0], 0, b[2], b[3], 0.5, b[5]]) : null;
}
var WALL_N = 1;
var WALL_E = 2;
var WALL_S = 4;
var WALL_W = 8;
var WALL_HEIGHT = 0.75;
var isWall = (id) => id >= T.STONE_WALL && id <= T.STONE_WALL_LAST;
var wallMask = (id) => isWall(id) ? id - T.STONE_WALL : 0;
var wallId = (mask) => T.STONE_WALL + (mask & 15);
var wallConnects = (id) => isWall(id) || isFull(id);
function wallMaskFor(get, x, y, z) {
  return (wallConnects(get(x, y, z - 1)) ? WALL_N : 0) | (wallConnects(get(x + 1, y, z)) ? WALL_E : 0) | (wallConnects(get(x, y, z + 1)) ? WALL_S : 0) | (wallConnects(get(x - 1, y, z)) ? WALL_W : 0);
}
function wallBoxes(mask) {
  const h = WALL_HEIGHT, out = [[0.25, 0, 0.25, 0.75, h, 0.75]];
  if (mask & WALL_N) out.push([0.25, 0, 0, 0.75, h, 0.25]);
  if (mask & WALL_E) out.push([0.75, 0, 0.25, 1, h, 0.75]);
  if (mask & WALL_S) out.push([0.25, 0, 0.75, 0.75, h, 1]);
  if (mask & WALL_W) out.push([0, 0, 0.25, 0.25, h, 0.75]);
  return out;
}
var STAIR_BASE = [[0, 0, 0, 1, 0.5, 1], [0, 0.5, 0, 1, 1, 0.5]];
var CHAIR_BASE = [[0.1, 0, 0.1, 0.9, 0.5, 0.9], [0.1, 0.5, 0.1, 0.9, 1, 0.22]];
function rotateBox(b, turn) {
  let [x0, y0, z0, x1, y1, z1] = b;
  for (let i = 0; i < (turn % 4 + 4) % 4; i++) {
    const nx0 = z0, nx1 = z1, nz0 = 1 - x1, nz1 = 1 - x0;
    x0 = Math.min(nx0, nx1);
    x1 = Math.max(nx0, nx1);
    z0 = nz0;
    z1 = nz1;
  }
  return [x0, y0, z0, x1, y1, z1];
}
var DOOR_THICK = 0.1875;
var doorBits = (id) => id >= T.DOOR && id <= T.DOOR_LAST ? id - T.DOOR : id >= T.DOOR_WOOD && id <= T.DOOR_WOOD_LAST ? id - T.DOOR_WOOD & 31 : -1;
var isDoor = (id) => doorBits(id) >= 0;
var doorFamily = (id) => id >= T.DOOR_WOOD && id <= T.DOOR_WOOD_LAST ? 1 + (id - T.DOOR_WOOD >> 5) : 0;
var isDoorUpper = (id) => isDoor(id) && (doorBits(id) & 16) !== 0;
var doorTurn = (id) => isDoor(id) ? doorBits(id) & 3 : 0;
var isDoorOpen = (id) => isDoor(id) && (doorBits(id) & 4) !== 0;
var isDoorHingeRight = (id) => isDoor(id) && (doorBits(id) & 8) !== 0;
var doorId = (turn, hingeRight, open2, upper, family = 0) => (family === 0 ? T.DOOR : T.DOOR_WOOD + (family - 1) * 32) + (turn % 4 + 4) % 4 + (open2 ? 4 : 0) + (hingeRight ? 8 : 0) + (upper ? 16 : 0);
var doorToggled = (id) => isDoor(id) ? isDoorOpen(id) ? id - 4 : id + 4 : id;
var isTrapdoor = (id) => id >= T.TRAPDOOR && id <= T.TRAPDOOR_LAST;
var trapdoorTurn = (id) => isTrapdoor(id) ? id - T.TRAPDOOR & 3 : 0;
var isTrapdoorOpen = (id) => isTrapdoor(id) && (id - T.TRAPDOOR & 4) !== 0;
var isTrapdoorTop = (id) => isTrapdoor(id) && (id - T.TRAPDOOR & 8) !== 0;
var trapdoorId = (wood, turn, open2, top) => T.TRAPDOOR + wood * 16 + (turn % 4 + 4) % 4 + (open2 ? 4 : 0) + (top ? 8 : 0);
var trapdoorToggled = (id) => isTrapdoor(id) ? isTrapdoorOpen(id) ? id - 4 : id + 4 : id;
function trapdoorBoxes(turn, open2, top) {
  const t = DOOR_THICK, b = open2 ? [0, 0, 0, 1, 1, t] : top ? [0, 1 - t, 0, 1, 1, 1] : [0, 0, 0, 1, t, 1];
  return [rotateBox(b, turn)];
}
var doorRight = (turn) => {
  const [fx, fz] = ladderFacing(turn);
  return [fz === 0 ? 0 : fz, fx === 0 ? 0 : -fx];
};
function doorBox(hingeRight, open2) {
  if (!open2) return [0, 0, 1 - DOOR_THICK, 1, 1, 1];
  return hingeRight ? [1 - DOOR_THICK, 0, 0, 1, 1, 1] : [0, 0, 0, DOOR_THICK, 1, 1];
}
var BOXES = /* @__PURE__ */ new Map();
for (let fam = 0; fam < 4; fam++) for (let t = 0; t < 4; t++) for (const hr of [false, true]) for (const op of [false, true]) for (const up of [false, true]) BOXES.set(doorId(t, hr, op, up, fam), [rotateBox(doorBox(hr, op), t)]);
for (let w = 0; w < 3; w++) for (let t = 0; t < 4; t++) for (const op of [false, true]) for (const top of [false, true]) BOXES.set(trapdoorId(w, t, op, top), trapdoorBoxes(t, op, top));
for (let m = 0; m < 16; m++) BOXES.set(T.STONE_WALL + m, wallBoxes(m));
for (let w = 0; w < 3; w++) {
  for (let m = 0; m < 16; m++) BOXES.set(fenceId(w, m), fenceBoxes(m));
  for (let t = 0; t < 4; t++) for (const op of [false, true]) BOXES.set(gateId(w, t, op), gateBoxes(t, op));
}
for (let t = 0; t < 4; t++) {
  BOXES.set(T.REED_STAIR + t, STAIR_BASE.map((b) => rotateBox(b, t)));
  BOXES.set(T.STONE_STAIR + t, STAIR_BASE.map((b) => rotateBox(b, t)));
  for (let w = 0; w < 3; w++) BOXES.set(woodStairId(w, t), STAIR_BASE.map((b) => rotateBox(b, t)));
  BOXES.set(T.REED_CHAIR + t, CHAIR_BASE.map((b) => rotateBox(b, t)));
}
var blockBoxes = (id) => BOXES.get(id) ?? null;
var isBrazier = (id) => id === T.BRAZIER || id === T.BRAZIER_LIT;
var BRAZIER_HEIGHT = 0.774;
var BRAZIER_LIGHT = 13;
var lightLevelOf = (id) => id === T.LANTERN ? 15 : isCampfire(id) ? CAMPFIRE_LIGHT : isTorch(id) ? TORCH_LIGHT : id === T.BRAZIER_LIT || isFurnaceLit(id) ? BRAZIER_LIGHT : 0;
var isCopperVein = (id) => id === T.VEIN_COPPER;
var isAmberVein = (id) => id === T.EMBER_VEIN;
var isPickVein = (id) => id === T.VEIN_COPPER || id === T.EMBER_VEIN;
var WORKBENCH_IDS = [T.WORKBENCH, T.WORKBENCH_90, T.WORKBENCH_180, T.WORKBENCH_270];
var isWorkbench = (id) => id === T.WORKBENCH || id >= T.WORKBENCH_90 && id <= T.WORKBENCH_270;
var workbenchTurn = (id) => id === T.WORKBENCH ? 0 : id >= T.WORKBENCH_90 && id <= T.WORKBENCH_270 ? id - T.WORKBENCH_90 + 1 : 0;
var workbenchId = (turn) => WORKBENCH_IDS[(turn % 4 + 4) % 4];
var workbenchTurnFacing = (yaw) => (Math.round((yaw + Math.PI) / (Math.PI / 2)) % 4 + 4) % 4;
var MARCO_IDS = [T.MARCO, T.MARCO_90, T.MARCO_180, T.MARCO_270];
var isMarco = (id) => id >= T.MARCO && id <= T.MARCO_270;
var marcoTurn = (id) => isMarco(id) ? id - T.MARCO : 0;
var marcoId = (turn) => MARCO_IDS[(turn % 4 + 4) % 4];
var marcoTurnFacing = (yaw) => (Math.round(yaw / (Math.PI / 2)) % 4 + 4) % 4;
var isPanel = (id) => id === T.PAINEL || id === T.PAINEL_Z;
var PANEL_HEIGHT = 0.944;
var panelIdFacing = (yaw) => Math.abs(Math.cos(yaw)) >= Math.abs(Math.sin(yaw)) ? T.PAINEL : T.PAINEL_Z;
var isCollectBlock = (id) => id === T.LANTERN || isWaterPlant(id) || isMarco(id) || isPanel(id) || id === T.MAT || isLadder(id) || isSmallPlant(id);
var isMat = (id) => id === T.MAT;
var isLadder = (id) => id >= T.LADDER && id <= T.LADDER_270;
var ladderTurn = (id) => isLadder(id) ? id - T.LADDER : 0;
var ladderId = (turn) => T.LADDER + (turn % 4 + 4) % 4;
var ladderFacing = (turn) => [[0, 1], [1, 0], [0, -1], [-1, 0]][(turn % 4 + 4) % 4];
var ladderTurnOf = (nx, nz) => nz > 0 ? 0 : nx > 0 ? 1 : nz < 0 ? 2 : nx < 0 ? 3 : 0;
var CHEST_HEIGHT = 0.7305;
var isOrvalisChest = (id) => id >= T.OCHEST && id <= T.OCHEST_LAST || id >= T.OCHEST_CHERRY && id <= T.OCHEST_BIRCH_LAST;
var OCHEST_BASES = [T.OCHEST, T.OCHEST_CHERRY, T.OCHEST_BIRCH];
var chestWood = (id) => !isOrvalisChest(id) ? -1 : id >= T.OCHEST_BIRCH ? 2 : id >= T.OCHEST_CHERRY ? 1 : 0;
var ORVALIS_CHEST_HEIGHT = 1;
var chestHeightOf = (id) => isOrvalisChest(id) ? ORVALIS_CHEST_HEIGHT : CHEST_HEIGHT;
var isChest = (id) => id >= T.CHEST && id <= T.CHEST_270 || isOrvalisChest(id);
var chestTurn = (id) => isOrvalisChest(id) ? id - OCHEST_BASES[chestWood(id)] : id >= T.CHEST && id <= T.CHEST_270 ? id - T.CHEST : 0;
var chestId = (turn) => T.CHEST + (turn % 4 + 4) % 4;
var orvalisChestId = (turn, wood = 0) => OCHEST_BASES[wood] + (turn % 4 + 4) % 4;
var chestTurnFacing = (yaw) => (Math.round(yaw / (Math.PI / 2)) % 4 + 4) % 4;
var BED_HEIGHT = 0.4527;
var isOrvalisBed = (id) => id >= T.OBED && id <= T.OBED_LAST || id >= T.OBED_CHERRY && id <= T.OBED_BIRCH_LAST;
var OBED_BASES = [T.OBED, T.OBED_CHERRY, T.OBED_BIRCH];
var bedWood = (id) => !isOrvalisBed(id) ? -1 : id >= T.OBED_BIRCH ? 2 : id >= T.OBED_CHERRY ? 1 : 0;
var bedOff = (id) => id - OBED_BASES[bedWood(id)];
var isBedFoot = (id) => id >= T.BED && id <= T.BED_270 || isOrvalisBed(id) && (bedOff(id) & 4) === 0;
var isBedHead = (id) => id >= T.BED_HEAD && id <= T.BED_HEAD_270 || isOrvalisBed(id) && (bedOff(id) & 4) !== 0;
var isBed = (id) => id >= T.BED && id <= T.BED_HEAD_270 || isOrvalisBed(id);
var bedTurn = (id) => isOrvalisBed(id) ? bedOff(id) & 3 : isBedFoot(id) ? id - T.BED : isBedHead(id) ? id - T.BED_HEAD : 0;
var bedColor = (id) => isOrvalisBed(id) ? bedOff(id) >> 3 : -1;
var ORVALIS_BED_KINDS = ["camaPalha", "camaBranca", "camaPalhaCerejeira", "camaBrancaCerejeira", "camaPalhaBetula", "camaBrancaBetula"];
var bedFootId = (turn, color = -1, wood = 0) => (color < 0 ? T.BED : OBED_BASES[wood] + color * 8) + (turn % 4 + 4) % 4;
var bedHeadId = (turn, color = -1, wood = 0) => (color < 0 ? T.BED_HEAD : OBED_BASES[wood] + color * 8 + 4) + (turn % 4 + 4) % 4;
var bedTurnFacing = (yaw) => ((Math.round(yaw / (Math.PI / 2)) + 2) % 4 + 4) % 4;
function bedPartnerOffset(id) {
  const [fx, fz] = ladderFacing(bedTurn(id));
  return isBedFoot(id) ? [fx, fz] : [fx === 0 ? 0 : -fx, fz === 0 ? 0 : -fz];
}
var MURETA_KINDS = ["mureta0", "mureta1", "mureta2", "mureta3", "mureta4", "mureta5", "mureta6", "mureta7", "mureta8", "mureta9", "mureta10", "mureta11", "mureta12", "mureta13", "mureta14", "mureta15"];
var WOOD_STAIR_KINDS = ["degrauCarvalho", "degrauCerejeira", "degrauBetula"];
var FENCE_KINDS = Array.from({ length: 48 }, (_, i) => `cerca${i}`);
var GATE_KINDS = ["portao0", "portao0Aberto", "portao1", "portao1Aberto", "portao2", "portao2Aberto"];
var WOOD_DOOR_KINDS = ["portaCarvalho", "portaCerejeira", "portaBetula"];
var TRAPDOOR_KINDS = ["alcapaoCarvalhoBaixo", "alcapaoCarvalhoCima", "alcapaoCarvalhoAberto", "alcapaoCerejeiraBaixo", "alcapaoCerejeiraCima", "alcapaoCerejeiraAberto", "alcapaoBetulaBaixo", "alcapaoBetulaCima", "alcapaoBetulaAberto"];
var CORAL_KINDS = ["coral0", "coral1", "coral2", "coral3", "coral4", "coral5", "coral6", "coral7", "coral8", "coral9", "coral10", "coral11", "coral12", "coral13", "coral14", "coral15", "coral16", "coral17", "coral18", "coral19"];
function modelOf(id) {
  if (isWorkbench(id)) return { kind: "workbench", turn: workbenchTurn(id) };
  if (isMarco(id)) return { kind: "marco", turn: marcoTurn(id) };
  if (isPanel(id)) return { kind: "painel", turn: id === T.PAINEL ? 0 : 1 };
  if (isLadder(id)) return { kind: "escada", turn: ladderTurn(id) };
  if (isCampfire(id)) return { kind: "fogueira", turn: 0 };
  if (isTorch(id)) return id === T.TORCH ? { kind: "tocha", turn: 0 } : { kind: "tochaParede", turn: wallTorchTurn(id) };
  if (isChest(id)) return { kind: isOrvalisChest(id) ? ["bauO", "bauC", "bauB"][chestWood(id)] : "bau", turn: chestTurn(id) };
  if (isBedFoot(id)) return { kind: isOrvalisBed(id) ? ORVALIS_BED_KINDS[bedWood(id) * 2 + bedColor(id)] : "cama", turn: bedTurn(id) };
  if (isReedStair(id)) return { kind: "degrau", turn: stairTurn(id) };
  if (isWall(id)) return { kind: MURETA_KINDS[wallMask(id)], turn: 0 };
  if (isStoneStair(id)) return { kind: "degrauPedra", turn: stairTurn(id) };
  if (isWoodStair(id)) return { kind: WOOD_STAIR_KINDS[woodOf(id)], turn: stairTurn(id) };
  if (isFence(id)) return { kind: FENCE_KINDS[id - T.FENCE_OAK], turn: 0 };
  if (isGate(id)) return { kind: GATE_KINDS[woodOf(id) * 2 + (isGateOpen(id) ? 1 : 0)], turn: gateTurn(id) };
  if (isTrapdoor(id)) return { kind: TRAPDOOR_KINDS[woodOf(id) * 3 + (isTrapdoorOpen(id) ? 2 : isTrapdoorTop(id) ? 1 : 0)], turn: trapdoorTurn(id) };
  if (isChair(id)) return { kind: "cadeira", turn: chairTurn(id) };
  if (isDoor(id) && !isDoorUpper(id)) return { kind: doorFamily(id) === 0 ? "porta" : WOOD_DOOR_KINDS[doorFamily(id) - 1], turn: doorBits(id) & 15 };
  if (isCoralPlant(id)) return { kind: CORAL_KINDS[id - T.CORAL], turn: 0 };
  if (isCoralFan(id)) return { kind: CORAL_KINDS[10 + id - T.CORAL_FAN], turn: 0 };
  if (isCobweb(id)) return { kind: "teia", turn: 0 };
  if (isFlower(id)) return { kind: FLOWER_KINDS[id - T.FLOWER_DANDELION], turn: 0 };
  if (isMushroom(id)) return { kind: id === T.MUSHROOM_RED ? "cogumeloVermelho" : "cogumeloAzul", turn: 0 };
  if (isSapling(id)) return { kind: ["mudaCarvalho", "mudaCerejeira", "mudaBetula"][id - T.SAPLING_OAK], turn: 0 };
  if (id === T.SEAGRASS) return { kind: "ervaMarinha", turn: 0 };
  if (id === T.SEAGRASS_TALL) return { kind: "ervaAlta", turn: 0 };
  if (id === T.SEAGRASS_TALL_TOP) return { kind: "ervaAltaTopo", turn: 0 };
  if (id === T.KELP) return { kind: "alga", turn: 0 };
  if (id === T.KELP_TOP) return { kind: "algaTopo", turn: 0 };
  if (id === T.BRAZIER) return { kind: "braseiro", turn: 0 };
  if (id === T.BRAZIER_LIT) return { kind: "braseiroAceso", turn: 0 };
  return null;
}
var TILE_NAMES = tiles_default.tiles;
var TILE_INDEX = new Map(TILE_NAMES.map((n, i) => [n, i]));
function tileIndex(name) {
  const i = TILE_INDEX.get(name);
  if (i === void 0) throw new Error(`tile desconhecido: ${name}`);
  return i;
}
var faces3 = (prefix) => [tileIndex(`${prefix}/topo`), tileIndex(`${prefix}/lateral`), tileIndex(`${prefix}/base`)];
var ROCK = faces3("03-rocha-escura");
var BLOCK_TILES = {
  [T.SAND]: faces3("01-areia-ocre"),
  [T.DAMP_SAND]: faces3("02-areia-umida"),
  [T.DARK_ROCK]: ROCK,
  [T.FROST]: faces3("04-gelo-fosco"),
  [T.BEDROCK]: faces3("05-rocha-mae"),
  [T.LAKE]: ROCK,
  // o líquido tem atlas próprio (ADR 0057); este tile só preenche o índice
  [T.VEIN_ROCK]: faces3("06-rocha-com-veio"),
  [T.VEIN_FROST]: faces3("07-gelo-com-veio"),
  [T.VEIN_COPPER]: faces3("08-veio-de-cobre-de-duna"),
  [T.EMBER]: faces3("09-deposito-de-brasa"),
  [T.SLAB]: [tileIndex("11-laje-de-rocha/topo"), tileIndex("11-laje-de-rocha/lateral"), tileIndex("11-laje-de-rocha/topo")],
  // a lateral tem 32 × 16 e usa a metade de cima do tile
  [T.MAT]: [tileIndex("20-esteira-de-junco/topo"), tileIndex("20-esteira-de-junco/lateral"), tileIndex("20-esteira-de-junco/lateral")],
  [T.CARAPACE]: faces3("12-revestimento-de-carapaca"),
  [T.EMBER_VEIN]: faces3("18-veio-de-ambar"),
  [T.EMBER_BLOCK]: faces3("19-bloco-de-ambar-compactado"),
  [T.BRAZIER]: [tileIndex("17-braseiro-de-rocha/topo-apagado"), tileIndex("17-braseiro-de-rocha/lateral-comum"), tileIndex("17-braseiro-de-rocha/lateral-comum")],
  [T.BRAZIER_LIT]: [tileIndex("17-braseiro-de-rocha/topo-aceso"), tileIndex("17-braseiro-de-rocha/lateral-comum"), tileIndex("17-braseiro-de-rocha/lateral-comum")]
};
BLOCK_TILES[T.SLAB_TOP] = BLOCK_TILES[T.SLAB];
var ot = (a, b = a, c = b) => [tileIndex(`orvalis/${a}`), tileIndex(`orvalis/${b}`), tileIndex(`orvalis/${c}`)];
BLOCK_TILES[T.GRASS] = ot("grama-topo", "grama-lateral", "terra");
BLOCK_TILES[T.DIRT] = ot("terra");
BLOCK_TILES[T.STONE] = ot("pedra-topo", "pedra-lateral", "pedra-topo");
BLOCK_TILES[T.BEACH] = ot("areia");
BLOCK_TILES[T.GLASS] = ot("vidro");
BLOCK_TILES[T.LOG_OAK] = ot("tora-carvalho-topo", "tora-carvalho-lateral", "tora-carvalho-topo");
BLOCK_TILES[T.LEAVES_OAK] = ot("folhas-carvalho");
BLOCK_TILES[T.LOG_CHERRY] = ot("tora-cerejeira-topo", "tora-cerejeira-lateral", "tora-cerejeira-topo");
BLOCK_TILES[T.LEAVES_CHERRY] = ot("folhas-cerejeira");
BLOCK_TILES[T.LOG_BIRCH] = ot("tora-betula-topo", "tora-betula-lateral", "tora-betula-topo");
BLOCK_TILES[T.LEAVES_BIRCH] = ot("folhas-betula");
BLOCK_TILES[T.PLANKS_OAK] = ot("tabua-carvalho");
BLOCK_TILES[T.PLANKS_CHERRY] = ot("tabua-cerejeira");
BLOCK_TILES[T.PLANKS_BIRCH] = ot("tabua-betula");
BLOCK_TILES[T.STONE_SMOOTH] = ot("pedra-lisa");
BLOCK_TILES[T.STONE_BRICK] = ot("tijolo-pedra");
BLOCK_TILES[T.STONE_SLAB] = ot("laje-topo", "laje-face", "laje-topo");
BLOCK_TILES[T.STONE_SLAB_TOP] = BLOCK_TILES[T.STONE_SLAB];
for (const [i, w] of ["carvalho", "cerejeira", "betula"].entries()) {
  BLOCK_TILES[T.SLAB_OAK + 2 * i] = ot(`laje-${w}-topo`, `laje-${w}-face`, `laje-${w}-topo`);
  BLOCK_TILES[T.SLAB_OAK + 2 * i + 1] = BLOCK_TILES[T.SLAB_OAK + 2 * i];
}
BLOCK_TILES[T.FARMLAND_DRY] = ot("terra-arada-seca-topo", "terra-arada-seca-lateral", "terra");
BLOCK_TILES[T.FARMLAND_WET] = ot("terra-arada-umida-topo", "terra-arada-umida-lateral", "terra");
BLOCK_TILES[T.PATH] = ot("caminho-topo", "caminho-lateral", "terra");
BLOCK_TILES[T.DIRT_INFERTILE] = ot("terra-infertil");
BLOCK_TILES[T.CLAY_BLOCK] = ot("bloco-argila");
BLOCK_TILES[T.BRICK_BLOCK] = ot("bloco-tijolos");
BLOCK_TILES[T.COAL_ORE] = ot("minerio-carvao");
BLOCK_TILES[T.COAL_BLOCK] = ot("bloco-carvao");
BLOCK_TILES[T.COPPER_ORE] = ot("minerio-cobre");
BLOCK_TILES[T.IRON_ORE] = ot("minerio-ferro");
BLOCK_TILES[T.GOLD_ORE] = ot("minerio-ouro");
BLOCK_TILES[T.DIAMOND_ORE] = ot("minerio-diamante");
BLOCK_TILES[T.IRON_BLOCK] = ot("bloco-ferro");
BLOCK_TILES[T.GOLD_BLOCK] = ot("bloco-ouro");
BLOCK_TILES[T.COPPER_BLOCK] = ot("bloco-cobre");
BLOCK_TILES[T.DIAMOND_BLOCK] = ot("bloco-diamante");
BLOCK_TILES[T.RAW_IRON_BLOCK] = ot("bloco-ferro-bruto");
BLOCK_TILES[T.RAW_GOLD_BLOCK] = ot("bloco-ouro-bruto");
BLOCK_TILES[T.RAW_COPPER_BLOCK] = ot("bloco-cobre-bruto");
BLOCK_TILES[T.DRIED_KELP_BLOCK] = ot("alga-seca", "alga-seca", "alga-seca");
for (let i = 0; i < 10; i++) {
  const t = `coral-bloco-${CORAL_FAMILIES[i % 5]}-${i < 5 ? "vivo" : "morto"}`;
  BLOCK_TILES[T.CORAL_BLOCK + i] = ot(t, t, t);
}
BLOCK_TILES[T.MELON] = ot("melancia-topo", "melancia-lateral", "melancia-topo");
BLOCK_TILES[T.PUMPKIN] = ot("abobora-topo", "abobora-lateral", "abobora-topo");
for (let t = 0; t < 8; t++) BLOCK_TILES[T.FURNACE + t] = ot("fornalha-topo", "fornalha-lateral", "fornalha-topo");
for (let t = 0; t < 4; t++) BLOCK_TILES[T.CARPENTRY + t] = [tileIndex("orvalis/mesa-topo"), tileIndex("orvalis/mesa-lateral"), tileIndex("orvalis/tabua-carvalho")];
BLOCK_TILES[T.REED_BLOCK] = faces3("21-bloco-de-junco");
BLOCK_TILES[T.REED_SLAB] = [tileIndex("22-laje-de-junco/topo"), tileIndex("22-laje-de-junco/lateral"), tileIndex("22-laje-de-junco/topo")];
BLOCK_TILES[T.REED_SLAB_TOP] = BLOCK_TILES[T.REED_SLAB];
var FRONT_FURNACE = tileIndex("orvalis/fornalha-frente-apagada");
var FRONT_FURNACE_LIT = tileIndex("orvalis/fornalha-frente-acesa");
var FRONT_CARPENTRY = tileIndex("orvalis/mesa-frente");
var inRegion = (x, z, r = REGION_LEGACY) => x >= r.min && x < r.max && z >= r.min && z < r.max;
var chunkOf = (v) => Math.floor(v / 16);
var localOf = (v) => v - chunkOf(v) * 16;
var sectionOf = (y) => Math.floor((y - Y_MIN) / SECTION);
var columnIndex = (lx, y, lz) => ((y - Y_MIN) * 16 + lz) * 16 + lx;
var unpackIndex = (i) => ({ lx: i & 15, lz: i >> 4 & 15, y: (i >> 8) + Y_MIN });
var chunkKey = (cx, cz) => `${cx},${cz}`;

// src/titan/physics.ts
var BODY_HALF = 0.3;
var BODY_HEIGHT = 1.8;
var EYE_HEIGHT = 1.62;
var GRAVITY = 32;
var JUMP_SPEED = Math.sqrt(2 * GRAVITY * 1.2522);
var WALK_SPEED = 4.317;
var SPRINT_FACTOR = 1.3;
var SWIM_SPRINT_FACTOR = 0.9;
var COBWEB_SLOW = 0.25;
function inCobweb(v, x, y, z) {
  const cx = Math.floor(x), cz = Math.floor(z);
  return isCobweb(v.get(cx, Math.floor(y + 0.2), cz)) || isCobweb(v.get(cx, Math.floor(y + 0.9), cz));
}
var SWIM_FACTOR = 2.2 / 4.317;
var TERMINAL = 20;
var CLIMB_UP = 2.35;
var CLIMB_SLIDE = 3;
var LADDER_WALK = 0.6;
var EPS = 1e-4;
var KNOCK_DECAY = 2e-3;
var newBody = (x, y, z) => ({ x, y, z, vx: 0, vy: 0, vz: 0, onGround: false, inLiquid: false });
function collides(v, x, y, z) {
  const x0 = Math.floor(x - BODY_HALF + EPS), x1 = Math.floor(x + BODY_HALF - EPS);
  const y0 = Math.floor(y + EPS), y1 = Math.floor(y + BODY_HEIGHT - EPS);
  const z0 = Math.floor(z - BODY_HALF + EPS), z1 = Math.floor(z + BODY_HALF - EPS);
  for (let yy = y0; yy <= y1; yy++) for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) {
    const boxes = v.bodyBoxes(xx, yy, zz);
    if (boxes) {
      for (const b of boxes) if (x - BODY_HALF < xx + b[3] - EPS && x + BODY_HALF > xx + b[0] + EPS && y < yy + b[4] - EPS && y + BODY_HEIGHT > yy + b[1] + EPS && z - BODY_HALF < zz + b[5] - EPS && z + BODY_HALF > zz + b[2] + EPS) return true;
      continue;
    }
    const [lo, hi] = v.bodySpan(xx, yy, zz);
    if (hi <= lo) continue;
    if (lo === 0 && hi === 1) return true;
    if (y < yy + hi - EPS && y + BODY_HEIGHT > yy + lo + EPS) return true;
  }
  return false;
}
var STEP_HEIGHT = 0.6;
var STEP_SMOOTH_RATE = 22;
var AUTO_JUMP_PROBE = 0.35;
var AUTO_JUMP_MIN_INPUT = 0.35;
function landingY(v, x, z, ny, oldY) {
  const x0 = Math.floor(x - BODY_HALF + EPS), x1 = Math.floor(x + BODY_HALF - EPS);
  const z0 = Math.floor(z - BODY_HALF + EPS), z1 = Math.floor(z + BODY_HALF - EPS);
  let best = -Infinity;
  for (let yy = Math.floor(ny + EPS); yy <= Math.floor(oldY + EPS); yy++) for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) {
    const boxes = v.bodyBoxes(xx, yy, zz);
    if (boxes) {
      for (const b of boxes) {
        if (!(x - BODY_HALF < xx + b[3] - EPS && x + BODY_HALF > xx + b[0] + EPS && z - BODY_HALF < zz + b[5] - EPS && z + BODY_HALF > zz + b[2] + EPS)) continue;
        const top = yy + b[4];
        if (top > ny + EPS && top <= oldY + 2 * EPS) best = Math.max(best, top);
      }
      continue;
    }
    const h = v.bodyHeight(xx, yy, zz);
    if (h > 0 && yy + h > ny + EPS && yy + h <= oldY + 2 * EPS) best = Math.max(best, yy + h);
  }
  return best === -Infinity ? Math.floor(ny + EPS) + 1 : best;
}
function ceilingY(v, x, z, ny, oldY) {
  const x0 = Math.floor(x - BODY_HALF + EPS), x1 = Math.floor(x + BODY_HALF - EPS);
  const z0 = Math.floor(z - BODY_HALF + EPS), z1 = Math.floor(z + BODY_HALF - EPS);
  const oldHead = oldY + BODY_HEIGHT;
  let best = Infinity;
  for (let yy = Math.floor(oldHead - 1 + EPS); yy <= Math.floor(ny + BODY_HEIGHT - EPS); yy++) for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) {
    const boxes = v.bodyBoxes(xx, yy, zz);
    if (boxes) {
      for (const b of boxes) {
        if (!(x - BODY_HALF < xx + b[3] - EPS && x + BODY_HALF > xx + b[0] + EPS && z - BODY_HALF < zz + b[5] - EPS && z + BODY_HALF > zz + b[2] + EPS)) continue;
        const cand2 = yy + b[1];
        if (cand2 >= oldHead - 2 * EPS && ny + BODY_HEIGHT > cand2 + EPS && ny < yy + b[4] - EPS) best = Math.min(best, cand2);
      }
      continue;
    }
    const [lo, hi] = v.bodySpan(xx, yy, zz);
    if (hi <= lo) continue;
    const cand = yy + lo;
    if (cand >= oldHead - 2 * EPS && ny + BODY_HEIGHT > cand + EPS && ny < yy + hi - EPS) best = Math.min(best, cand);
  }
  return best === Infinity ? Math.floor(ny + BODY_HEIGHT - EPS) : best;
}
var LEDGE_REACH = 1;
var HOP_TIME = 0.7;
var HOP_PUSH = 1.8;
function waterLedge(v, b, dirX, dirZ) {
  if (!b.inLiquid) return null;
  const ax = Math.abs(dirX), az = Math.abs(dirZ), sx = Math.sign(dirX), sz = Math.sign(dirZ);
  const order = ax > 0.2 || az > 0.2 ? ax >= az ? [[sx, 0], [0, sz]] : [[0, sz], [sx, 0]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const reach = BODY_HALF + 0.15;
  for (const [dx, dz] of order) {
    if (!dx && !dz) continue;
    const cx = Math.floor(b.x + dx * reach), cz = Math.floor(b.z + dz * reach);
    if (cx === Math.floor(b.x) && cz === Math.floor(b.z)) continue;
    let best = null;
    const cellTop = Math.floor(b.y + 0.2) + 1;
    for (let yy = Math.floor(b.y + EPS); yy <= cellTop + LEDGE_REACH; yy++) {
      const id = v.get(cx, yy, cz), h = v.bodyHeight(cx, yy, cz);
      if (h <= 0 || isLiquidCell(id)) continue;
      const top = yy + h;
      if (top - cellTop > LEDGE_REACH + EPS || top - b.y < 0.05) continue;
      if (collides(v, cx + 0.5, top, cz + 0.5)) continue;
      if (best === null || top > best) best = top;
    }
    if (best !== null) return { dx, dz, ledge: best };
  }
  return null;
}
function stepBody(v, b, input, dt) {
  let left = Math.min(dt, 0.25);
  while (left > 0) {
    const h = Math.min(left, 1 / 40);
    stepOnce(v, b, input, h);
    left -= h;
  }
  if (b.stepSmooth) {
    b.stepSmooth *= Math.exp(-STEP_SMOOTH_RATE * dt);
    if (Math.abs(b.stepSmooth) < 1e-3) b.stepSmooth = 0;
  }
}
function ladderUnder(v, b) {
  const cx = Math.floor(b.x), cz = Math.floor(b.z);
  for (const dy of [0.2, 1, 1.7]) {
    const id = v.get(cx, Math.floor(b.y + dy), cz);
    if (isLadder(id)) return ladderFacing(ladderTurn(id));
  }
  return null;
}
function stepOnce(v, b, input, dt) {
  const feetCell = v.get(Math.floor(b.x), Math.floor(b.y + 0.2), Math.floor(b.z));
  b.inLiquid = isLiquidCell(feetCell);
  const ladder = b.inLiquid ? null : ladderUnder(v, b);
  b.onLadder = !!ladder;
  const speed = WALK_SPEED * (input.speedMult ?? 1) * (b.inLiquid ? SWIM_FACTOR : ladder ? LADDER_WALK : input.sprint ? SPRINT_FACTOR : 1);
  b.vx = input.dirX * speed;
  b.vz = input.dirZ * speed;
  if (b.kx || b.kz) {
    b.vx += b.kx ?? 0;
    b.vz += b.kz ?? 0;
    const k3 = Math.pow(KNOCK_DECAY, dt);
    b.kx = (b.kx ?? 0) * k3;
    b.kz = (b.kz ?? 0) * k3;
    if (Math.hypot(b.kx, b.kz) < 0.05) {
      b.kx = 0;
      b.kz = 0;
    }
  }
  if (b.hop) {
    b.hop.t -= dt;
    if (b.hop.t <= 0 || b.onGround && !b.inLiquid) b.hop = void 0;
    else if (input.dirX * b.hop.dx + input.dirZ * b.hop.dz < 0.3) {
      b.vx = b.hop.dx * HOP_PUSH;
      b.vz = b.hop.dz * HOP_PUSH;
    }
  }
  if (ladder) {
    const into = -(input.dirX * ladder[0] + input.dirZ * ladder[1]);
    b.vy = input.jump || into > 0.3 ? CLIMB_UP : -CLIMB_SLIDE;
  } else if (b.inLiquid && input.sprint && input.pitch !== void 0 && (input.dirX !== 0 || input.dirZ !== 0) && !b.hop) {
    const m = Math.min(1, Math.hypot(input.dirX, input.dirZ)), v2 = WALK_SPEED * SWIM_SPRINT_FACTOR * m, cp = Math.cos(input.pitch);
    const k3 = m > 0 ? v2 * cp / m : 0;
    b.vx = input.dirX * k3;
    b.vz = input.dirZ * k3;
    b.vy = Math.sin(input.pitch) * v2;
  } else if (b.inLiquid) {
    b.vy = Math.max(b.vy - GRAVITY * 0.25 * dt, b.hop ? -TERMINAL : -2.5);
    if (input.jump && !b.hop) {
      const l = waterLedge(v, b, input.dirX, input.dirZ);
      if (l) {
        b.vy = Math.sqrt(2 * GRAVITY * (l.ledge - b.y + 0.3));
        b.hop = { dx: l.dx, dz: l.dz, ledge: l.ledge, t: HOP_TIME };
      } else b.vy = 3;
    }
  } else {
    const grounded = b.onGround;
    b.vy = Math.max(b.vy - GRAVITY * dt, -TERMINAL);
    if (input.jump && grounded) b.vy = JUMP_SPEED;
  }
  if (inCobweb(v, b.x, b.y, b.z)) {
    b.vx *= COBWEB_SLOW;
    b.vz *= COBWEB_SLOW;
    b.vy *= b.vy < 0 ? COBWEB_SLOW : 0.5;
  }
  const wasGrounded = b.onGround && !b.inLiquid;
  const blockedX = moveAxis(v, b, "x", b.vx * dt);
  const blockedZ = moveAxis(v, b, "z", b.vz * dt);
  if (wasGrounded && !input.jump && (blockedX && Math.abs(input.dirX) >= AUTO_JUMP_MIN_INPUT || blockedZ && Math.abs(input.dirZ) >= AUTO_JUMP_MIN_INPUT)) {
    const m = Math.hypot(input.dirX, input.dirZ) || 1;
    if (!collides(v, b.x + input.dirX / m * AUTO_JUMP_PROBE, b.y + 1, b.z + input.dirZ / m * AUTO_JUMP_PROBE)) b.vy = JUMP_SPEED;
  }
  b.onGround = false;
  moveAxis(v, b, "y", b.vy * dt);
}
function autoStepUp(v, b, nx, nz) {
  if (collides(v, b.x, b.y + STEP_HEIGHT, b.z) || collides(v, nx, b.y + STEP_HEIGHT, nz)) return 0;
  const top = landingY(v, nx, nz, b.y, b.y + STEP_HEIGHT);
  const up = top - b.y;
  if (up <= 0.01 || up > STEP_HEIGHT + 1e-4 || collides(v, nx, top, nz)) return 0;
  return up;
}
function moveAxis(v, b, axis, d) {
  if (d === 0) return false;
  const nx = axis === "x" ? b.x + d : b.x, ny = axis === "y" ? b.y + d : b.y, nz = axis === "z" ? b.z + d : b.z;
  if (!collides(v, nx, ny, nz)) {
    b.x = nx;
    b.y = ny;
    b.z = nz;
    return false;
  }
  if (axis !== "y" && b.onGround) {
    const up = autoStepUp(v, b, nx, nz);
    if (up > 0) {
      b.x = nx;
      b.z = nz;
      b.y += up;
      b.stepSmooth = (b.stepSmooth ?? 0) - up;
      return false;
    }
  }
  if (axis !== "y") {
    if (collides(v, b.x, b.y, b.z)) {
      b.x = nx;
      b.z = nz;
      return false;
    }
    let lo = 0, hi = d;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (collides(v, axis === "x" ? b.x + mid : b.x, b.y, axis === "z" ? b.z + mid : b.z)) hi = mid;
      else lo = mid;
    }
    if (axis === "x") {
      b.x += lo;
      b.vx = 0;
    } else {
      b.z += lo;
      b.vz = 0;
    }
  } else if (d > 0) {
    b.y = ceilingY(v, b.x, b.z, ny, b.y) - BODY_HEIGHT - EPS;
    b.vy = 0;
  } else {
    b.y = landingY(v, b.x, b.z, ny, b.y);
    b.vy = 0;
    b.onGround = true;
  }
  return true;
}
function canPlaceAt(v, b, x, y, z, items, span2 = [0, 1]) {
  if (!v.editable(x, y, z) || isOccupied(v.get(x, y, z)) || items?.at(x, y, z)) return false;
  const overlap = x + 1 > b.x - BODY_HALF && x < b.x + BODY_HALF && z + 1 > b.z - BODY_HALF && z < b.z + BODY_HALF && y + span2[1] > b.y + EPS && y + span2[0] < b.y + BODY_HEIGHT;
  return !overlap;
}
function safePosition(v, p, fallback) {
  if (![p.x, p.y, p.z].every(Number.isFinite) || p.y < Y_MIN || p.y > Y_MAX - 3) return { x: fallback.x, y: fallback.y, z: fallback.z };
  if (!collides(v, p.x, p.y, p.z)) return p;
  for (let y = Math.ceil(p.y); y <= Y_MAX - 3; y++) if (!collides(v, p.x, y, p.z)) return { x: p.x, y, z: p.z };
  return { x: fallback.x, y: fallback.y, z: fallback.z };
}

// src/titan/critters.ts
var isCritter = (k3) => k3 === "esquilo" || k3 === "gato";
var TAME = { chance: 1 / 3, follow: 12, teleportTries: 8, stay: 2.2, run: 1.6, walk: 1.5, fish: [108] };
var CAT_GIFT = { range: 10, chance: 0.7, table: [{ item: 251, w: 5 }, { item: 91, w: 3 }, { item: 89, w: 2 }] };
function giftFor(roll2) {
  const total = CAT_GIFT.table.reduce((a, g) => a + g.w, 0);
  let r = roll2 * total;
  for (const g of CAT_GIFT.table) {
    r -= g.w;
    if (r < 0) return g.item;
  }
  return CAT_GIFT.table[0].item;
}
var CAT_MAX_PER_OWNER = 4;
var isTamed = (f) => f.kind === "gato" && f.owner !== void 0;
var canTame = (f, item) => !!f && f.kind === "gato" && f.owner === void 0 && !!item && TAME.fish.includes(item);
var canPet = (f, owner) => !!f && isTamed(f) && f.owner === owner;
function tryTame(f, owner, roll2) {
  if (f.kind !== "gato" || f.owner !== void 0) return false;
  if (roll2 >= TAME.chance) return false;
  f.owner = owner;
  f.sit = false;
  f.phase = "wander";
  f.pause = 0;
  return true;
}
var CRITTER = {
  esquilo: { hp: 4, width: 0.4, height: 0.5, walk: 1.2, flee: 3.6, shy: 4, wander: 7 },
  // m/s e m (adaptação; sem Wiki)
  gato: { hp: 10, width: 0.6, height: 0.7, walk: 1.1, flee: 3.6, shy: 7, wander: 7 },
  // vida e caixa da Wiki (Cat); foge a 7 blocos
  panicS: 4,
  // segundos de fuga depois de um golpe
  skyMax: 14
  // floresta: luz do céu no chão ≤ 14 (copa por cima), como a cobra
};
var FAUNA_KINDS_HP = (f) => CRITTER[f.kind].hp;
var WALK_REF = 4.3;
var faunaYaw = (dx, dz) => Math.atan2(-dx, -dz);
var inBox = (b, x, z) => x >= b.x0 && x <= b.x1 + 1 && z >= b.z0 && z <= b.z1 + 1;
var leash = (f, vol) => f.kind === "gato" && f.owner === void 0 ? vol.gen.village ?? null : null;
var clampTo = (b, x, z) => ({ x: Math.min(Math.max(x, b.x0 + 0.5), b.x1 + 0.5), z: Math.min(Math.max(z, b.z0 + 0.5), b.z1 + 0.5) });
function pickGoal(f, vol) {
  const K = CRITTER[f.kind], box = leash(f, vol), k0 = Math.floor(f.clock * 0.37) + 1, y = Math.floor(f.body.y + 0.01);
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = K.wander * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, cx = Math.floor(x), cz = Math.floor(z);
    if (box && !inBox(box, x, z)) continue;
    const below = vol.get(cx, y - 1, cz);
    if (isSolid(below) && !isLiquidCell(below) && vol.get(cx, y, cz) === T.AIR && vol.get(cx, y + 1, cz) === T.AIR) return { x, z };
  }
  return { x: f.body.x, z: f.body.z };
}
function stepCritter(f, vol, dt, env) {
  const K = CRITTER[f.kind], b = f.body, pl = env.player, box = leash(f, vol);
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.love > 0) f.love = Math.max(0, f.love - dt);
  if (f.rest > 0) f.rest = Math.max(0, f.rest - dt);
  if (f.baby) {
    f.grow -= dt;
    if (f.grow <= 0) {
      f.baby = false;
      f.grow = 0;
      f.hp = FAUNA_KINDS_HP(f);
    }
  }
  let dirX = 0, dirZ = 0, speed = 0;
  const walkTo = (tx, tz, mps) => {
    if (box) {
      const c = clampTo(box, tx, tz);
      tx = c.x;
      tz = c.z;
    }
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d < 0.05) return;
    dirX = dx / d;
    dirZ = dz / d;
    speed = mps / WALK_REF;
    f.yaw = faunaYaw(dirX, dirZ);
  };
  if (f.owner !== void 0) {
    if (f.sit) {
      stepBody(vol, b, { dirX: 0, dirZ: 0, jump: false }, dt);
      return { moving: false };
    }
    if (f.love > 0 && (f.goal.x !== b.x || f.goal.z !== b.z) && Math.hypot(b.x - f.goal.x, b.z - f.goal.z) > 0.5) walkTo(f.goal.x, f.goal.z, TAME.walk * K.walk);
    else if (pl) {
      const d = Math.hypot(pl.x - b.x, pl.z - b.z);
      if (d > TAME.follow) {
        for (let i = 0; i < TAME.teleportTries; i++) {
          const a = hash2(f.seed, Math.floor(f.clock * 7) + i * 13, 41) * Math.PI * 2, x = Math.floor(pl.x + Math.cos(a) * 2.5), z = Math.floor(pl.z + Math.sin(a) * 2.5), y = findCritterSpot(vol, x, z, pl.y, true);
          if (y !== null) {
            b.x = x + 0.5;
            b.y = y;
            b.z = z + 0.5;
            b.vx = 0;
            b.vy = 0;
            b.vz = 0;
            f.stuck = 0;
            return { moving: false };
          }
        }
      }
      if (d > TAME.stay && Math.abs(b.y - pl.y) < 6) {
        walkTo(pl.x, pl.z, d > 5 ? TAME.run * K.walk * 2 : TAME.walk * K.walk);
        f.stuck += dt;
      } else f.stuck = 0;
    }
    const jump2 = speed > 0 && Math.hypot(b.vx, b.vz) < 0.05 && b.onGround && f.stuck > 1.5;
    stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: jump2 }, dt);
    return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05 };
  }
  if (f.phase === "panic") {
    if (f.t >= CRITTER.panicS) {
      f.home = { x: b.x, z: b.z };
      f.pause = 0.8;
      f.phase = "wander";
      f.t = 0;
    } else walkTo(b.x + (b.x - f.from.x) * 4, b.z + (b.z - f.from.z) * 4, K.flee);
  } else if (pl && Math.hypot(b.x - pl.x, b.z - pl.z) < K.shy && Math.abs(b.y - pl.y) < 3) {
    walkTo(b.x + (b.x - pl.x) * 4, b.z + (b.z - pl.z) * 4, K.flee);
    f.home = { x: b.x, z: b.z };
    f.pause = 0;
  } else if (f.pause > 0) {
    f.pause -= dt;
    f.stuck = 0;
  } else if (Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.4 || f.stuck > 5) {
    f.pause = 1.5 + 3 * hash2(f.seed, Math.floor(f.clock), 5);
    f.goal = pickGoal(f, vol);
    f.stuck = 0;
  } else {
    walkTo(f.goal.x, f.goal.z, K.walk);
    f.stuck += dt;
  }
  const jump = speed > 0 && Math.hypot(b.vx, b.vz) < 0.05 && b.onGround && f.stuck > 1.5;
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump }, dt);
  return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05 };
}
function findCritterSpot(vol, x, z, y0, anySky) {
  for (let y = Math.floor(y0) + 12; y >= Math.floor(y0) - 12; y--) {
    const below = vol.get(x, y - 1, z);
    if (!isSolid(below) || isLiquidCell(below)) continue;
    if (below !== T.GRASS && !anySky) continue;
    if (vol.get(x, y, z) !== T.AIR || vol.get(x, y + 1, z) !== T.AIR) return null;
    return anySky || vol.skyLight(x, y, z) <= CRITTER.skyMax ? y : null;
  }
  return null;
}

// src/titan/water.ts
var FLOW_RANGE = 7;
var FLOW_STEP_S = 0.25;
var FLOW_MAX_PER_STEP = 24;
var MAX_STEPS = 40;
var FALLING = FLOW_RANGE + 1;
var WATER_SOURCE_CONVERSION = true;
var SOURCES_TO_CONVERT = 2;
var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
var k = (x, y, z) => `${x},${y},${z}`;
var isWashable = (id) => isTorch(id) || isMat(id) || isSmallPlant(id);
var isWater = (v, x, y, z) => v.get(x, y, z) === T.LAKE;
var isSource = (v, x, y, z) => isWater(v, x, y, z) && !v.flow.has(k(x, y, z));
var levelOf = (v, x, y, z) => isSource(v, x, y, z) ? FALLING : v.flow.get(k(x, y, z)) ?? 0;
function open(v, x, y, z) {
  if (!v.editable(x, y, z)) return false;
  const id = v.get(x, y, z);
  return id === T.AIR ? true : id === T.LAKE ? v.flow.has(k(x, y, z)) : isWashable(id);
}
var falls = (v, x, y, z) => open(v, x, y - 1, z);
function supply(v, x, y, z) {
  if (isWater(v, x, y + 1, z)) return FALLING;
  let best = 0;
  for (const [dx, dz] of DIRS) {
    const nx = x + dx, nz = z + dz, lv = levelOf(v, nx, y, nz);
    if (lv > 1 && lv - 1 > best && !falls(v, nx, y, nz)) best = lv - 1;
  }
  return best;
}
function purge(v, x, y, z) {
  const comp = /* @__PURE__ */ new Map(), todo = [[x, y, z]];
  while (todo.length && comp.size < 4e3) {
    const [a, b, c] = todo.pop(), key2 = k(a, b, c);
    if (comp.has(key2) || !v.flow.has(key2) || !isWater(v, a, b, c)) continue;
    comp.set(key2, [a, b, c]);
    for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]]) todo.push([a + dx, b + dy, c + dz]);
  }
  const fresh2 = /* @__PURE__ */ new Map(), buckets = Array.from({ length: FALLING + 1 }, () => []);
  const give = (a, b, c, lv) => {
    const key2 = k(a, b, c);
    if (lv > 0 && comp.has(key2) && (fresh2.get(key2) ?? 0) < lv) {
      fresh2.set(key2, lv);
      buckets[lv].push([a, b, c]);
    }
  };
  for (const [a, b, c] of comp.values()) {
    if (isSource(v, a, b + 1, c)) give(a, b, c, FALLING);
    for (const [dx, dz] of DIRS) if (isSource(v, a + dx, b, c + dz) && !falls(v, a + dx, b, c + dz)) give(a, b, c, FALLING - 1);
  }
  for (let lv = FALLING; lv >= 1; lv--) {
    for (let i = 0; i < buckets[lv].length; i++) {
      const [a, b, c] = buckets[lv][i];
      if (fresh2.get(k(a, b, c)) !== lv) continue;
      give(a, b - 1, c, FALLING);
      if (lv > 1 && !falls(v, a, b, c)) for (const [dx, dz] of DIRS) give(a + dx, b, c + dz, lv - 1);
    }
  }
  let any = false;
  for (const [key2, [a, b, c]] of comp) {
    const lv = fresh2.get(key2);
    if (lv === void 0) {
      v.set(a, b, c, T.AIR);
      any = true;
    } else if (lv !== v.flow.get(key2)) {
      v.flow.set(key2, lv);
      v.markSections(a, b, c);
      v.queueWater(a, b, c);
      any = true;
    }
  }
  return any;
}
function evaluate(v, x, y, z, h) {
  const key2 = k(x, y, z), id = v.get(x, y, z);
  if (id === T.LAKE && !v.flow.has(key2)) {
    for (const [dx, dz] of DIRS) v.queueWater(x + dx, y, z + dz);
    v.queueWater(x, y - 1, z);
    return false;
  }
  const crop = id === T.AIR && !!h.crop?.(x, y, z);
  if (!(id === T.LAKE || id === T.AIR || isWashable(id)) || !v.editable(x, y, z)) return false;
  const want = supply(v, x, y, z), cur = v.flow.get(key2) ?? 0;
  if (WATER_SOURCE_CONVERSION && want > 0 && DIRS.filter(([dx, dz]) => isSource(v, x + dx, y, z + dz)).length >= SOURCES_TO_CONVERT && (isSolid(v.get(x, y - 1, z)) || isSource(v, x, y - 1, z))) {
    if (id !== T.LAKE) {
      if (isWashable(id)) h.washed?.(x, y, z, id);
      else if (crop) h.washed?.(x, y, z, 0);
      if (!v.set(x, y, z, T.LAKE)) return false;
    }
    v.flow.delete(key2);
    for (const [dx, dz] of DIRS) v.queueWater(x + dx, y, z + dz);
    v.queueWater(x, y - 1, z);
    return true;
  }
  if (want === cur) return false;
  if (cur > 0 && want < cur && purge(v, x, y, z)) {
    v.queueWater(x, y, z);
    return true;
  }
  if (want === 0) {
    v.set(x, y, z, T.AIR);
    return true;
  }
  if (id !== T.LAKE) {
    if (isWashable(id)) h.washed?.(x, y, z, id);
    else if (crop) h.washed?.(x, y, z, 0);
    if (!v.set(x, y, z, T.LAKE)) return false;
  }
  v.flow.set(key2, want);
  if (id === T.LAKE) v.markSections(x, y, z);
  for (const [dx, dz] of DIRS) v.queueWater(x + dx, y, z + dz);
  v.queueWater(x, y - 1, z);
  return true;
}
function tickWater(v, dt, h = {}) {
  if (!v.waterScanned) {
    v.waterScanned = true;
    for (const [x, y, z] of v.waterSeedsFromEdits()) {
      v.queueWater(x, y, z);
      for (const [dx, dz] of DIRS) v.queueWater(x + dx, y, z + dz);
      v.queueWater(x, y - 1, z);
    }
  }
  if (!v.waterPending.size) {
    v.waterAcc = 0;
    return false;
  }
  v.waterAcc += dt;
  let changed = false;
  for (let step = 0; step < MAX_STEPS && v.waterAcc >= FLOW_STEP_S && v.waterPending.size; step++) {
    v.waterAcc -= FLOW_STEP_S;
    const batch = [...v.waterPending].slice(0, FLOW_MAX_PER_STEP);
    for (const [key2] of batch) v.waterPending.delete(key2);
    for (const [, [x, y, z]] of batch) if (evaluate(v, x, y, z, h)) changed = true;
  }
  return changed;
}

// src/titan/vitals.ts
var MAX_HEALTH = 20;
var MAX_HUNGER = 20;
var MAX_AIR = 15;
var MAX_HEALTH_CAP = 30;
var AIR_RECOVERY_PER_S = MAX_AIR / 2;
var SHIELD_MAX = 10;
var newVitals = () => ({ health: MAX_HEALTH, maxHealth: MAX_HEALTH, hunger: MAX_HUNGER, maxHunger: MAX_HUNGER, saturation: 5, exhaustion: 0, air: MAX_AIR, maxAir: MAX_AIR, regenTimer: 0, starveTimer: 0, drownTimer: 0, shield: SHIELD_MAX, shieldTimer: 0, poison: 0, poisonTimer: 0 });
var isDead = (v) => v.health <= 0;
function eat(v, food) {
  if (v.hunger >= v.maxHunger) return false;
  v.hunger = Math.min(v.maxHunger, v.hunger + food.hunger);
  v.saturation = Math.min(v.hunger, v.saturation + food.saturation);
  return true;
}
function applyPoison(v, seconds) {
  if (seconds > 0) {
    if (v.poison <= 0) v.poisonTimer = 0;
    v.poison = Math.max(v.poison, seconds);
  }
}
function revive(v) {
  Object.assign(v, newVitals());
}
var vitalsToData = (v) => ({ health: v.health, hunger: v.hunger, saturation: v.saturation, air: v.air });
function vitalsFromData(d) {
  const v = newVitals();
  if (!d || typeof d !== "object") return v;
  const o = d;
  const num3 = (x, max, min = 0) => typeof x === "number" && Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : null;
  v.health = num3(o.health, MAX_HEALTH_CAP, 1) ?? v.health;
  v.hunger = num3(o.hunger, MAX_HUNGER) ?? v.hunger;
  v.saturation = Math.min(v.hunger, num3(o.saturation, MAX_HUNGER) ?? v.saturation);
  v.air = num3(o.air, MAX_AIR) ?? v.air;
  return v;
}

// src/titan/progress.ts
var MAX_LEVEL = 30;
var MILESTONE_EVERY = 5;
var POINTS_PER_LEVEL = 1;
var MILESTONE_POINTS = 1;
var pointsAt = (level) => POINTS_PER_LEVEL + (level % MILESTONE_EVERY === 0 ? MILESTONE_POINTS : 0);
var pointsEarned = (level) => {
  let n = 0;
  for (let l = 2; l <= level; l++) n += pointsAt(l);
  return n;
};
var xpToNext = (level) => level >= MAX_LEVEL ? 0 : 40 + 20 * level;
var newHero = () => ({ level: 1, xp: 0, points: 0, attrs: { vigor: 0, forca: 0, destreza: 0 }, stats: { kills: 0, ores: 0, crops: 0, fish: 0, crafts: 0 }, crafted: /* @__PURE__ */ new Set() });
var KILL_XP = {
  grunho: { xp: 24, level: 5 },
  farejador: { xp: 12, level: 3 },
  cobra: { xp: 8, level: 3 },
  aranha: { xp: 5, level: 3 },
  aranhaCaverna: { xp: 5, level: 3 },
  rainha: { xp: 60, level: 8 },
  // rainha: ADR 0251; aranhas: Wiki, 5 de XP (ADR 0249)
  morcego: { xp: 6, level: 2 },
  passaro: { xp: 2, level: 1 },
  salmao: { xp: 2, level: 1 },
  hiena: { xp: 5, level: 3 },
  tubarao: { xp: 40, level: 7 },
  // tubarão: ADR 0255 // hiena = aranha comum (ADR 0255) // salmão: ADR 0255
  porco: { xp: 3, level: 1 },
  vaca: { xp: 3, level: 1 },
  ovelha: { xp: 3, level: 1 },
  galinha: { xp: 2, level: 1 }
};
var ORE_XP = {
  [T.COAL_ORE]: { xp: 3, level: 1 },
  [T.COPPER_ORE]: { xp: 6, level: 4 },
  [T.IRON_ORE]: { xp: 9, level: 8 },
  [T.GOLD_ORE]: { xp: 14, level: 12 },
  [T.DIAMOND_ORE]: { xp: 24, level: 16 }
};
var CROP_XP = { xp: 3, level: 1 };
var FISH_XP = { xp: 4, level: 1 };
var CRAFT_XP = { xp: 5, level: 3 };
var GRACE_LEVELS = 2;
var FALLOFF_PER_LEVEL = 0.15;
var MIN_FACTOR = 0.1;
function scaledXp(r, level) {
  const over = level - (r.level + GRACE_LEVELS);
  const f = over <= 0 ? 1 : Math.max(MIN_FACTOR, 1 - over * FALLOFF_PER_LEVEL);
  return Math.max(1, Math.ceil(r.xp * f));
}
function gainXp(h, amount) {
  const ups = [];
  if (h.level >= MAX_LEVEL || !(amount > 0)) return ups;
  h.xp += Math.floor(amount);
  while (h.level < MAX_LEVEL && h.xp >= xpToNext(h.level)) {
    h.xp -= xpToNext(h.level);
    h.level++;
    h.points += pointsAt(h.level);
    ups.push(h.level);
  }
  if (h.level >= MAX_LEVEL) h.xp = 0;
  return ups;
}
function pushFx(s, e) {
  if (s.heroFx.length > 32) s.heroFx.splice(0, s.heroFx.length - 32);
  s.heroFx.push(e);
}
var PROFESSIONS = [
  { stat: "ores", name: "Minera\xE7\xE3o", ranks: [0, 10, 40, 120, 300], titles: ["Garimpeiro", "Minerador", "Escavador", "Mestre das Galerias", "Senhor da Rocha"] },
  { stat: "crops", name: "Colheita", ranks: [0, 10, 40, 120, 300], titles: ["Semeador", "Lavrador", "Agricultor", "Mestre da Horta", "Guardi\xE3o da Safra"] },
  { stat: "fish", name: "Pesca", ranks: [0, 5, 25, 80, 200], titles: ["Pescador de Margem", "Pescador", "Mestre da Vara", "Lobo das \xC1guas", "Lenda da Costa"] },
  { stat: "kills", name: "Combate", ranks: [0, 10, 40, 120, 300], titles: ["Recruta", "Combatente", "Veterano", "Campe\xE3o", "Her\xF3i de Orvalis"] }
];
var professionOf = (stat) => PROFESSIONS.find((p) => p.stat === stat);
function rankIndex(stat, count) {
  const p = professionOf(stat);
  if (!p) return 0;
  let i = 0;
  for (let k3 = 0; k3 < p.ranks.length; k3++) if (count >= p.ranks[k3]) i = k3;
  return i;
}
var titleOf = (stat, count) => professionOf(stat)?.titles[rankIndex(stat, count)] ?? "";
function awardXp(s, r, label, stat) {
  const h = s.hero;
  const before = stat ? rankIndex(stat, h.stats[stat]) : 0;
  if (stat) h.stats[stat]++;
  const title = stat && rankIndex(stat, h.stats[stat]) > before ? titleOf(stat, h.stats[stat]) : null;
  if (title) pushFx(s, { t: "title", label: title });
  if (h.level >= MAX_LEVEL) return 0;
  const amount = scaledXp(r, h.level);
  const ups = gainXp(h, amount);
  pushFx(s, { t: "xp", amount, label });
  for (const level of ups) pushFx(s, { t: "level", level });
  return amount;
}
var awardKill = (s, mob, label) => {
  const r = KILL_XP[mob];
  return r ? awardXp(s, r, label, "kills") : 0;
};
var awardOre = (s, block, label) => {
  const r = ORE_XP[block];
  return r ? awardXp(s, r, label, "ores") : 0;
};
var awardCrop = (s, label) => awardXp(s, CROP_XP, label, "crops");
function awardCraft(s, recipeId, label) {
  if (s.hero.crafted.has(recipeId)) return 0;
  s.hero.crafted.add(recipeId);
  return awardXp(s, CRAFT_XP, label, "crafts");
}
var awardFish = (s, label) => awardXp(s, FISH_XP, label, "fish");
var ATTR_CAP = 10;
var ATTR_BONUS = { vigorHealth: 1, forcaDamage: 0.02, forcaBreak: 0.02, destrezaSpeed: 0.01, destrezaDash: 0.05 };
var PROF_BONUS = { oreBreak: 0.02, cropExtraChance: 0.05, fishWait: 0.03, killDamage: 0.01 };
var bonusOf = (h) => ({
  maxHealth: h.attrs.vigor * ATTR_BONUS.vigorHealth,
  damageMult: (1 + h.attrs.forca * ATTR_BONUS.forcaDamage) * (1 + rankIndex("kills", h.stats.kills) * PROF_BONUS.killDamage),
  breakMult: 1 + h.attrs.forca * ATTR_BONUS.forcaBreak,
  speedMult: 1 + h.attrs.destreza * ATTR_BONUS.destrezaSpeed,
  dashMult: 1 - h.attrs.destreza * ATTR_BONUS.destrezaDash,
  oreBreakMult: 1 + rankIndex("ores", h.stats.ores) * PROF_BONUS.oreBreak,
  cropExtraChance: rankIndex("crops", h.stats.crops) * PROF_BONUS.cropExtraChance,
  fishWaitMult: 1 - rankIndex("fish", h.stats.fish) * PROF_BONUS.fishWait
});
function spendPoint(h, a) {
  if (h.points < 1 || h.attrs[a] >= ATTR_CAP) return false;
  h.points--;
  h.attrs[a]++;
  return true;
}
function applyHeroBonuses(s) {
  s.vitals.maxHealth = MAX_HEALTH + bonusOf(s.hero).maxHealth;
  if (s.vitals.health > s.vitals.maxHealth) s.vitals.health = s.vitals.maxHealth;
}
var heroSignature = (h) => `${h.level}:${h.xp}:${h.points}:${h.attrs.vigor},${h.attrs.forca},${h.attrs.destreza}:${h.stats.kills},${h.stats.ores},${h.stats.crops},${h.stats.fish},${h.stats.crafts}:${h.crafted.size}`;
var heroToData = (h) => ({ lv: h.level, xp: h.xp, pt: h.points, at: [h.attrs.vigor, h.attrs.forca, h.attrs.destreza], st: [h.stats.kills, h.stats.ores, h.stats.crops, h.stats.fish, h.stats.crafts], ...h.crafted.size ? { cr: [...h.crafted].sort() } : {} });
var nat = (x, max) => typeof x === "number" && Number.isFinite(x) ? Math.max(0, Math.min(max, Math.floor(x))) : 0;
function heroFromData(raw) {
  const h = newHero();
  if (!raw || typeof raw !== "object") return h;
  const d = raw;
  h.level = Math.max(1, nat(d.lv, MAX_LEVEL));
  h.xp = h.level >= MAX_LEVEL ? 0 : Math.min(nat(d.xp, 1e9), xpToNext(h.level) - 1);
  const at = Array.isArray(d.at) ? d.at : [], st = Array.isArray(d.st) ? d.st : [];
  h.attrs = { vigor: nat(at[0], ATTR_CAP), forca: nat(at[1], ATTR_CAP), destreza: nat(at[2], ATTR_CAP) };
  const spent = h.attrs.vigor + h.attrs.forca + h.attrs.destreza, earned = pointsEarned(h.level);
  if (spent > earned) h.attrs = { vigor: 0, forca: 0, destreza: 0 };
  h.points = Math.min(nat(d.pt, 1e6), earned - (spent > earned ? 0 : spent));
  h.stats = { kills: nat(st[0], 1e9), ores: nat(st[1], 1e9), crops: nat(st[2], 1e9), fish: nat(st[3], 1e9), crafts: nat(st[4], 1e9) };
  h.crafted = new Set(Array.isArray(d.cr) ? d.cr.filter((x) => typeof x === "string").slice(0, 2e3) : []);
  return h;
}

// src/titan/soil.ts
var HYDRATION_RADIUS = 4;
function isHydrated(v, x, y, z) {
  for (let dy = 0; dy <= 1; dy++)
    for (let dx = -HYDRATION_RADIUS; dx <= HYDRATION_RADIUS; dx++)
      for (let dz = -HYDRATION_RADIUS; dz <= HYDRATION_RADIUS; dz++) if (v.get(x + dx, y + dy, z + dz) === T.LAKE) return true;
  return false;
}
function hoeResult(v, block, x, y, z) {
  if (block === T.GRASS || block === T.DIRT || block === T.PATH) return isHydrated(v, x, y, z) ? T.FARMLAND_WET : T.FARMLAND_DRY;
  if (block === T.DIRT_INFERTILE) return T.DIRT;
  return null;
}
var shovelResult = (block) => block === T.GRASS || block === T.DIRT ? T.PATH : null;

// src/titan/items.ts
var Item = { SAND: 1, DAMP_SAND: 2, DARK_ROCK: 3, FROST: 4, ROCK_SHARD: 5, FROST_SHARD: 6, CAPSULE: 7, LANTERN: 8, WORKBENCH: 9, ICE_LENS: 10, EMBER: 11, GLASS_REED: 12, SLAB: 13, MARCO: 14, PAINEL: 15, NOZ: 16, COPPER_SHARD: 17, COPPER_INGOT: 18, DRY_REED: 19, STONE_PICK: 20, BRAZIER: 21, STONE_DAGGER: 22, COPPER_PICK: 23, COPPER_DAGGER: 24, PLATE: 25, CARAPACE: 26, RAW_MEAT: 27, COOKED_MEAT: 28, EMBER_BLOCK: 29, NOZ_TORRADA: 30, ESTEIRA: 31, ESCADA: 32, BAU: 33, CAMA: 34, BALDE: 35, BALDE_CHEIO: 36, BLOCO_JUNCO: 37, LAJE_JUNCO: 38, DEGRAU_JUNCO: 39, CADEIRA_JUNCO: 40, PORTA_JUNCO: 41, GRASS: 42, DIRT: 43, STONE: 44, BEACH: 45, LOG_OAK: 46, LEAVES_OAK: 47, LOG_CHERRY: 48, LEAVES_CHERRY: 49, LOG_BIRCH: 50, LEAVES_BIRCH: 51, TABUA_CARVALHO: 52, TABUA_CEREJEIRA: 53, TABUA_BETULA: 54, HASTE: 55, MESA_CARPINTARIA: 56, PEDRA_LISA: 57, TIJOLO_PEDRA: 58, LAJE_PEDRA: 59, DEGRAU_PEDRA: 60, MURETA_PEDRA: 61, TERRA_ARADA_SECA: 62, TERRA_ARADA_UMIDA: 63, CAMINHO_TERRA: 64, TERRA_INFERTIL: 65, BLOCO_ARGILA: 66, BLOCO_TIJOLOS: 67, BOLA_ARGILA: 68, TIJOLO: 69, PICARETA_MADEIRA: 70, PICARETA_PEDRA: 71, MACHADO_MADEIRA: 72, MACHADO_PEDRA: 73, PA_MADEIRA: 74, PA_PEDRA: 75, ENXADA_MADEIRA: 76, ENXADA_PEDRA: 77, SEMENTE_TRIGO: 78, TRIGO: 79, CENOURA: 80, BATATA: 81, TOMATE: 82, FORNALHA: 83, CARVAO_VEGETAL: 84, TOCHA: 85, CARVAO: 87, BLOCO_CARVAO: 88, COURO: 89, LA: 90, PENA: 91, PORCO_CRU: 92, PORCO_ASSADO: 93, BOVINA_CRUA: 94, BIFE: 95, CARNEIRO_CRU: 96, CARNEIRO_ASSADO: 97, FRANGO_CRU: 98, FRANGO_ASSADO: 99, BETERRABA: 100, SEMENTE_BETERRABA: 101, SEMENTE_ABOBORA: 102, SEMENTE_MELANCIA: 103, FATIA_MELANCIA: 104, BLOCO_ABOBORA: 105, VARA_PESCA: 106, BACALHAU_CRU: 107, SALMAO_CRU: 108, BAIACU: 109, PEIXE_TROPICAL: 110, BACALHAU_ASSADO: 111, SALMAO_ASSADO: 112, BOIA: 113, LINHA: 114, ERVA_MARINHA: 115, ALGA: 116, ALGA_SECA: 117, BLOCO_ALGA_SECA: 118, CORAL_VIVO: 123, CORAL_MORTO: 128, GORGONIA_VIVA: 133, GORGONIA_MORTA: 138, BLOCO_CORAL_VIVO: 143, BLOCO_CORAL_MORTO: 148, BOTE_CARVALHO: 153, BOTE_BETULA: 154, BOTE_CEREJEIRA: 155, LAJE_CARVALHO: 156, LAJE_CEREJEIRA: 157, LAJE_BETULA: 158, DEGRAU_CARVALHO: 159, DEGRAU_CEREJEIRA: 160, DEGRAU_BETULA: 161, CERCA_CARVALHO: 162, CERCA_CEREJEIRA: 163, CERCA_BETULA: 164, PORTAO_CARVALHO: 165, PORTAO_CEREJEIRA: 166, PORTAO_BETULA: 167, PORTA_CARVALHO: 168, PORTA_CEREJEIRA: 169, PORTA_BETULA: 170, ALCAPAO_CARVALHO: 171, ALCAPAO_CEREJEIRA: 172, ALCAPAO_BETULA: 173, ESPADA_MADEIRA: 174, ESPADA_PEDRA: 175, FOGUEIRA: 176, CLAVA_MADEIRA: 177, VIDRO: 178, CAMA_PALHA: 179, CAMA_BRANCA: 180, BAU_CARVALHO: 181, CAMA_PALHA_CEREJEIRA: 182, CAMA_BRANCA_CEREJEIRA: 183, CAMA_PALHA_BETULA: 184, CAMA_BRANCA_BETULA: 185, BAU_CEREJEIRA: 186, BAU_BETULA: 187, ARCO: 188, FLECHA: 189, BALDE_MADEIRA: 190, BALDE_MADEIRA_CHEIO: 191, BALDE_MADEIRA_LEITE: 192, MACA: 193, MUDA_CARVALHO: 194, MUDA_CEREJEIRA: 195, MUDA_BETULA: 196, COBRE_BRUTO: 197, LINGOTE_COBRE: 198, FERRO_BRUTO: 199, LINGOTE_FERRO: 200, PICARETA_COBRE: 201, MACHADO_COBRE: 202, PA_COBRE: 203, ENXADA_COBRE: 204, ESPADA_COBRE: 205, PICARETA_FERRO: 206, MACHADO_FERRO: 207, PA_FERRO: 208, ENXADA_FERRO: 209, ESPADA_FERRO: 210, OURO_BRUTO: 211, LINGOTE_OURO: 212, DIAMANTE: 213, PICARETA_OURO: 214, MACHADO_OURO: 215, PA_OURO: 216, ENXADA_OURO: 217, ESPADA_OURO: 218, PICARETA_DIAMANTE: 219, MACHADO_DIAMANTE: 220, PA_DIAMANTE: 221, ENXADA_DIAMANTE: 222, ESPADA_DIAMANTE: 223, BLOCO_FERRO: 224, BLOCO_OURO: 225, BLOCO_COBRE: 226, BLOCO_DIAMANTE: 227, BLOCO_FERRO_BRUTO: 228, BLOCO_OURO_BRUTO: 229, BLOCO_COBRE_BRUTO: 230, CAPACETE_COBRE: 231, PEITORAL_COBRE: 232, CALCAS_COBRE: 233, BOTAS_COBRE: 234, CAPACETE_FERRO: 235, PEITORAL_FERRO: 236, CALCAS_FERRO: 237, BOTAS_FERRO: 238, CAPACETE_OURO: 239, PEITORAL_OURO: 240, CALCAS_OURO: 241, BOTAS_OURO: 242, CAPACETE_DIAMANTE: 243, PEITORAL_DIAMANTE: 244, CALCAS_DIAMANTE: 245, BOTAS_DIAMANTE: 246, COGUMELO_VERMELHO: 247, COGUMELO_AZUL: 248, FIO: 251, OLHO_ARANHA: 252, CARNE_HIENA: 254, CARNE_TUBARAO: 255, CARNE_HIENA_ASSADA: 256, CARNE_TUBARAO_ASSADA: 257, DENTE_DE_LEAO: 258, PAPOULA: 259, ORQUIDEA_AZUL: 260, MARGARIDA: 261 };
var ITEM_NAMES = {
  1: "Areia ocre",
  2: "Areia \xFAmida",
  3: "Rocha escura",
  4: "Gelo fosco",
  5: "Fragmento de rocha",
  6: "Fragmento de gelo",
  7: "C\xE1psula de luz",
  8: "Lanterna da margem",
  9: "Mesa de Trabalho",
  10: "Lente de Gelo",
  11: "Brasa de \xE2mbar",
  12: "Junco de vidro",
  13: "Laje de rocha",
  14: "Marco de Margem",
  15: "Painel de Junco",
  16: "Noz de Duna",
  17: "Fragmento de Cobre de Duna",
  18: "Lingote de Cobre de Duna",
  19: "Haste Seca de Junco",
  20: "Picareta de Rocha",
  21: "Braseiro de Rocha",
  22: "Adaga de Rocha",
  23: "Picareta de Cobre",
  24: "Adaga de Cobre",
  25: "Placa de Carapa\xE7a",
  26: "Revestimento de Carapa\xE7a",
  27: "Carne Crua de Farejador",
  28: "Carne Assada de Farejador",
  29: "Bloco de \xC2mbar Compactado",
  30: "Noz Torrada",
  31: "Esteira de Junco",
  32: "Escada de Junco",
  33: "Ba\xFA de Rocha e Junco",
  34: "Cama de Junco",
  35: "Balde de Cobre",
  36: "Balde de Cobre (cheio)",
  37: "Bloco de Junco",
  38: "Laje de Junco",
  39: "Degrau de Junco",
  40: "Cadeira de Junco",
  41: "Porta de Junco"
};
var CORAL_ITEM_BLOCKS = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [123 + i, [T.CORAL, T.CORAL_FAN, T.CORAL_BLOCK][Math.floor(i / 10)] + i % 10]));
var ORVALIS_ITEM_BLOCKS = { ...CORAL_ITEM_BLOCKS, [Item.DENTE_DE_LEAO]: T.FLOWER_DANDELION, [Item.PAPOULA]: T.FLOWER_POPPY, [Item.ORQUIDEA_AZUL]: T.FLOWER_ORCHID, [Item.MARGARIDA]: T.FLOWER_DAISY, [Item.COGUMELO_VERMELHO]: T.MUSHROOM_RED, [Item.COGUMELO_AZUL]: T.MUSHROOM_BLUE, [Item.MUDA_CARVALHO]: T.SAPLING_OAK, [Item.MUDA_CEREJEIRA]: T.SAPLING_CHERRY, [Item.MUDA_BETULA]: T.SAPLING_BIRCH, [Item.GRASS]: T.GRASS, [Item.DIRT]: T.DIRT, [Item.STONE]: T.STONE, [Item.BEACH]: T.BEACH, [Item.LOG_OAK]: T.LOG_OAK, [Item.LEAVES_OAK]: T.LEAVES_OAK, [Item.LOG_CHERRY]: T.LOG_CHERRY, [Item.LEAVES_CHERRY]: T.LEAVES_CHERRY, [Item.LOG_BIRCH]: T.LOG_BIRCH, [Item.LEAVES_BIRCH]: T.LEAVES_BIRCH, [Item.TABUA_CARVALHO]: T.PLANKS_OAK, [Item.TABUA_CEREJEIRA]: T.PLANKS_CHERRY, [Item.TABUA_BETULA]: T.PLANKS_BIRCH, [Item.MESA_CARPINTARIA]: T.CARPENTRY, [Item.PEDRA_LISA]: T.STONE_SMOOTH, [Item.TIJOLO_PEDRA]: T.STONE_BRICK, [Item.LAJE_PEDRA]: T.STONE_SLAB, [Item.TERRA_ARADA_SECA]: T.FARMLAND_DRY, [Item.TERRA_ARADA_UMIDA]: T.FARMLAND_WET, [Item.CAMINHO_TERRA]: T.PATH, [Item.TERRA_INFERTIL]: T.DIRT_INFERTILE, [Item.BLOCO_ARGILA]: T.CLAY_BLOCK, [Item.BLOCO_TIJOLOS]: T.BRICK_BLOCK, [Item.FORNALHA]: T.FURNACE, [Item.TOCHA]: T.TORCH, [Item.FOGUEIRA]: T.CAMPFIRE, [Item.VIDRO]: T.GLASS, [Item.CAMA_PALHA]: T.OBED, [Item.CAMA_BRANCA]: T.OBED + 8, [Item.CAMA_PALHA_CEREJEIRA]: T.OBED_CHERRY, [Item.CAMA_BRANCA_CEREJEIRA]: T.OBED_CHERRY + 8, [Item.CAMA_PALHA_BETULA]: T.OBED_BIRCH, [Item.CAMA_BRANCA_BETULA]: T.OBED_BIRCH + 8, [Item.BAU_CEREJEIRA]: T.OCHEST_CHERRY, [Item.BAU_BETULA]: T.OCHEST_BIRCH, [Item.BLOCO_CARVAO]: T.COAL_BLOCK, [Item.BLOCO_FERRO]: T.IRON_BLOCK, [Item.BLOCO_OURO]: T.GOLD_BLOCK, [Item.BLOCO_COBRE]: T.COPPER_BLOCK, [Item.BLOCO_DIAMANTE]: T.DIAMOND_BLOCK, [Item.BLOCO_FERRO_BRUTO]: T.RAW_IRON_BLOCK, [Item.BLOCO_OURO_BRUTO]: T.RAW_GOLD_BLOCK, [Item.BLOCO_COBRE_BRUTO]: T.RAW_COPPER_BLOCK, [Item.BLOCO_ABOBORA]: T.PUMPKIN, [Item.ERVA_MARINHA]: T.SEAGRASS, [Item.LAJE_CARVALHO]: T.SLAB_OAK, [Item.LAJE_CEREJEIRA]: T.SLAB_CHERRY, [Item.LAJE_BETULA]: T.SLAB_BIRCH, [Item.ALGA]: T.KELP, [Item.BLOCO_ALGA_SECA]: T.DRIED_KELP_BLOCK, [Item.BAU_CARVALHO]: T.OCHEST };
var ORVALIS_BLOCK_ITEMS = { ...Object.fromEntries(Object.entries(ORVALIS_ITEM_BLOCKS).map(([item, block]) => [block, Number(item)])), ...Object.fromEntries(Array.from({ length: 8 }, (_, t) => [T.FURNACE + t, Item.FORNALHA])), ...Object.fromEntries(Array.from({ length: 5 }, (_, t) => [T.TORCH + t, Item.TOCHA])), [T.COAL_ORE]: Item.CARVAO, [T.COPPER_ORE]: Item.COBRE_BRUTO, [T.IRON_ORE]: Item.FERRO_BRUTO, [T.GOLD_ORE]: Item.OURO_BRUTO, [T.DIAMOND_ORE]: Item.DIAMANTE, [T.MELON]: Item.FATIA_MELANCIA, [T.SEAGRASS_TALL]: Item.ERVA_MARINHA, [T.SEAGRASS_TALL_TOP]: Item.ERVA_MARINHA, [T.KELP_TOP]: Item.ALGA };
for (const [item, block] of Object.entries(ORVALIS_ITEM_BLOCKS)) ITEM_NAMES[Number(item)] = BLOCK_NAMES[block];
var ORVALIS_CHEST_ITEMS = [Item.BAU_CARVALHO, Item.BAU_CEREJEIRA, Item.BAU_BETULA];
var ORVALIS_BED_ITEMS = [Item.CAMA_PALHA, Item.CAMA_BRANCA, Item.CAMA_PALHA_CEREJEIRA, Item.CAMA_BRANCA_CEREJEIRA, Item.CAMA_PALHA_BETULA, Item.CAMA_BRANCA_BETULA];
var bedItemOf = (wood, color) => ORVALIS_BED_ITEMS[wood * 2 + color];
Object.assign(ITEM_NAMES, { 70: "Picareta de Madeira", 71: "Picareta de Pedra", 72: "Machado de Madeira", 73: "Machado de Pedra", 74: "P\xE1 de Madeira", 75: "P\xE1 de Pedra", 76: "Enxada de Madeira", 77: "Enxada de Pedra" });
Object.assign(ITEM_NAMES, { 78: "Semente de Trigo", 79: "Trigo", 80: "Cenoura", 81: "Batata", 82: "Tomate" });
Object.assign(ITEM_NAMES, { 89: "Couro", 90: "L\xE3", 91: "Pena", 92: "Carne de Porco Crua", 93: "Carne de Porco Assada", 94: "Carne Bovina Crua", 95: "Bife", 96: "Carneiro Cru", 97: "Carneiro Assado", 98: "Frango Cru", 99: "Frango Assado", 100: "Beterraba", 101: "Semente de Beterraba", 102: "Semente de Ab\xF3bora", 103: "Semente de Melancia", 104: "Fatia de Melancia", 105: "Bloco de Ab\xF3bora", 106: "Vara de Pesca", 107: "Bacalhau Cru", 108: "Salm\xE3o Cru", 109: "Baiacu", 110: "Peixe Tropical", 111: "Bacalhau Assado", 112: "Salm\xE3o Assado", 114: "Linha", 115: "Erva Marinha", 116: "Alga", 117: "Alga Seca", 118: "Bloco de Alga Seca" });
Object.assign(ITEM_NAMES, { 197: "Cobre Bruto", 198: "Lingote de Cobre", 199: "Ferro Bruto", 200: "Lingote de Ferro", 211: "Ouro Bruto", 212: "Lingote de Ouro", 213: "Diamante", 214: "Picareta de Ouro", 215: "Machado de Ouro", 216: "P\xE1 de Ouro", 217: "Enxada de Ouro", 218: "Espada de Ouro", 219: "Picareta de Diamante", 224: "Bloco de Ferro", 225: "Bloco de Ouro", 226: "Bloco de Cobre", 227: "Bloco de Diamante", 228: "Bloco de Ferro Bruto", 229: "Bloco de Ouro Bruto", 230: "Bloco de Cobre Bruto", 231: "Capacete de Cobre", 232: "Peitoral de Cobre", 233: "Cal\xE7as de Cobre", 234: "Botas de Cobre", 235: "Capacete de Ferro", 236: "Peitoral de Ferro", 237: "Cal\xE7as de Ferro", 238: "Botas de Ferro", 239: "Capacete de Ouro", 240: "Peitoral de Ouro", 241: "Cal\xE7as de Ouro", 242: "Botas de Ouro", 243: "Capacete de Diamante", 244: "Peitoral de Diamante", 245: "Cal\xE7as de Diamante", 246: "Botas de Diamante", 220: "Machado de Diamante", 221: "P\xE1 de Diamante", 222: "Enxada de Diamante", 223: "Espada de Diamante", 201: "Picareta de Cobre", 202: "Machado de Cobre", 203: "P\xE1 de Cobre", 204: "Enxada de Cobre", 205: "Espada de Cobre", 206: "Picareta de Ferro", 207: "Machado de Ferro", 208: "P\xE1 de Ferro", 209: "Enxada de Ferro", 210: "Espada de Ferro" });
ITEM_NAMES[Item.CARVAO_VEGETAL] = "Carv\xE3o Vegetal";
ITEM_NAMES[Item.CARVAO] = "Carv\xE3o";
ITEM_NAMES[Item.BOLA_ARGILA] = "Bola de Argila";
ITEM_NAMES[Item.TIJOLO] = "Tijolo";
ITEM_NAMES[Item.MURETA_PEDRA] = "Mureta de Pedra";
Object.assign(ITEM_NAMES, { 153: "Bote de Carvalho", 154: "Bote de B\xE9tula", 155: "Bote de Cerejeira" });
Object.assign(ITEM_NAMES, { 168: "Porta de Carvalho", 169: "Porta de Cerejeira", 170: "Porta de B\xE9tula", 171: "Al\xE7ap\xE3o de Carvalho", 172: "Al\xE7ap\xE3o de Cerejeira", 173: "Al\xE7ap\xE3o de B\xE9tula", 174: "Espada de Madeira", 175: "Espada de Pedra", 176: "Fogueira", 177: "Clava de Madeira", 178: "Vidro", 179: "Cama de Palha", 180: "Cama Branca" });
Object.assign(ITEM_NAMES, { 162: "Cerca de Carvalho", 163: "Cerca de Cerejeira", 164: "Cerca de B\xE9tula", 165: "Port\xE3o de Carvalho", 166: "Port\xE3o de Cerejeira", 167: "Port\xE3o de B\xE9tula" });
Object.assign(ITEM_NAMES, { 159: "Degrau de Carvalho", 160: "Degrau de Cerejeira", 161: "Degrau de B\xE9tula" });
ITEM_NAMES[Item.DEGRAU_PEDRA] = "Degrau de Pedra";
ITEM_NAMES[Item.ARCO] = "Arco de Madeira";
ITEM_NAMES[Item.FLECHA] = "Flecha";
ITEM_NAMES[Item.MUDA_CARVALHO] = "Muda de Carvalho";
ITEM_NAMES[Item.MUDA_CEREJEIRA] = "Muda de Cerejeira";
ITEM_NAMES[Item.MUDA_BETULA] = "Muda de B\xE9tula";
ITEM_NAMES[Item.DENTE_DE_LEAO] = "Dente-de-le\xE3o";
ITEM_NAMES[Item.PAPOULA] = "Papoula";
ITEM_NAMES[Item.ORQUIDEA_AZUL] = "Orqu\xEDdea-azul";
ITEM_NAMES[Item.MARGARIDA] = "Margarida";
ITEM_NAMES[Item.COGUMELO_VERMELHO] = "Cogumelo Vermelho";
ITEM_NAMES[Item.COGUMELO_AZUL] = "Cogumelo Azul";
ITEM_NAMES[Item.FIO] = "Fio";
ITEM_NAMES[Item.OLHO_ARANHA] = "Olho de Aranha";
ITEM_NAMES[Item.CARNE_HIENA] = "Carne de Hiena";
ITEM_NAMES[Item.CARNE_TUBARAO] = "Carne de Tubar\xE3o";
ITEM_NAMES[Item.CARNE_HIENA_ASSADA] = "Carne de Hiena Assada";
ITEM_NAMES[Item.CARNE_TUBARAO_ASSADA] = "Carne de Tubar\xE3o Assada";
ITEM_NAMES[Item.MACA] = "Ma\xE7\xE3";
ITEM_NAMES[Item.BALDE_MADEIRA] = "Balde de Madeira";
ITEM_NAMES[Item.BALDE_MADEIRA_CHEIO] = "Balde de Madeira com \xC1gua";
ITEM_NAMES[Item.BALDE_MADEIRA_LEITE] = "Balde de Madeira com Leite";
ITEM_NAMES[Item.HASTE] = "Haste de Madeira";
var maxStack = (item) => item === Item.CAPSULE || item === Item.LANTERN || item === Item.WORKBENCH || isBucket(item) || isMilkBucket(item) || isTool(item) || item >= Item.CAPACETE_COBRE && item <= Item.BOTAS_DIAMANTE ? 1 : 64;
var isItem = (n) => Number.isInteger(n) && n >= 1 && (n <= 118 || n >= 123 && n <= 248 || n === 251 || n === 252 || n >= 254 && n <= 261) && n !== 86 && n !== 113;
var isBoatItem = (item) => item === Item.BOTE_CARVALHO || item === Item.BOTE_BETULA || item === Item.BOTE_CEREJEIRA;
var isBucket = (item) => item === Item.BALDE || item === Item.BALDE_CHEIO || item === Item.BALDE_MADEIRA || item === Item.BALDE_MADEIRA_CHEIO;
var isMilkBucket = (item) => item === Item.BALDE_MADEIRA_LEITE;
var isBucketEmpty = (item) => item === Item.BALDE || item === Item.BALDE_MADEIRA;
var bucketFilled = (item) => item === Item.BALDE_MADEIRA ? Item.BALDE_MADEIRA_CHEIO : Item.BALDE_CHEIO;
var bucketEmptied = (item) => item === Item.BALDE_MADEIRA_CHEIO ? Item.BALDE_MADEIRA : Item.BALDE;
function blockOfItem(item) {
  if (item >= Item.SAND && item <= Item.FROST) return item;
  if (ORVALIS_ITEM_BLOCKS[item]) return ORVALIS_ITEM_BLOCKS[item];
  if (item === Item.MURETA_PEDRA) return T.STONE_WALL;
  if (item === Item.DEGRAU_PEDRA) return T.STONE_STAIR;
  if (item >= Item.PORTA_CARVALHO && item <= Item.PORTA_BETULA) return doorId(0, false, false, false, 1 + item - Item.PORTA_CARVALHO);
  if (item >= Item.ALCAPAO_CARVALHO && item <= Item.ALCAPAO_BETULA) return trapdoorId(item - Item.ALCAPAO_CARVALHO, 0, false, false);
  if (item >= Item.CERCA_CARVALHO && item <= Item.CERCA_BETULA) return fenceId(item - Item.CERCA_CARVALHO, 0);
  if (item >= Item.PORTAO_CARVALHO && item <= Item.PORTAO_BETULA) return gateId(item - Item.PORTAO_CARVALHO, 0, false);
  if (item >= Item.DEGRAU_CARVALHO && item <= Item.DEGRAU_BETULA) return woodStairId(item - Item.DEGRAU_CARVALHO, 0);
  if (item === Item.LANTERN) return T.LANTERN;
  if (item === Item.WORKBENCH) return T.WORKBENCH;
  if (item === Item.SLAB) return T.SLAB;
  if (item === Item.BLOCO_JUNCO) return T.REED_BLOCK;
  if (item === Item.LAJE_JUNCO) return T.REED_SLAB;
  if (item === Item.DEGRAU_JUNCO) return T.REED_STAIR;
  if (item === Item.CADEIRA_JUNCO) return T.REED_CHAIR;
  if (item === Item.PORTA_JUNCO) return T.DOOR;
  if (item === Item.MARCO) return T.MARCO;
  if (item === Item.PAINEL) return T.PAINEL;
  if (item === Item.CARAPACE) return T.CARAPACE;
  if (item === Item.EMBER_BLOCK) return T.EMBER_BLOCK;
  if (item === Item.CAMA) return T.BED;
  if (item === Item.BAU) return T.CHEST;
  if (item === Item.ESCADA) return T.LADDER;
  if (item === Item.ESTEIRA) return T.MAT;
  if (item === Item.BRAZIER) return T.BRAZIER;
  return null;
}
function itemOfBlock(block) {
  if (block >= T.SAND && block <= T.FROST) return block;
  if (block === T.FARMLAND_DRY || block === T.FARMLAND_WET || block === T.PATH) return Item.DIRT;
  if (ORVALIS_BLOCK_ITEMS[block]) return ORVALIS_BLOCK_ITEMS[block];
  if (isDoor(block) && doorFamily(block) > 0) return Item.PORTA_CARVALHO + doorFamily(block) - 1;
  if (isTrapdoor(block)) return Item.ALCAPAO_CARVALHO + woodOf(block);
  if (isFence(block)) return Item.CERCA_CARVALHO + woodOf(block);
  if (isGate(block)) return Item.PORTAO_CARVALHO + woodOf(block);
  if (isWoodSlab(block)) return Item.LAJE_CARVALHO + woodOf(block);
  if (isWoodStair(block)) return Item.DEGRAU_CARVALHO + woodOf(block);
  if (block === T.STONE_SLAB_TOP) return Item.LAJE_PEDRA;
  if (block >= T.STONE_STAIR && block <= T.STONE_STAIR_270) return Item.DEGRAU_PEDRA;
  if (block >= T.STONE_WALL && block <= T.STONE_WALL_LAST) return Item.MURETA_PEDRA;
  if (isCarpentry(block)) return Item.MESA_CARPINTARIA;
  if (block === T.VEIN_ROCK) return Item.DARK_ROCK;
  if (block === T.VEIN_FROST) return Item.FROST;
  if (block === T.LANTERN) return Item.LANTERN;
  if (isWorkbench(block)) return Item.WORKBENCH;
  if (isMarco(block)) return Item.MARCO;
  if (isPanel(block)) return Item.PAINEL;
  if (block === T.CARAPACE) return Item.CARAPACE;
  if (block === T.EMBER_BLOCK) return Item.EMBER_BLOCK;
  if (block === T.MAT) return Item.ESTEIRA;
  if (block >= T.LADDER && block <= T.LADDER_270) return Item.ESCADA;
  if (block >= T.CHEST && block <= T.CHEST_270) return Item.BAU;
  if (isOrvalisChest(block)) return ORVALIS_CHEST_ITEMS[chestWood(block)];
  if (isOrvalisBed(block)) return bedItemOf(bedWood(block), bedColor(block));
  if (block >= T.BED && block <= T.BED_HEAD_270) return Item.CAMA;
  if (block === T.BRAZIER || block === T.BRAZIER_LIT) return Item.BRAZIER;
  if (block >= T.REED_STAIR && block <= T.REED_STAIR_270) return Item.DEGRAU_JUNCO;
  if (block >= T.REED_CHAIR && block <= T.REED_CHAIR_270) return Item.CADEIRA_JUNCO;
  if (block >= T.DOOR && block <= T.DOOR_LAST) return Item.PORTA_JUNCO;
  if (block === T.REED_BLOCK) return Item.BLOCO_JUNCO;
  if (block === T.REED_SLAB || block === T.REED_SLAB_TOP) return Item.LAJE_JUNCO;
  if (block === T.SLAB || block === T.SLAB_TOP || block === T.SLAB_DOUBLE) return Item.SLAB;
  return null;
}
var dropCountOf = (block) => block === T.SLAB_DOUBLE ? 2 : 1;
var MUSHROOM_FOOD = { hunger: 2, saturation: 2.4 };
var FOOD = {
  [Item.MACA]: { hunger: 4, saturation: 2.4 },
  [Item.NOZ]: { hunger: 4, saturation: 2.4 },
  [Item.NOZ_TORRADA]: { hunger: 7, saturation: 5.6 },
  [Item.RAW_MEAT]: { hunger: 2, saturation: 1.2 },
  [Item.COOKED_MEAT]: { hunger: 8, saturation: 12.8 },
  [Item.CENOURA]: { hunger: 3, saturation: 3.6 },
  [Item.BATATA]: { hunger: 1, saturation: 0.6 },
  [Item.TOMATE]: { hunger: 2, saturation: 2.4 },
  [Item.PORCO_CRU]: { hunger: 3, saturation: 1.8 },
  [Item.CARNE_HIENA]: { hunger: 3, saturation: 1.8 },
  [Item.CARNE_TUBARAO]: { hunger: 3, saturation: 1.8 },
  [Item.CARNE_HIENA_ASSADA]: { hunger: 8, saturation: 12.8 },
  [Item.CARNE_TUBARAO_ASSADA]: { hunger: 6, saturation: 9.6 },
  [Item.PORCO_ASSADO]: { hunger: 8, saturation: 12.8 },
  [Item.BOVINA_CRUA]: { hunger: 3, saturation: 1.8 },
  [Item.BIFE]: { hunger: 8, saturation: 12.8 },
  [Item.CARNEIRO_CRU]: { hunger: 2, saturation: 1.2 },
  [Item.CARNEIRO_ASSADO]: { hunger: 6, saturation: 9.6 },
  [Item.FRANGO_CRU]: { hunger: 2, saturation: 1.2 },
  [Item.FRANGO_ASSADO]: { hunger: 6, saturation: 7.2 },
  [Item.BETERRABA]: { hunger: 1, saturation: 1.2 },
  [Item.FATIA_MELANCIA]: { hunger: 2, saturation: 1.2 },
  [Item.OLHO_ARANHA]: { hunger: 2, saturation: 3.2 },
  // Olho de Aranha: Wiki fome 2, saturação 3,2 (ADR 0254)
  [Item.BACALHAU_CRU]: { hunger: 2, saturation: 0.4 },
  [Item.SALMAO_CRU]: { hunger: 2, saturation: 0.4 },
  [Item.BACALHAU_ASSADO]: { hunger: 5, saturation: 6 },
  [Item.SALMAO_ASSADO]: { hunger: 6, saturation: 9.6 },
  [Item.PEIXE_TROPICAL]: { hunger: 1, saturation: 0.2 },
  [Item.ALGA_SECA]: { hunger: 1, saturation: 0.6 },
  [Item.COGUMELO_VERMELHO]: MUSHROOM_FOOD,
  [Item.COGUMELO_AZUL]: MUSHROOM_FOOD
};
var FOOD_POISON_S = { [Item.OLHO_ARANHA]: 5 };
var poisonOf = (item) => FOOD_POISON_S[item] ?? 0;
var foodOf = (item) => FOOD[item] ?? null;
var TIER_LEVEL = { wood: 0, rock: 1, copper: 1, iron: 2, gold: 0, diamond: 3 };
var TOOLS = {
  [Item.STONE_PICK]: { kind: "pick", tier: "rock" },
  [Item.COPPER_PICK]: { kind: "pick", tier: "copper" },
  [Item.STONE_DAGGER]: { kind: "dagger", tier: "rock" },
  [Item.COPPER_DAGGER]: { kind: "dagger", tier: "copper" },
  // Orvalis em voxel (ADR 0112): madeira e pedra (a pedra usa o nível `rock`, o mesmo da picareta de rocha do Titã)
  [Item.PICARETA_MADEIRA]: { kind: "pick", tier: "wood" },
  [Item.PICARETA_PEDRA]: { kind: "pick", tier: "rock" },
  [Item.MACHADO_MADEIRA]: { kind: "axe", tier: "wood" },
  [Item.MACHADO_PEDRA]: { kind: "axe", tier: "rock" },
  [Item.PA_MADEIRA]: { kind: "shovel", tier: "wood" },
  [Item.PA_PEDRA]: { kind: "shovel", tier: "rock" },
  [Item.ENXADA_MADEIRA]: { kind: "hoe", tier: "wood" },
  [Item.ENXADA_PEDRA]: { kind: "hoe", tier: "rock" },
  [Item.ARCO]: { kind: "bow", tier: "wood" },
  // arco do Orvalis (ADR 0190)
  [Item.CLAVA_MADEIRA]: { kind: "club", tier: "wood" },
  // clava de madeira (ADR 0148)
  [Item.ESPADA_MADEIRA]: { kind: "sword", tier: "wood" },
  [Item.ESPADA_PEDRA]: { kind: "sword", tier: "rock" },
  // espadas do Orvalis (ADR 0145)
  // cobre e ferro do Orvalis (ADR 0226)
  [Item.PICARETA_COBRE]: { kind: "pick", tier: "copper" },
  [Item.MACHADO_COBRE]: { kind: "axe", tier: "copper" },
  [Item.PA_COBRE]: { kind: "shovel", tier: "copper" },
  [Item.ENXADA_COBRE]: { kind: "hoe", tier: "copper" },
  [Item.ESPADA_COBRE]: { kind: "sword", tier: "copper" },
  [Item.PICARETA_OURO]: { kind: "pick", tier: "gold" },
  [Item.MACHADO_OURO]: { kind: "axe", tier: "gold" },
  [Item.PA_OURO]: { kind: "shovel", tier: "gold" },
  [Item.ENXADA_OURO]: { kind: "hoe", tier: "gold" },
  [Item.ESPADA_OURO]: { kind: "sword", tier: "gold" },
  [Item.PICARETA_DIAMANTE]: { kind: "pick", tier: "diamond" },
  [Item.MACHADO_DIAMANTE]: { kind: "axe", tier: "diamond" },
  [Item.PA_DIAMANTE]: { kind: "shovel", tier: "diamond" },
  [Item.ENXADA_DIAMANTE]: { kind: "hoe", tier: "diamond" },
  [Item.ESPADA_DIAMANTE]: { kind: "sword", tier: "diamond" },
  [Item.PICARETA_FERRO]: { kind: "pick", tier: "iron" },
  [Item.MACHADO_FERRO]: { kind: "axe", tier: "iron" },
  [Item.PA_FERRO]: { kind: "shovel", tier: "iron" },
  [Item.ENXADA_FERRO]: { kind: "hoe", tier: "iron" },
  [Item.ESPADA_FERRO]: { kind: "sword", tier: "iron" }
};
var toolOf = (item) => item ? TOOLS[item] ?? null : null;
var isTool = (item) => item in TOOLS;
var isPick = (item) => toolOf(item)?.kind === "pick";
var isShovel = (item) => toolOf(item)?.kind === "shovel";
var isHoe = (item) => toolOf(item)?.kind === "hoe";
var isBow = (item) => toolOf(item)?.kind === "bow";

// src/titan/fishing.ts
var FISH_WAIT_MIN_S = 5;
var FISH_WAIT_MAX_S = 30;
var FISH_WINDOW_MIN_S = 1;
var FISH_WINDOW_MAX_S = 2;
var FISH_MAX_DISTANCE = 33;
var FISH_TABLE = [
  { item: Item.BACALHAU_CRU, weight: 60 },
  { item: Item.SALMAO_CRU, weight: 25 },
  { item: Item.BAIACU, weight: 13 },
  { item: Item.PEIXE_TROPICAL, weight: 2 }
];
var span = (min, max, rng) => min + (max - min) * rng();
var newBobber = (x, y, z, rng = Math.random, waitMult = 1) => ({ x, y, z, phase: "wait", t: span(FISH_WAIT_MIN_S, FISH_WAIT_MAX_S, rng) * waitMult });
function rollFish(rng = Math.random) {
  const total = FISH_TABLE.reduce((a, e) => a + e.weight, 0);
  let r = rng() * total;
  for (const e of FISH_TABLE) {
    r -= e.weight;
    if (r < 0) return e.item;
  }
  return FISH_TABLE[0].item;
}
function tickBobber(b, dt, rng = Math.random) {
  b.t -= Math.max(0, dt);
  if (b.t > 0) return null;
  if (b.phase === "wait") {
    b.phase = "bite";
    b.t = span(FISH_WINDOW_MIN_S, FISH_WINDOW_MAX_S, rng);
    return "bite";
  }
  b.phase = "wait";
  b.t = span(FISH_WAIT_MIN_S, FISH_WAIT_MAX_S, rng);
  return "escape";
}
var bobberTooFar = (b, px, py, pz) => Math.hypot(b.x + 0.5 - px, b.y - py, b.z + 0.5 - pz) > FISH_MAX_DISTANCE;
function stepFishing(s, dt, rng = Math.random) {
  const f = s.fishing;
  if (!f) return null;
  const b = s.body;
  if (s.inventory.get(s.selected)?.item !== Item.VARA_PESCA || bobberTooFar(f, b.x, b.y, b.z)) {
    s.fishing = null;
    return "lost";
  }
  return tickBobber(f, dt, rng);
}

// src/titan/coral.ts
var CORAL_DRY_MIN_S = 3;
var CORAL_DRY_MAX_S = 6;
var key = (x, y, z) => `${x},${y},${z}`;
var NEIGHBORS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
var coralWet = (s, x, y, z) => NEIGHBORS.some(([dx, dy, dz]) => isLiquidCell(s.volume.get(x + dx, y + dy, z + dz)));
function watchCoral(s, x, y, z, rng = Math.random) {
  const id = s.volume.get(x, y, z);
  if (!isCoralBlock(id) || !isCoralLive(id) || coralWet(s, x, y, z)) return;
  s.coralWatch.set(key(x, y, z), { x, y, z, t: CORAL_DRY_MIN_S + (CORAL_DRY_MAX_S - CORAL_DRY_MIN_S) * rng() });
}
function stepCoral(s, dt) {
  let died = 0;
  for (const [k3, w] of [...s.coralWatch]) {
    const id = s.volume.get(w.x, w.y, w.z);
    if (!isCoralBlock(id) || !isCoralLive(id) || coralWet(s, w.x, w.y, w.z)) {
      s.coralWatch.delete(k3);
      continue;
    }
    w.t -= Math.max(0, dt);
    if (w.t > 0) continue;
    s.coralWatch.delete(k3);
    if (s.volume.set(w.x, w.y, w.z, deadCoral(id))) died++;
  }
  return died;
}

// src/titan/boat.ts
var BOAT_KINDS = ["carvalho", "betula", "cerejeira"];
var BOAT_NAMES = ["Bote de Carvalho", "Bote de B\xE9tula", "Bote de Cerejeira"];
var BOAT_MAX_SPEED = 8;
var BOAT_HALF_LENGTH = 1.2;
var BOAT_HALF_WIDTH = 0.62;
var BOAT_Y = LAKE_SURFACE_Y - 0.1;
var BOAT_SEAT_Y = 0.25;
var BOAT_REACH = 4;
var boatHeading = (yaw) => [-Math.sin(yaw), -Math.cos(yaw)];
var boatWater = (vol, x, z) => {
  const cx = Math.floor(x), cz = Math.floor(z);
  return isLiquidCell(vol.get(cx, LAKE_LAST_Y, cz)) && vol.get(cx, LAKE_SURFACE_Y, cz) === T.AIR;
};
function boatFits(vol, x, z, yaw) {
  const [hx, hz] = boatHeading(yaw), sx = -hz, sz = hx;
  const L = BOAT_HALF_LENGTH * 0.95, W = BOAT_HALF_WIDTH * 0.9;
  return [[0, 0], [L, 0], [-L, 0], [0, W], [0, -W]].every(([f, s]) => boatWater(vol, x + hx * f + sx * s, z + hz * f + sz * s));
}
var boatSeat = (b) => ({ x: b.x, y: b.y + BOAT_SEAT_Y, z: b.z });
var newBoatId = (list) => {
  let n = 0;
  for (const b of list) {
    const k3 = Number(b.id.slice(5));
    if (Number.isInteger(k3) && k3 >= n) n = k3 + 1;
  }
  return `boat:${n}`;
};
var boatsToData = (list) => list.map((b) => ({ k: b.kind, x: +b.x.toFixed(3), y: +b.y.toFixed(3), z: +b.z.toFixed(3), r: +b.yaw.toFixed(4) }));
function boatsFromData(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const e of raw.slice(0, 64)) {
    if (!e || typeof e !== "object") continue;
    const o = e;
    const k3 = o.k, x = o.x, y = o.y, z = o.z, r = o.r;
    if (!Number.isInteger(k3) || k3 < 0 || k3 >= BOAT_KINDS.length) continue;
    if (![x, y, z, r].every((v) => typeof v === "number" && Number.isFinite(v)) || y < Y_MIN || y > Y_MAX) continue;
    out.push({ id: `boat:${out.length}`, kind: k3, x, y, z, yaw: r });
  }
  return out;
}

// src/titan/nuts.ts
var NUT_YIELD = 4;
var NUT_REGROW_S = 300;
var nutId = (x, y, z) => `nut:${x},${y},${z}`;
var NUT_RE = /^nut:(-?\d+),(-?\d+),(-?\d+)$/;
function parseNutId(id) {
  const m = NUT_RE.exec(id);
  return m ? { x: Number(m[1]), y: Number(m[2]), z: Number(m[3]) } : null;
}

// src/titan/slabs.ts
var FAMILY = {
  rock: { bottom: T.SLAB, top: T.SLAB_TOP, whole: T.SLAB_DOUBLE },
  reed: { bottom: T.REED_SLAB, top: T.REED_SLAB_TOP, whole: T.REED_BLOCK },
  stone: { bottom: T.STONE_SLAB, top: T.STONE_SLAB_TOP, whole: T.STONE_SMOOTH }
  // a Laje de Pedra funde na Pedra Lisa (ADR 0108)
};
var WOOD_PLANKS = [T.PLANKS_OAK, T.PLANKS_CHERRY, T.PLANKS_BIRCH];
var woodFamily = (w) => ({ bottom: T.SLAB_OAK + 2 * w, top: T.SLAB_OAK + 2 * w + 1, whole: WOOD_PLANKS[w] });
function resolveSlabPlacement(targetId, ny, hy, held = T.SLAB) {
  const f = isWoodSlab(held) ? woodFamily(woodOf(held)) : held === T.REED_SLAB || held === T.REED_SLAB_TOP ? FAMILY.reed : held === T.STONE_SLAB || held === T.STONE_SLAB_TOP ? FAMILY.stone : FAMILY.rock;
  if (targetId === f.bottom && ny === 1) return { merge: true, block: f.whole };
  if (targetId === f.top && ny === -1) return { merge: true, block: f.whole };
  const top = ny === -1 || ny === 0 && (hy ?? 0) >= 0.5;
  return { merge: false, block: top ? f.top : f.bottom };
}

// src/titan/recipes.ts
var RECIPES = [
  { id: "mesa", name: "Mesa de Trabalho", group: "utilidades", result: { item: Item.WORKBENCH, count: 1 }, ingredients: [{ item: Item.DARK_ROCK, count: 4 }], station: "personal" },
  { id: "lente", name: "Lente de Gelo", group: "materiais", result: { item: Item.ICE_LENS, count: 1 }, ingredients: [{ item: Item.FROST_SHARD, count: 1 }], station: "workbench" },
  { id: "lanterna", name: "Lanterna da Margem", group: "utilidades", result: { item: Item.LANTERN, count: 1 }, ingredients: [{ item: Item.ROCK_SHARD, count: 2 }, { item: Item.ICE_LENS, count: 1 }, { item: Item.EMBER, count: 1 }], station: "workbench" },
  { id: "marco", name: "Marco de Margem", group: "construcao", result: { item: Item.MARCO, count: 1 }, ingredients: [{ item: Item.ROCK_SHARD, count: 1 }, { item: Item.GLASS_REED, count: 1 }], station: "workbench" },
  { id: "painel", name: "Painel de Junco", group: "construcao", result: { item: Item.PAINEL, count: 2 }, ingredients: [{ item: Item.GLASS_REED, count: 2 }, { item: Item.DARK_ROCK, count: 1 }], station: "workbench" },
  { id: "laje", name: "Laje de Rocha", group: "construcao", result: { item: Item.SLAB, count: 6 }, ingredients: [{ item: Item.DARK_ROCK, count: 3 }], station: "workbench" },
  { id: "picareta-rocha", name: "Picareta de Rocha", group: "ferramentas", result: { item: Item.STONE_PICK, count: 1 }, ingredients: [{ item: Item.ROCK_SHARD, count: 3 }, { item: Item.DRY_REED, count: 2 }], station: "workbench" },
  { id: "braseiro", name: "Braseiro de Rocha", group: "utilidades", result: { item: Item.BRAZIER, count: 1 }, ingredients: [{ item: Item.DARK_ROCK, count: 4 }], station: "workbench" },
  { id: "revestimento", name: "Revestimento de Carapa\xE7a", group: "construcao", result: { item: Item.CARAPACE, count: 2 }, ingredients: [{ item: Item.PLATE, count: 1 }, { item: Item.DARK_ROCK, count: 1 }], station: "workbench" },
  { id: "lingote-cobre", name: "Lingote de Cobre de Duna", group: "materiais", result: { item: Item.COPPER_INGOT, count: 1 }, ingredients: [{ item: Item.COPPER_SHARD, count: 2 }], station: "brazier" },
  { id: "bloco-junco", name: "Bloco de Junco", group: "construcao", result: { item: Item.BLOCO_JUNCO, count: 1 }, ingredients: [{ item: Item.DRY_REED, count: 6 }], station: "workbench" },
  { id: "laje-junco", name: "Laje de Junco", group: "construcao", result: { item: Item.LAJE_JUNCO, count: 6 }, ingredients: [{ item: Item.BLOCO_JUNCO, count: 3 }], station: "workbench" },
  { id: "degrau-junco", name: "Degrau de Junco", group: "construcao", result: { item: Item.DEGRAU_JUNCO, count: 4 }, ingredients: [{ item: Item.BLOCO_JUNCO, count: 3 }], station: "workbench" },
  { id: "cadeira-junco", name: "Cadeira de Junco", group: "construcao", result: { item: Item.CADEIRA_JUNCO, count: 1 }, ingredients: [{ item: Item.DRY_REED, count: 3 }, { item: Item.ESTEIRA, count: 1 }], station: "workbench" },
  { id: "porta-junco", name: "Porta de Junco", group: "construcao", result: { item: Item.PORTA_JUNCO, count: 1 }, ingredients: [{ item: Item.BLOCO_JUNCO, count: 3 }], station: "workbench" },
  // provisória (ADR 0102): pede calibragem em jogo
  { id: "balde", name: "Balde de Cobre", group: "ferramentas", result: { item: Item.BALDE, count: 1 }, ingredients: [{ item: Item.COPPER_INGOT, count: 3 }], station: "workbench" },
  { id: "cama", name: "Cama de Junco", group: "construcao", result: { item: Item.CAMA, count: 1 }, ingredients: [{ item: Item.DARK_ROCK, count: 3 }, { item: Item.ESTEIRA, count: 2 }], station: "workbench" },
  { id: "bau", name: "Ba\xFA de Rocha e Junco", group: "construcao", result: { item: Item.BAU, count: 1 }, ingredients: [{ item: Item.DARK_ROCK, count: 4 }, { item: Item.ESTEIRA, count: 1 }], station: "workbench" },
  { id: "escada", name: "Escada de Junco", group: "construcao", result: { item: Item.ESCADA, count: 3 }, ingredients: [{ item: Item.DRY_REED, count: 4 }], station: "workbench" },
  { id: "esteira", name: "Esteira de Junco", group: "construcao", result: { item: Item.ESTEIRA, count: 1 }, ingredients: [{ item: Item.DRY_REED, count: 3 }], station: "workbench" },
  { id: "noz-torrada", name: "Noz Torrada", group: "materiais", result: { item: Item.NOZ_TORRADA, count: 1 }, ingredients: [{ item: Item.NOZ, count: 1 }], station: "brazier" },
  { id: "carne-assada", name: "Carne Assada de Farejador", group: "materiais", result: { item: Item.COOKED_MEAT, count: 1 }, ingredients: [{ item: Item.RAW_MEAT, count: 1 }], station: "brazier" },
  { id: "picareta-cobre", name: "Picareta de Cobre", group: "ferramentas", result: { item: Item.COPPER_PICK, count: 1 }, ingredients: [{ item: Item.COPPER_INGOT, count: 3 }, { item: Item.DRY_REED, count: 2 }], station: "workbench" },
  { id: "adaga-rocha", name: "Adaga de Rocha", group: "ferramentas", result: { item: Item.STONE_DAGGER, count: 1 }, ingredients: [{ item: Item.ROCK_SHARD, count: 1 }, { item: Item.DRY_REED, count: 1 }], station: "workbench" },
  { id: "adaga-cobre", name: "Adaga de Cobre", group: "ferramentas", result: { item: Item.COPPER_DAGGER, count: 1 }, ingredients: [{ item: Item.COPPER_INGOT, count: 1 }, { item: Item.DRY_REED, count: 1 }], station: "workbench" },
  { id: "ambar-compactado", name: "Bloco de \xC2mbar Compactado", group: "construcao", result: { item: Item.EMBER_BLOCK, count: 1 }, ingredients: [{ item: Item.EMBER, count: 9 }], station: "workbench" },
  { id: "ambar-desmontar", name: "Desmontar Bloco de \xC2mbar", group: "materiais", result: { item: Item.EMBER, count: 9 }, ingredients: [{ item: Item.EMBER_BLOCK, count: 1 }], station: "workbench" },
  // Madeira básica do Orvalis em voxel (ADR 0107): regras do Minecraft (1 tora → 4 tábuas; 2 tábuas → 4 hastes; 4 tábuas → mesa), uma receita por madeira (o catálogo não tem "qualquer tábua")
  { id: "tabuas-carvalho", name: "T\xE1buas de Carvalho", group: "construcao", result: { item: Item.TABUA_CARVALHO, count: 4 }, ingredients: [{ item: Item.LOG_OAK, count: 1 }], station: "personal", world: "orvalis" },
  { id: "tabuas-cerejeira", name: "T\xE1buas de Cerejeira", group: "construcao", result: { item: Item.TABUA_CEREJEIRA, count: 4 }, ingredients: [{ item: Item.LOG_CHERRY, count: 1 }], station: "personal", world: "orvalis" },
  { id: "tabuas-betula", name: "T\xE1buas de B\xE9tula", group: "construcao", result: { item: Item.TABUA_BETULA, count: 4 }, ingredients: [{ item: Item.LOG_BIRCH, count: 1 }], station: "personal", world: "orvalis" },
  { id: "hastes-carvalho", name: "Hastes de Madeira (t\xE1buas de carvalho)", group: "materiais", result: { item: Item.HASTE, count: 4 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 2 }], station: "personal", world: "orvalis" },
  { id: "hastes-cerejeira", name: "Hastes de Madeira (t\xE1buas de cerejeira)", group: "materiais", result: { item: Item.HASTE, count: 4 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 2 }], station: "personal", world: "orvalis" },
  { id: "hastes-betula", name: "Hastes de Madeira (t\xE1buas de b\xE9tula)", group: "materiais", result: { item: Item.HASTE, count: 4 }, ingredients: [{ item: Item.TABUA_BETULA, count: 2 }], station: "personal", world: "orvalis" },
  { id: "mesa-carpintaria-carvalho", name: "Mesa de Carpintaria (t\xE1buas de carvalho)", group: "utilidades", result: { item: Item.MESA_CARPINTARIA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 4 }], station: "personal", world: "orvalis" },
  { id: "mesa-carpintaria-cerejeira", name: "Mesa de Carpintaria (t\xE1buas de cerejeira)", group: "utilidades", result: { item: Item.MESA_CARPINTARIA, count: 1 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 4 }], station: "personal", world: "orvalis" },
  { id: "mesa-carpintaria-betula", name: "Mesa de Carpintaria (t\xE1buas de b\xE9tula)", group: "utilidades", result: { item: Item.MESA_CARPINTARIA, count: 1 }, ingredients: [{ item: Item.TABUA_BETULA, count: 4 }], station: "personal", world: "orvalis" },
  // Pedra de obra do Orvalis em voxel (ADR 0108), na Mesa de Carpintaria (a fundição em Braseiro ainda não existe no Orvalis: o polimento é provisório)
  { id: "pedra-lisa", name: "Pedra Lisa", group: "construcao", result: { item: Item.PEDRA_LISA, count: 1 }, ingredients: [{ item: Item.STONE, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "tijolo-pedra", name: "Tijolo de Pedra", group: "construcao", result: { item: Item.TIJOLO_PEDRA, count: 4 }, ingredients: [{ item: Item.STONE, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "degrau-pedra", name: "Degrau de Pedra", group: "construcao", result: { item: Item.DEGRAU_PEDRA, count: 4 }, ingredients: [{ item: Item.PEDRA_LISA, count: 6 }], station: "workbench", world: "orvalis" },
  { id: "mureta-pedra", name: "Mureta de Pedra", group: "construcao", result: { item: Item.MURETA_PEDRA, count: 6 }, ingredients: [{ item: Item.PEDRA_LISA, count: 6 }], station: "workbench", world: "orvalis" },
  // Solo e cerâmica do Orvalis em voxel (ADR 0111): receitas PROVISÓRIAS até existirem a água do cultivo (E5), a argila no terreno e a fundição; terra arada e caminho agora vêm da enxada e da pá (ADR 0112)
  { id: "terra-infertil", name: "Terra Inf\xE9rtil", group: "construcao", result: { item: Item.TERRA_INFERTIL, count: 2 }, ingredients: [{ item: Item.DIRT, count: 1 }, { item: Item.BEACH, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "bola-argila", name: "Bola de Argila", group: "materiais", result: { item: Item.BOLA_ARGILA, count: 2 }, ingredients: [{ item: Item.DIRT, count: 2 }, { item: Item.BEACH, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "cama-branca", name: "Cama Branca", group: "utilidades", result: { item: Item.CAMA_BRANCA, count: 1 }, ingredients: [{ item: Item.LA, count: 3 }, { item: Item.TABUA_CARVALHO, count: 3 }], station: "workbench", world: "orvalis" },
  // Wiki (espelhos): 3 lãs + 3 tábuas (ADR 0153)
  { id: "cama-palha", name: "Cama de Palha", group: "utilidades", result: { item: Item.CAMA_PALHA, count: 1 }, ingredients: [{ item: Item.TRIGO, count: 3 }, { item: Item.TABUA_CARVALHO, count: 3 }], station: "workbench", world: "orvalis" },
  // a palha não tem lã: 3 trigos no lugar (ADR 0153)
  { id: "bau-carvalho", name: "Ba\xFA de Carvalho", group: "utilidades", result: { item: Item.BAU_CARVALHO, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 8 }], station: "workbench", world: "orvalis" },
  // Wiki (espelhos): 8 tábuas de carvalho na Mesa (ADR 0158)
  { id: "cama-branca-cerejeira", name: "Cama Branca de Cerejeira", group: "utilidades", result: { item: Item.CAMA_BRANCA_CEREJEIRA, count: 1 }, ingredients: [{ item: Item.LA, count: 3 }, { item: Item.TABUA_CEREJEIRA, count: 3 }], station: "workbench", world: "orvalis" },
  // ADR 0187: a mesma receita da cama de carvalho com a tábua da madeira
  { id: "cama-palha-cerejeira", name: "Cama de Palha de Cerejeira", group: "utilidades", result: { item: Item.CAMA_PALHA_CEREJEIRA, count: 1 }, ingredients: [{ item: Item.TRIGO, count: 3 }, { item: Item.TABUA_CEREJEIRA, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "bau-cerejeira", name: "Ba\xFA de Cerejeira", group: "utilidades", result: { item: Item.BAU_CEREJEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 8 }], station: "workbench", world: "orvalis" },
  // ADR 0187: 8 tábuas da madeira, como o de carvalho
  { id: "cama-branca-betula", name: "Cama Branca de B\xE9tula", group: "utilidades", result: { item: Item.CAMA_BRANCA_BETULA, count: 1 }, ingredients: [{ item: Item.LA, count: 3 }, { item: Item.TABUA_BETULA, count: 3 }], station: "workbench", world: "orvalis" },
  // ADR 0187: a mesma receita da cama de carvalho com a tábua da madeira
  { id: "cama-palha-betula", name: "Cama de Palha de B\xE9tula", group: "utilidades", result: { item: Item.CAMA_PALHA_BETULA, count: 1 }, ingredients: [{ item: Item.TRIGO, count: 3 }, { item: Item.TABUA_BETULA, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "bau-betula", name: "Ba\xFA de B\xE9tula", group: "utilidades", result: { item: Item.BAU_BETULA, count: 1 }, ingredients: [{ item: Item.TABUA_BETULA, count: 8 }], station: "workbench", world: "orvalis" },
  // ADR 0187: 8 tábuas da madeira, como o de carvalho
  { id: "vidro", name: "Vidro", group: "construcao", result: { item: Item.VIDRO, count: 1 }, ingredients: [{ item: Item.BEACH, count: 1 }], station: "furnace", world: "orvalis" },
  // Wiki (espelhos): fundir Areia na fornalha, 10 s (ADR 0150)
  { id: "tijolo", name: "Tijolo", group: "materiais", result: { item: Item.TIJOLO, count: 1 }, ingredients: [{ item: Item.BOLA_ARGILA, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "bloco-argila", name: "Bloco de Argila", group: "construcao", result: { item: Item.BLOCO_ARGILA, count: 1 }, ingredients: [{ item: Item.BOLA_ARGILA, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "bloco-tijolos", name: "Bloco de Tijolos", group: "construcao", result: { item: Item.BLOCO_TIJOLOS, count: 1 }, ingredients: [{ item: Item.TIJOLO, count: 4 }], station: "workbench", world: "orvalis" },
  // Ferramentas do Orvalis em voxel (ADR 0112), na Mesa de Carpintaria; a de madeira só de tábuas de carvalho por ora (pendência: "qualquer tábua")
  { id: "picareta-madeira", name: "Picareta de Madeira", group: "ferramentas", result: { item: Item.PICARETA_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "picareta-pedra", name: "Picareta de Pedra", group: "ferramentas", result: { item: Item.PICARETA_PEDRA, count: 1 }, ingredients: [{ item: Item.STONE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  // Cobre e ferro do Orvalis (ADR 0226): fundição na Fornalha (10 s) e ferramentas na Mesa de Carpintaria, receitas da Wiki (Java)
  // Blocos de metal e de bruto (ADR 0230, Wiki): 9 itens ↔ 1 bloco
  { id: "bloco-ferro", name: "Bloco de Ferro", group: "construcao", result: { item: Item.BLOCO_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "lingote-ferro-do-bloco", name: "Lingote de Ferro (do bloco)", group: "materiais", result: { item: Item.LINGOTE_FERRO, count: 9 }, ingredients: [{ item: Item.BLOCO_FERRO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-ouro", name: "Bloco de Ouro", group: "construcao", result: { item: Item.BLOCO_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "lingote-ouro-do-bloco", name: "Lingote de Ouro (do bloco)", group: "materiais", result: { item: Item.LINGOTE_OURO, count: 9 }, ingredients: [{ item: Item.BLOCO_OURO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-cobre", name: "Bloco de Cobre", group: "construcao", result: { item: Item.BLOCO_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "lingote-cobre-do-bloco", name: "Lingote de Cobre (do bloco)", group: "materiais", result: { item: Item.LINGOTE_COBRE, count: 9 }, ingredients: [{ item: Item.BLOCO_COBRE, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-diamante", name: "Bloco de Diamante", group: "construcao", result: { item: Item.BLOCO_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "diamante-do-bloco", name: "Diamante (do bloco)", group: "materiais", result: { item: Item.DIAMANTE, count: 9 }, ingredients: [{ item: Item.BLOCO_DIAMANTE, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-ferro-bruto", name: "Bloco de Ferro Bruto", group: "construcao", result: { item: Item.BLOCO_FERRO_BRUTO, count: 1 }, ingredients: [{ item: Item.FERRO_BRUTO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "ferro-bruto-do-bloco", name: "Ferro Bruto (do bloco)", group: "materiais", result: { item: Item.FERRO_BRUTO, count: 9 }, ingredients: [{ item: Item.BLOCO_FERRO_BRUTO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-ouro-bruto", name: "Bloco de Ouro Bruto", group: "construcao", result: { item: Item.BLOCO_OURO_BRUTO, count: 1 }, ingredients: [{ item: Item.OURO_BRUTO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "ouro-bruto-do-bloco", name: "Ouro Bruto (do bloco)", group: "materiais", result: { item: Item.OURO_BRUTO, count: 9 }, ingredients: [{ item: Item.BLOCO_OURO_BRUTO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bloco-cobre-bruto", name: "Bloco de Cobre Bruto", group: "construcao", result: { item: Item.BLOCO_COBRE_BRUTO, count: 1 }, ingredients: [{ item: Item.COBRE_BRUTO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "cobre-bruto-do-bloco", name: "Cobre Bruto (do bloco)", group: "materiais", result: { item: Item.COBRE_BRUTO, count: 9 }, ingredients: [{ item: Item.BLOCO_COBRE_BRUTO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "lingote-cobre-orvalis", name: "Lingote de Cobre", group: "materiais", result: { item: Item.LINGOTE_COBRE, count: 1 }, ingredients: [{ item: Item.COBRE_BRUTO, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "lingote-ferro", name: "Lingote de Ferro", group: "materiais", result: { item: Item.LINGOTE_FERRO, count: 1 }, ingredients: [{ item: Item.FERRO_BRUTO, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "lingote-ouro", name: "Lingote de Ouro", group: "materiais", result: { item: Item.LINGOTE_OURO, count: 1 }, ingredients: [{ item: Item.OURO_BRUTO, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "picareta-ouro", name: "Picareta de Ouro", group: "ferramentas", result: { item: Item.PICARETA_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "machado-ouro", name: "Machado de Ouro", group: "ferramentas", result: { item: Item.MACHADO_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-ouro", name: "P\xE1 de Ouro", group: "ferramentas", result: { item: Item.PA_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-ouro", name: "Enxada de Ouro", group: "ferramentas", result: { item: Item.ENXADA_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "espada-ouro", name: "Espada de Ouro", group: "ferramentas", result: { item: Item.ESPADA_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "picareta-diamante", name: "Picareta de Diamante", group: "ferramentas", result: { item: Item.PICARETA_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "machado-diamante", name: "Machado de Diamante", group: "ferramentas", result: { item: Item.MACHADO_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-diamante", name: "P\xE1 de Diamante", group: "ferramentas", result: { item: Item.PA_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-diamante", name: "Enxada de Diamante", group: "ferramentas", result: { item: Item.ENXADA_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "espada-diamante", name: "Espada de Diamante", group: "ferramentas", result: { item: Item.ESPADA_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "picareta-cobre-orvalis", name: "Picareta de Cobre", group: "ferramentas", result: { item: Item.PICARETA_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "machado-cobre", name: "Machado de Cobre", group: "ferramentas", result: { item: Item.MACHADO_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-cobre", name: "P\xE1 de Cobre", group: "ferramentas", result: { item: Item.PA_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-cobre", name: "Enxada de Cobre", group: "ferramentas", result: { item: Item.ENXADA_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "espada-cobre", name: "Espada de Cobre", group: "ferramentas", result: { item: Item.ESPADA_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "capacete-cobre", name: "Capacete de Cobre", group: "ferramentas", result: { item: Item.CAPACETE_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "peitoral-cobre", name: "Peitoral de Cobre", group: "ferramentas", result: { item: Item.PEITORAL_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 8 }], station: "workbench", world: "orvalis" },
  { id: "calcas-cobre", name: "Cal\xE7as de Cobre", group: "ferramentas", result: { item: Item.CALCAS_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 7 }], station: "workbench", world: "orvalis" },
  { id: "botas-cobre", name: "Botas de Cobre", group: "ferramentas", result: { item: Item.BOTAS_COBRE, count: 1 }, ingredients: [{ item: Item.LINGOTE_COBRE, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "capacete-ferro", name: "Capacete de Ferro", group: "ferramentas", result: { item: Item.CAPACETE_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "peitoral-ferro", name: "Peitoral de Ferro", group: "ferramentas", result: { item: Item.PEITORAL_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 8 }], station: "workbench", world: "orvalis" },
  { id: "calcas-ferro", name: "Cal\xE7as de Ferro", group: "ferramentas", result: { item: Item.CALCAS_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 7 }], station: "workbench", world: "orvalis" },
  { id: "botas-ferro", name: "Botas de Ferro", group: "ferramentas", result: { item: Item.BOTAS_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "capacete-ouro", name: "Capacete de Ouro", group: "ferramentas", result: { item: Item.CAPACETE_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "peitoral-ouro", name: "Peitoral de Ouro", group: "ferramentas", result: { item: Item.PEITORAL_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 8 }], station: "workbench", world: "orvalis" },
  { id: "calcas-ouro", name: "Cal\xE7as de Ouro", group: "ferramentas", result: { item: Item.CALCAS_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 7 }], station: "workbench", world: "orvalis" },
  { id: "botas-ouro", name: "Botas de Ouro", group: "ferramentas", result: { item: Item.BOTAS_OURO, count: 1 }, ingredients: [{ item: Item.LINGOTE_OURO, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "capacete-diamante", name: "Capacete de Diamante", group: "ferramentas", result: { item: Item.CAPACETE_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "peitoral-diamante", name: "Peitoral de Diamante", group: "ferramentas", result: { item: Item.PEITORAL_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 8 }], station: "workbench", world: "orvalis" },
  { id: "calcas-diamante", name: "Cal\xE7as de Diamante", group: "ferramentas", result: { item: Item.CALCAS_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 7 }], station: "workbench", world: "orvalis" },
  { id: "botas-diamante", name: "Botas de Diamante", group: "ferramentas", result: { item: Item.BOTAS_DIAMANTE, count: 1 }, ingredients: [{ item: Item.DIAMANTE, count: 4 }], station: "workbench", world: "orvalis" },
  { id: "picareta-ferro", name: "Picareta de Ferro", group: "ferramentas", result: { item: Item.PICARETA_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "machado-ferro", name: "Machado de Ferro", group: "ferramentas", result: { item: Item.MACHADO_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-ferro", name: "P\xE1 de Ferro", group: "ferramentas", result: { item: Item.PA_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-ferro", name: "Enxada de Ferro", group: "ferramentas", result: { item: Item.ENXADA_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "espada-ferro", name: "Espada de Ferro", group: "ferramentas", result: { item: Item.ESPADA_FERRO, count: 1 }, ingredients: [{ item: Item.LINGOTE_FERRO, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "balde-madeira", name: "Balde de Madeira", group: "ferramentas", result: { item: Item.BALDE_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 3 }], station: "workbench", world: "orvalis" },
  // 3 tábuas em V (ADR 0205); balde de ferro da Wiki não existe aqui
  { id: "arco-madeira", name: "Arco de Madeira", group: "ferramentas", result: { item: Item.ARCO, count: 1 }, ingredients: [{ item: Item.HASTE, count: 3 }, { item: Item.LINHA, count: 3 }], station: "workbench", world: "orvalis" },
  // Wiki: 3 gravetos + 3 fios (ADR 0190)
  { id: "flecha", name: "Flecha", group: "ferramentas", result: { item: Item.FLECHA, count: 4 }, ingredients: [{ item: Item.STONE, count: 1 }, { item: Item.HASTE, count: 1 }, { item: Item.PENA, count: 1 }], station: "workbench", world: "orvalis" },
  // Wiki: sílex + graveto + pena = 4 (a pedra faz de sílex)
  { id: "clava-madeira", name: "Clava de Madeira", group: "ferramentas", result: { item: Item.CLAVA_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  // a clava do Grunho (ADR 0148)
  { id: "espada-madeira", name: "Espada de Madeira", group: "ferramentas", result: { item: Item.ESPADA_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "espada-pedra", name: "Espada de Pedra", group: "ferramentas", result: { item: Item.ESPADA_PEDRA, count: 1 }, ingredients: [{ item: Item.STONE, count: 2 }, { item: Item.HASTE, count: 1 }], station: "workbench", world: "orvalis" },
  { id: "machado-madeira", name: "Machado de Madeira", group: "ferramentas", result: { item: Item.MACHADO_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "machado-pedra", name: "Machado de Pedra", group: "ferramentas", result: { item: Item.MACHADO_PEDRA, count: 1 }, ingredients: [{ item: Item.STONE, count: 3 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-madeira", name: "P\xE1 de Madeira", group: "ferramentas", result: { item: Item.PA_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "pa-pedra", name: "P\xE1 de Pedra", group: "ferramentas", result: { item: Item.PA_PEDRA, count: 1 }, ingredients: [{ item: Item.STONE, count: 1 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-madeira", name: "Enxada de Madeira", group: "ferramentas", result: { item: Item.ENXADA_MADEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "enxada-pedra", name: "Enxada de Pedra", group: "ferramentas", result: { item: Item.ENXADA_PEDRA, count: 1 }, ingredients: [{ item: Item.STONE, count: 2 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  // Horta (ADR 0113): o trigo fecha o ciclo (a cenoura, a batata e o tomate se plantam com o próprio produto)
  { id: "semente-trigo", name: "Semente de Trigo", group: "materiais", result: { item: Item.SEMENTE_TRIGO, count: 1 }, ingredients: [{ item: Item.TRIGO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "fornalha", name: "Fornalha", group: "utilidades", result: { item: Item.FORNALHA, count: 1 }, ingredients: [{ item: Item.STONE, count: 8 }], station: "workbench", world: "orvalis" },
  // Wiki: 8 pedras em anel (ADR 0120)
  { id: "carvao-carvalho", name: "Carv\xE3o Vegetal (tora de carvalho)", group: "materiais", result: { item: Item.CARVAO_VEGETAL, count: 1 }, ingredients: [{ item: Item.LOG_OAK, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "carvao-cerejeira", name: "Carv\xE3o Vegetal (tora de cerejeira)", group: "materiais", result: { item: Item.CARVAO_VEGETAL, count: 1 }, ingredients: [{ item: Item.LOG_CHERRY, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "carvao-betula", name: "Carv\xE3o Vegetal (tora de b\xE9tula)", group: "materiais", result: { item: Item.CARVAO_VEGETAL, count: 1 }, ingredients: [{ item: Item.LOG_BIRCH, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "linha-la", name: "Linha (da l\xE3)", group: "materiais", result: { item: Item.LINHA, count: 4 }, ingredients: [{ item: Item.LA, count: 1 }], station: "personal", world: "orvalis" },
  // o inverso da receita da Wiki (4 fios = 1 lã); sem aranhas, a lã é a fonte (ADR 0134)
  { id: "linha-fio", name: "Linha (do fio)", group: "materiais", result: { item: Item.LINHA, count: 1 }, ingredients: [{ item: Item.FIO, count: 1 }], station: "personal", world: "orvalis" },
  // ADR 0254: o Fio das aranhas vira Linha (1:1; a Wiki trata fio e linha como a mesma coisa)
  { id: "vara-pesca", name: "Vara de Pesca", group: "ferramentas", result: { item: Item.VARA_PESCA, count: 1 }, ingredients: [{ item: Item.HASTE, count: 3 }, { item: Item.LINHA, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "alga-seca", name: "Alga Seca", group: "materiais", result: { item: Item.ALGA_SECA, count: 1 }, ingredients: [{ item: Item.ALGA, count: 1 }], station: "furnace", world: "orvalis" },
  // Wiki: a alga assada vira alga seca (ADR 0135)
  { id: "bloco-alga-seca", name: "Bloco de Alga Seca", group: "materiais", result: { item: Item.BLOCO_ALGA_SECA, count: 1 }, ingredients: [{ item: Item.ALGA_SECA, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "alga-seca-do-bloco", name: "Alga Seca (do bloco)", group: "materiais", result: { item: Item.ALGA_SECA, count: 9 }, ingredients: [{ item: Item.BLOCO_ALGA_SECA, count: 1 }], station: "personal", world: "orvalis" },
  { id: "bote-carvalho", name: "Bote de Carvalho", group: "utilidades", result: { item: Item.BOTE_CARVALHO, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "bote-betula", name: "Bote de B\xE9tula", group: "utilidades", result: { item: Item.BOTE_BETULA, count: 1 }, ingredients: [{ item: Item.TABUA_BETULA, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "bote-cerejeira", name: "Bote de Cerejeira", group: "utilidades", result: { item: Item.BOTE_CEREJEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 5 }], station: "workbench", world: "orvalis" },
  { id: "assar-bacalhau", name: "Bacalhau Assado", group: "materiais", result: { item: Item.BACALHAU_ASSADO, count: 1 }, ingredients: [{ item: Item.BACALHAU_CRU, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-salmao", name: "Salm\xE3o Assado", group: "materiais", result: { item: Item.SALMAO_ASSADO, count: 1 }, ingredients: [{ item: Item.SALMAO_CRU, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-hiena", name: "Carne de Hiena Assada", group: "materiais", result: { item: Item.CARNE_HIENA_ASSADA, count: 1 }, ingredients: [{ item: Item.CARNE_HIENA, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-tubarao", name: "Carne de Tubar\xE3o Assada", group: "materiais", result: { item: Item.CARNE_TUBARAO_ASSADA, count: 1 }, ingredients: [{ item: Item.CARNE_TUBARAO, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-porco", name: "Carne de Porco Assada", group: "materiais", result: { item: Item.PORCO_ASSADO, count: 1 }, ingredients: [{ item: Item.PORCO_CRU, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-bife", name: "Bife", group: "materiais", result: { item: Item.BIFE, count: 1 }, ingredients: [{ item: Item.BOVINA_CRUA, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-carneiro", name: "Carneiro Assado", group: "materiais", result: { item: Item.CARNEIRO_ASSADO, count: 1 }, ingredients: [{ item: Item.CARNEIRO_CRU, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "assar-frango", name: "Frango Assado", group: "materiais", result: { item: Item.FRANGO_ASSADO, count: 1 }, ingredients: [{ item: Item.FRANGO_CRU, count: 1 }], station: "furnace", world: "orvalis" },
  { id: "fogueira", name: "Fogueira", group: "utilidades", result: { item: Item.FOGUEIRA, count: 1 }, ingredients: [{ item: Item.HASTE, count: 3 }, { item: Item.CARVAO_VEGETAL, count: 1 }, { item: Item.LOG_OAK, count: 3 }], station: "workbench", world: "orvalis" },
  // Wiki (espelhos): 3 gravetos + 1 carvão + 3 troncos (ADR 0146)
  { id: "tocha", name: "Tocha", group: "utilidades", result: { item: Item.TOCHA, count: 4 }, ingredients: [{ item: Item.CARVAO_VEGETAL, count: 1 }, { item: Item.HASTE, count: 1 }], station: "personal", world: "orvalis" },
  // Wiki: carvão (vegetal) + graveto → 4 (ADR 0121)
  { id: "tocha-carvao", name: "Tocha (carv\xE3o)", group: "utilidades", result: { item: Item.TOCHA, count: 4 }, ingredients: [{ item: Item.CARVAO, count: 1 }, { item: Item.HASTE, count: 1 }], station: "personal", world: "orvalis" },
  // Wiki: carvão ou carvão vegetal (ADR 0122)
  { id: "bloco-carvao", name: "Bloco de Carv\xE3o", group: "construcao", result: { item: Item.BLOCO_CARVAO, count: 1 }, ingredients: [{ item: Item.CARVAO, count: 9 }], station: "workbench", world: "orvalis" },
  { id: "carvao-do-bloco", name: "Carv\xE3o (do bloco)", group: "materiais", result: { item: Item.CARVAO, count: 9 }, ingredients: [{ item: Item.BLOCO_CARVAO, count: 1 }], station: "personal", world: "orvalis" },
  { id: "semente-abobora", name: "Sementes de Ab\xF3bora", group: "materiais", result: { item: Item.SEMENTE_ABOBORA, count: 4 }, ingredients: [{ item: Item.BLOCO_ABOBORA, count: 1 }], station: "personal", world: "orvalis" },
  { id: "semente-melancia", name: "Semente de Melancia", group: "materiais", result: { item: Item.SEMENTE_MELANCIA, count: 1 }, ingredients: [{ item: Item.FATIA_MELANCIA, count: 1 }], station: "personal", world: "orvalis" },
  { id: "laje-pedra", name: "Laje de Pedra", group: "construcao", result: { item: Item.LAJE_PEDRA, count: 6 }, ingredients: [{ item: Item.PEDRA_LISA, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "laje-carvalho", name: "Laje de Carvalho", group: "construcao", result: { item: Item.LAJE_CARVALHO, count: 6 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "degrau-carvalho", name: "Degrau de Carvalho", group: "construcao", result: { item: Item.DEGRAU_CARVALHO, count: 4 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 6 }], station: "workbench", world: "orvalis" },
  // Wiki: laje 3 tábuas → 6; degrau 6 → 4 (ADR 0139)
  { id: "laje-cerejeira", name: "Laje de Cerejeira", group: "construcao", result: { item: Item.LAJE_CEREJEIRA, count: 6 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "degrau-cerejeira", name: "Degrau de Cerejeira", group: "construcao", result: { item: Item.DEGRAU_CEREJEIRA, count: 4 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 6 }], station: "workbench", world: "orvalis" },
  // Wiki: laje 3 tábuas → 6; degrau 6 → 4 (ADR 0139)
  { id: "laje-betula", name: "Laje de B\xE9tula", group: "construcao", result: { item: Item.LAJE_BETULA, count: 6 }, ingredients: [{ item: Item.TABUA_BETULA, count: 3 }], station: "workbench", world: "orvalis" },
  { id: "degrau-betula", name: "Degrau de B\xE9tula", group: "construcao", result: { item: Item.DEGRAU_BETULA, count: 4 }, ingredients: [{ item: Item.TABUA_BETULA, count: 6 }], station: "workbench", world: "orvalis" },
  // Wiki: laje 3 tábuas → 6; degrau 6 → 4 (ADR 0139)
  { id: "cerca-carvalho", name: "Cerca de Carvalho", group: "construcao", result: { item: Item.CERCA_CARVALHO, count: 3 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 4 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "portao-carvalho", name: "Port\xE3o de Carvalho", group: "construcao", result: { item: Item.PORTAO_CARVALHO, count: 1 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 2 }, { item: Item.HASTE, count: 4 }], station: "workbench", world: "orvalis" },
  // Wiki: cerca 4 tábuas + 2 hastes → 3; portão 2 + 4 → 1 (ADR 0140)
  { id: "cerca-cerejeira", name: "Cerca de Cerejeira", group: "construcao", result: { item: Item.CERCA_CEREJEIRA, count: 3 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 4 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "portao-cerejeira", name: "Port\xE3o de Cerejeira", group: "construcao", result: { item: Item.PORTAO_CEREJEIRA, count: 1 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 2 }, { item: Item.HASTE, count: 4 }], station: "workbench", world: "orvalis" },
  // Wiki: cerca 4 tábuas + 2 hastes → 3; portão 2 + 4 → 1 (ADR 0140)
  { id: "cerca-betula", name: "Cerca de B\xE9tula", group: "construcao", result: { item: Item.CERCA_BETULA, count: 3 }, ingredients: [{ item: Item.TABUA_BETULA, count: 4 }, { item: Item.HASTE, count: 2 }], station: "workbench", world: "orvalis" },
  { id: "portao-betula", name: "Port\xE3o de B\xE9tula", group: "construcao", result: { item: Item.PORTAO_BETULA, count: 1 }, ingredients: [{ item: Item.TABUA_BETULA, count: 2 }, { item: Item.HASTE, count: 4 }], station: "workbench", world: "orvalis" },
  // Wiki: cerca 4 tábuas + 2 hastes → 3; portão 2 + 4 → 1 (ADR 0140)
  { id: "porta-carvalho", name: "Porta de Carvalho", group: "construcao", result: { item: Item.PORTA_CARVALHO, count: 3 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 6 }], station: "workbench", world: "orvalis" },
  { id: "alcapao-carvalho", name: "Al\xE7ap\xE3o de Carvalho", group: "construcao", result: { item: Item.ALCAPAO_CARVALHO, count: 2 }, ingredients: [{ item: Item.TABUA_CARVALHO, count: 6 }], station: "workbench", world: "orvalis" },
  // Wiki: porta 6 tábuas → 3; alçapão 6 → 2 (ADR 0141)
  { id: "porta-cerejeira", name: "Porta de Cerejeira", group: "construcao", result: { item: Item.PORTA_CEREJEIRA, count: 3 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 6 }], station: "workbench", world: "orvalis" },
  { id: "alcapao-cerejeira", name: "Al\xE7ap\xE3o de Cerejeira", group: "construcao", result: { item: Item.ALCAPAO_CEREJEIRA, count: 2 }, ingredients: [{ item: Item.TABUA_CEREJEIRA, count: 6 }], station: "workbench", world: "orvalis" },
  // Wiki: porta 6 tábuas → 3; alçapão 6 → 2 (ADR 0141)
  { id: "porta-betula", name: "Porta de B\xE9tula", group: "construcao", result: { item: Item.PORTA_BETULA, count: 3 }, ingredients: [{ item: Item.TABUA_BETULA, count: 6 }], station: "workbench", world: "orvalis" },
  { id: "alcapao-betula", name: "Al\xE7ap\xE3o de B\xE9tula", group: "construcao", result: { item: Item.ALCAPAO_BETULA, count: 2 }, ingredients: [{ item: Item.TABUA_BETULA, count: 6 }], station: "workbench", world: "orvalis" }
  // Wiki: porta 6 tábuas → 3; alçapão 6 → 2 (ADR 0141)
];
var recipeById = (id) => RECIPES.find((r) => r.id === id);
var CRAFT_MESSAGES = {
  station: "Precisa da Mesa de Trabalho",
  missing: "Faltam ingredientes",
  full: "Mochila cheia: libere espa\xE7o para o resultado"
};
var stationMet = (r, at) => r.station === "personal" || r.station === at;
function craft(inv, r, at) {
  if (!stationMet(r, at)) return { ok: false, reason: "station" };
  const res = inv.tryCraft(r.ingredients, r.result);
  return { ok: res === "ok", reason: res };
}
function craftFor(s, r, at) {
  const res = craft(s.inventory, r, at);
  if (res.ok) awardCraft(s, r.id, r.name);
  return res;
}
function takeBenchFor(s, at) {
  const r = s.inventory.benchRecipe();
  const res = s.inventory.takeBenchResult(at);
  if (res === "ok" && r) awardCraft(s, r.id, r.name);
  return res;
}
function matchBench(totals) {
  for (const r of RECIPES) {
    if (r.ingredients.length === totals.size && r.ingredients.every((g) => totals.get(g.item) === g.count)) return r;
  }
  return null;
}

// src/titan/furnace.ts
var COOK_TIME_S = 10;
var FUEL_TIME_S = {
  [Item.EMBER]: 40,
  [Item.EMBER_BLOCK]: 360,
  // Titã (braseiro)
  // Orvalis (Fornalha, ADR 0120): segundos de queima da Minecraft Wiki — carvão vegetal 80, tora/tábuas/Mesa de Carpintaria 15, haste 5 (os itens dos dois mundos nunca se misturam, ADR 0114)
  [Item.CARVAO_VEGETAL]: 80,
  [Item.CARVAO]: 80,
  [Item.BLOCO_CARVAO]: 800,
  [Item.ALGA_SECA]: 200,
  [Item.BLOCO_ALGA_SECA]: 2e3,
  [Item.LOG_OAK]: 15,
  [Item.LOG_CHERRY]: 15,
  [Item.LOG_BIRCH]: 15,
  [Item.TABUA_CARVALHO]: 15,
  [Item.TABUA_CEREJEIRA]: 15,
  [Item.TABUA_BETULA]: 15,
  [Item.MESA_CARPINTARIA]: 15,
  [Item.HASTE]: 5
};
var newFurnace = () => ({ input: null, fuel: null, output: null, burnLeft: 0, burnTotal: 0, cook: 0 });
var furnaceKey = (x, y, z) => `${x},${y},${z}`;
var BRAZIER_RULES = { station: "brazier", continuous: false };
var FURNACE_RULES = { station: "furnace", continuous: true };
var rulesOf = (block) => isFurnace(block) ? FURNACE_RULES : isBrazier(block) ? BRAZIER_RULES : null;
function smeltRecipe(item, station = "brazier") {
  return RECIPES.find((r) => r.station === station && r.ingredients.length === 1 && r.ingredients[0].item === item) ?? null;
}
var isFuel = (item) => item in FUEL_TIME_S;
var accepts = (slot, item, station = "brazier") => slot === "input" ? smeltRecipe(item, station) !== null : slot === "fuel" ? isFuel(item) : false;
function canSmelt(f, rules = BRAZIER_RULES) {
  const r = f.input ? smeltRecipe(f.input.item, rules.station) : null;
  if (!f.input || !r || f.input.count < r.ingredients[0].count) return false;
  if (!f.output) return true;
  return f.output.item === r.result.item && f.output.count + r.result.count <= maxStack(r.result.item);
}
var isWorking = (f, rules = BRAZIER_RULES) => f.burnLeft > 0 && canSmelt(f, rules);
var showsLit = (f, rules = BRAZIER_RULES) => rules.continuous ? f.burnLeft > 0 : isWorking(f, rules);
function finishItem(f, rules) {
  const r = smeltRecipe(f.input.item, rules.station);
  f.cook = 0;
  if ((f.input.count -= r.ingredients[0].count) <= 0) f.input = null;
  f.output = f.output ? { item: f.output.item, count: f.output.count + r.result.count } : { item: r.result.item, count: r.result.count };
}
function tickFurnace(f, dt, rules = BRAZIER_RULES) {
  let changed = false;
  const was = showsLit(f, rules);
  let rest = dt;
  for (let guard = 0; rest > EPS2 && guard < 64; guard++) {
    const can = canSmelt(f, rules);
    if (f.burnLeft <= EPS2 && can && f.fuel && isFuel(f.fuel.item)) {
      f.burnTotal = f.burnLeft = FUEL_TIME_S[f.fuel.item];
      if (--f.fuel.count <= 0) f.fuel = null;
      changed = true;
    }
    if (rules.continuous && f.burnLeft > EPS2) {
      const step2 = Math.min(rest, f.burnLeft, can ? COOK_TIME_S - f.cook : Infinity);
      f.burnLeft -= step2;
      rest -= step2;
      if (can) f.cook += step2;
      else if (f.cook > 0) f.cook = Math.max(0, f.cook - step2 * 2);
      if (f.burnLeft <= EPS2) f.burnLeft = 0;
      if (can && f.cook >= COOK_TIME_S - EPS2) {
        finishItem(f, rules);
        changed = true;
      }
      continue;
    }
    if (!(f.burnLeft > EPS2 && can)) {
      if (f.cook > 0) f.cook = Math.max(0, f.cook - rest * 2);
      f.burnLeft = f.burnLeft > EPS2 ? f.burnLeft : 0;
      break;
    }
    const step = Math.min(rest, f.burnLeft, COOK_TIME_S - f.cook);
    f.burnLeft -= step;
    f.cook += step;
    rest -= step;
    if (f.burnLeft <= EPS2) f.burnLeft = 0;
    if (f.cook >= COOK_TIME_S - EPS2) {
      finishItem(f, rules);
      changed = true;
    }
  }
  if (was !== showsLit(f, rules)) changed = true;
  return { changed };
}
var EPS2 = 1e-6;
var pack = (s) => s ? [s.item, s.count] : void 0;
function furnaceToData(f) {
  const d = { b: Math.round(f.burnLeft * 10) / 10, t: f.burnTotal, c: Math.round(f.cook * 10) / 10 };
  const i = pack(f.input), fu = pack(f.fuel), o = pack(f.output);
  if (i) d.i = i;
  if (fu) d.f = fu;
  if (o) d.o = o;
  return d;
}
var unpack = (e) => Array.isArray(e) && isItem(e[0]) && Number.isInteger(e[1]) && e[1] >= 1 && e[1] <= maxStack(e[0]) ? { item: e[0], count: e[1] } : null;
var num = (v, lo, hi) => typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : 0;
function furnaceFromData(d, rules = BRAZIER_RULES) {
  const o = d && typeof d === "object" ? d : {};
  const f = newFurnace();
  const i = unpack(o.i), fu = unpack(o.f);
  f.input = i && accepts("input", i.item, rules.station) ? i : null;
  f.fuel = fu && accepts("fuel", fu.item) ? fu : null;
  f.output = unpack(o.o);
  f.burnTotal = num(o.t, 0, 2e3);
  f.burnLeft = Math.min(num(o.b, 0, 2e3), f.burnTotal);
  f.cook = num(o.c, 0, COOK_TIME_S);
  return f;
}

// src/titan/weather.ts
var TICKS_PER_SECOND = 20;
var RAIN_ON_S = [12e3 / TICKS_PER_SECOND, 24e3 / TICKS_PER_SECOND];
var RAIN_OFF_S = [12e3 / TICKS_PER_SECOND, 18e4 / TICKS_PER_SECOND];
var THUNDER_ON_S = [3600 / TICKS_PER_SECOND, 15600 / TICKS_PER_SECOND];
var THUNDER_OFF_S = [12e3 / TICKS_PER_SECOND, 18e4 / TICKS_PER_SECOND];
var RAIN_SKY_FACTOR = 12 / 15;
var hasWeather = (world) => world === "orvalis";
var roll = (range, rng) => range[0] + rng() * (range[1] - range[0]);
var newWeather = (rng) => ({ raining: false, timer: roll(RAIN_OFF_S, rng), thunder: false, thunderTimer: roll(THUNDER_OFF_S, rng) });
function stepWeather(w, dt, rng) {
  let changed = false;
  w.thunderTimer -= dt;
  if (w.thunderTimer <= 0) {
    w.thunder = !w.thunder;
    w.thunderTimer = roll(w.thunder ? THUNDER_ON_S : THUNDER_OFF_S, rng);
    changed = true;
  }
  w.timer -= dt;
  if (w.timer > 0) return changed;
  w.raining = !w.raining;
  w.timer = roll(w.raining ? RAIN_ON_S : RAIN_OFF_S, rng);
  return true;
}
function clearWeather(w) {
  const was = w.raining || w.thunder;
  w.raining = false;
  w.thunder = false;
  return was;
}
var weatherToData = (w) => ({ raining: w.raining, timer: Math.round(w.timer * 10) / 10, thunder: w.thunder, thunderTimer: Math.round(w.thunderTimer * 10) / 10 });
function weatherFromData(d, rng) {
  const o = d;
  if (o && typeof o.raining === "boolean" && typeof o.timer === "number" && Number.isFinite(o.timer) && o.timer > 0) {
    const th = typeof o.thunder === "boolean" && typeof o.thunderTimer === "number" && Number.isFinite(o.thunderTimer) && o.thunderTimer > 0;
    return { raining: o.raining, timer: Math.min(o.timer, (o.raining ? RAIN_ON_S : RAIN_OFF_S)[1]), thunder: th ? o.thunder : false, thunderTimer: th ? Math.min(o.thunderTimer, (o.thunder ? THUNDER_ON_S : THUNDER_OFF_S)[1]) : roll(THUNDER_OFF_S, rng) };
  }
  return newWeather(rng);
}

// src/titan/sky.ts
var DAY_TICKS = 24e3;
var TICKS_PER_SECOND2 = 20;
var DAY_SECONDS = DAY_TICKS / TICKS_PER_SECOND2;
var PHASE_TICKS = { sunsetStart: 12e3, nightStart: 13800, sunriseStart: 22200 };
var tickFrac = (ticks) => ticks / DAY_TICKS;
var AFTERNOON = tickFrac(9e3);
var WAKE_TICKS = 600;
var START_FRAC = 0;
var SLEEP_WINDOW = { clear: [12542, 23460], rain: [12010, 23992] };
function canSleep(frac, raining) {
  const [from, to] = raining ? SLEEP_WINDOW.rain : SLEEP_WINDOW.clear;
  const t = (frac % 1 + 1) % 1 * DAY_TICKS;
  return t >= from && t < to;
}
var isNightTime = (frac) => frac * DAY_TICKS >= PHASE_TICKS.nightStart;
var FIXED_HOURS = { manha: tickFrac(720), tarde: tickFrac(9e3), crepusculo: tickFrac(12900), noite: tickFrac(18e3), entardecer: tickFrac(12500), amanhecer: tickFrac(23200) };
function advanceDay(frac, dtSeconds) {
  const f = (frac + dtSeconds / DAY_SECONDS) % 1;
  return f < 0 ? f + 1 : f;
}
function validDay(f) {
  return typeof f === "number" && Number.isFinite(f) && f >= 0 && f < 1 ? f : START_FRAC;
}
var hex = (n) => [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
var MANHA = { zenith: hex(11565650), mid: hex(14259804), horizon: hex(16040090), fog: hex(14725256), ambient: 0.85, tint: [1, 0.97, 0.92] };
var TARDE = { zenith: hex(12152371), mid: hex(14259010), horizon: hex(15912083), fog: hex(13803622), ambient: 1, tint: [1, 1, 1] };
var NOITE = { zenith: hex(328714), mid: hex(722962), horizon: hex(2364440), fog: hex(1116944), ambient: 0.22, tint: [0.84, 0.95, 1.22] };
var MANHA_O = { zenith: hex(7316710), mid: hex(10275056), horizon: hex(16177592), fog: hex(12375790), ambient: 0.85, tint: [1, 0.98, 0.94] };
var TARDE_O = { zenith: hex(5215720), mid: hex(8830962), horizon: hex(13625079), fog: hex(11850992), ambient: 1, tint: [1, 1, 1] };
var NOITE_O = { zenith: hex(329752), mid: hex(659504), horizon: hex(1582150), fog: hex(791592), ambient: 0.22, tint: [0.84, 0.95, 1.22] };
var AMANHECER_O = { zenith: hex(1844050), mid: hex(6970008), horizon: hex(16751210), fog: hex(6969464), ambient: 0.45, tint: [0.96, 0.93, 1.04] };
var NASCER_O = { zenith: hex(5142728), mid: hex(14263972), horizon: hex(16760444), fog: hex(15250586), ambient: 0.85, tint: [1, 0.95, 0.88] };
var DOURADA_O = { zenith: hex(4421840), mid: hex(10273e3), horizon: hex(16765066), fog: hex(15124636), ambient: 0.95, tint: [1, 0.97, 0.9] };
var ENTARDECER_O = { zenith: hex(2764656), mid: hex(10769020), horizon: hex(16743496), fog: hex(9196146), ambient: 0.6, tint: [1, 0.9, 0.86] };
var STORM_DIM = 0.45;
var STORM_CLOUD = 0.8;
var looksOf = (m, t, n) => [
  { t: 0, ...m },
  { t: tickFrac(6e3), ...t },
  { t: tickFrac(PHASE_TICKS.sunsetStart), ...t },
  { t: tickFrac(PHASE_TICKS.nightStart), ...n },
  { t: tickFrac(PHASE_TICKS.sunriseStart), ...n }
];
var ORVALIS_LOOKS = [
  { t: 0, ...NASCER_O },
  { t: tickFrac(2400), ...MANHA_O },
  { t: tickFrac(6e3), ...TARDE_O },
  { t: tickFrac(10500), ...TARDE_O },
  { t: tickFrac(PHASE_TICKS.sunsetStart), ...DOURADA_O },
  { t: tickFrac(13e3), ...ENTARDECER_O },
  { t: tickFrac(PHASE_TICKS.nightStart), ...NOITE_O },
  { t: tickFrac(PHASE_TICKS.sunriseStart), ...NOITE_O },
  { t: tickFrac(23e3), ...AMANHECER_O }
];
var LOOKS_BY = { titan: looksOf(MANHA, TARDE, NOITE), orvalis: ORVALIS_LOOKS };
var mix = (a, b, k3) => [a[0] + (b[0] - a[0]) * k3, a[1] + (b[1] - a[1]) * k3, a[2] + (b[2] - a[2]) * k3];
var ease = (k3) => k3 * k3 * (3 - 2 * k3);
var moonPhaseOf = (days) => Number.isInteger(days) && days >= 0 ? days % 8 : 0;
var SUN_RISE_TICK = 22300;
var SUN_SPAN_TICKS = 15402;
var wikiArc = (frac) => ((frac * DAY_TICKS - SUN_RISE_TICK) % DAY_TICKS + DAY_TICKS) % DAY_TICKS / SUN_SPAN_TICKS;
function arcDir(frac, wiki = false) {
  const u = wiki ? wikiArc(frac) : frac / tickFrac(PHASE_TICKS.sunsetStart), up = u >= 0 && u <= 1;
  const elev = up ? Math.sin(Math.PI * u) : -0.2, az = Math.PI * Math.min(1, Math.max(0, u));
  const d = [Math.cos(az), Math.max(elev, -0.2) + 0.05, -0.35], m = Math.hypot(d[0], d[1], d[2]);
  return { dir: [d[0] / m, d[1] / m, d[2] / m], up, elev };
}
var unit = (x, y, z) => {
  const m = Math.hypot(x, y, z);
  return [x / m, y / m, z / m];
};
var clamp01 = (v) => Math.min(1, Math.max(0, v));
var smooth = (a, b, v) => ease(clamp01((v - a) / (b - a)));
var PEACH = hex(15768168);
var AMBER = hex(14715452);
var COPPER = hex(12739114);
var COOL = [0.86, 0.93, 1.06];
var SUNSET = PHASE_TICKS.sunsetStart;
var NIGHT = PHASE_TICKS.nightStart;
var SUNRISE = PHASE_TICKS.sunriseStart;
function skyAt(frac, palette = "titan", rain = 0, days = 0, storm = 0) {
  const LOOKS = LOOKS_BY[palette];
  const f = (frac % 1 + 1) % 1;
  let i = LOOKS.length - 1;
  for (let k4 = 0; k4 < LOOKS.length; k4++) if (f >= LOOKS[k4].t) i = k4;
  const a = LOOKS[i], b = LOOKS[(i + 1) % LOOKS.length];
  const span2 = (b.t - a.t + 1) % 1 || 1;
  const k3 = ease((f - a.t + 1) % 1 / span2);
  const ov = palette === "orvalis";
  const u = ov ? wikiArc(f) : f / tickFrac(PHASE_TICKS.sunsetStart);
  const up = u >= 0 && u <= 1;
  const elev = up ? Math.sin(Math.PI * u) : -0.2;
  const az = Math.PI * Math.min(1, Math.max(0, u));
  const d = [Math.cos(az), Math.max(elev, -0.2) + 0.05, -0.35];
  const m = Math.hypot(d[0], d[1], d[2]);
  const T2 = f * DAY_TICKS;
  let glowK, glowDir, glow;
  if (T2 < SUNSET) {
    glowK = 0.55 + 0.45 * (1 - elev);
    glowDir = unit(d[0] / m, d[1] / m, d[2] / m);
    glow = mix(PEACH, AMBER, smooth(0, 3e3, T2));
  } else if (T2 < NIGHT) {
    glowK = 1 - 0.7 * smooth(SUNSET, NIGHT, T2);
    glowDir = unit(-1, -0.05, -0.35);
    glow = mix(AMBER, COPPER, smooth(SUNSET, NIGHT, T2));
  } else if (T2 < SUNRISE) {
    glowK = 0.3 - 0.26 * smooth(NIGHT, 16500, T2);
    glowDir = unit(-1, -0.05, -0.35);
    glow = COPPER;
  } else {
    glowK = 0.04 + 0.96 * smooth(SUNRISE, DAY_TICKS, T2);
    glowDir = unit(1, -0.05, -0.35);
    glow = mix(COPPER, PEACH, smooth(SUNRISE, DAY_TICKS, T2));
  }
  const dayK = T2 < SUNSET ? 1 : T2 < NIGHT ? 1 - smooth(SUNSET, NIGHT, T2) * 0.7 : T2 < SUNRISE ? 0.3 - 0.2 * smooth(NIGHT, 16500, T2) : 0.1 + 0.9 * smooth(SUNRISE, DAY_TICKS, T2);
  const stars = T2 < NIGHT ? 0 : T2 < 15600 ? smooth(NIGHT, 15600, T2) : T2 < 21e3 ? 1 : T2 < 22600 ? 1 - smooth(21e3, 22600, T2) : 0;
  const r = clamp01(rain), moon = arcDir((f + 0.5) % 1, ov);
  const sunA = ov ? clamp01(elev / 0.08) : Math.min(1, Math.max(0, (elev - 0.55) / 0.2)), moonA = ov ? clamp01(moon.elev / 0.08) : Math.min(1, Math.max(0, (moon.elev - 0.35) / 0.2));
  const low = 1 - clamp01(elev / 0.45), amb = a.ambient + (b.ambient - a.ambient) * k3;
  const warm = T2 < 6e3 ? 1 - smooth(0, 1800, T2) : T2 < SUNRISE ? smooth(10500, 12e3, T2) * (1 - smooth(13e3, 13800, T2)) : smooth(22200, 23e3, T2);
  const lum = 0.35 + 0.65 * clamp01((amb - 0.22) / 0.78), nightK = 1 - clamp01((amb - 0.22) / 0.4);
  const base = mix(mix([lum, lum, lum], [1 * lum, 0.62 * lum, 0.46 * lum], warm * 0.8), [0.3, 0.34, 0.52], nightK * 0.75);
  const cloudColor = mix(base, [0.75 * lum, 0.75 * lum, 0.77 * lum], r);
  const st = clamp01(storm) * r, dim = (c) => [c[0] * (1 - STORM_DIM * st), c[1] * (1 - STORM_DIM * st), c[2] * (1 - STORM_DIM * st)];
  const grey = (c, kk) => {
    const l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    return dim(mix(c, [l * 0.85, l * 0.88, l * 0.92], kk * r));
  };
  return {
    tint: mix(a.tint, b.tint, k3),
    glowDir,
    glow: grey(glow, 0.4),
    glowK: glowK * (1 - 0.4 * r),
    cool: COOL,
    coolK: 0.65 * dayK,
    haze: 0.45 + 0.55 * dayK,
    stars: stars * (1 - r),
    zenith: grey(mix(a.zenith, b.zenith, k3), 0.8),
    mid: grey(mix(a.mid, b.mid, k3), 0.8),
    horizon: grey(mix(a.horizon, b.horizon, k3), 0.75),
    fog: grey(mix(a.fog, b.fog, k3), 0.8),
    ambient: (a.ambient + (b.ambient - a.ambient) * k3) * (1 - (1 - RAIN_SKY_FACTOR) * r),
    sun: { dir: [d[0] / m, d[1] / m, d[2] / m], alpha: (up ? sunA : 0) * (1 - r) },
    moon: { dir: moon.dir, alpha: (moon.up ? moonA : 0) * (1 - r), phase: moonPhaseOf(days) },
    rain: r,
    starSky: { rot: 2 * Math.PI * f, rich: ov },
    cloud: { color: mix(cloudColor, [0.1 * lum, 0.1 * lum, 0.12 * lum], STORM_CLOUD * st), alpha: Math.min(1, 0.92 - 0.2 * nightK + 0.08 * r + 0.08 * st) },
    sunLook: { color: mix([1, 0.97, 0.86], [1, 0.62, 0.34], ov ? low * low : 0), scale: ov ? 1 + 0.45 * low : 1 }
  };
}

// src/titan/hit.ts
var INVULN_S = 0.5;
function invulnDamage(sinceHurtS, lastDamage, damage) {
  if (sinceHurtS >= INVULN_S) return damage;
  return Math.max(0, damage - lastDamage);
}
var KNOCK_SPEED = 6;
function knockFrom(fromX, fromZ, tx, tz, speed = KNOCK_SPEED) {
  const dx = tx - fromX, dz = tz - fromZ, m = Math.hypot(dx, dz);
  return m < 1e-6 ? { kx: 0, kz: 0 } : { kx: dx / m * speed, kz: dz / m * speed };
}
function knockMob(b, fromX, fromZ, scale = 1) {
  if (fromX === void 0 || fromZ === void 0) return;
  const k3 = knockFrom(fromX, fromZ, b.x, b.z, KNOCK_SPEED * scale);
  b.kx = k3.kx;
  b.kz = k3.kz;
  if (b.onGround) {
    b.vy = Math.max(b.vy, 3.2);
    b.onGround = false;
  }
}

// src/titan/flyers.ts
var isFlyer = (k3) => k3 === "passaro" || k3 === "morcego";
var FLYER = {
  passaro: { height: 0.3, wander: 10, minAlt: 1.5, maxAlt: 5, fear: 3.5, sleepFear: 2, perchRadius: 14, restS: [4, 9], lostS: 20 },
  morcego: { height: 0.9, wander: 6, minAlt: 1, maxAlt: 5, disturb: 3, roostRadius: 24, skyMax: 3, biteGapS: 1, biteRange: 1.1, damage: 1, loseRange: 16, chaseSpeed: 4.8, lostS: 20, panicS: 8 }
};
var faunaYaw2 = (dx, dz) => Math.atan2(-dx, -dz);
var PERCH_RETRY_S = 5;
var FOREVER = 1e9;
var free = (vol, x, y, z) => !isSolid(vol.get(Math.floor(x), Math.floor(y), Math.floor(z)));
var fits = (vol, x, y, z, h) => free(vol, x, y + 0.05, z) && free(vol, x, y + h / 2, z) && free(vol, x, y + h - 0.05, z);
function groundBelow(vol, x, y, z, down = 24) {
  const cx = Math.floor(x), cz = Math.floor(z);
  for (let cy = Math.floor(y); cy > Math.floor(y) - down; cy--) if (vol.get(cx, cy, cz) !== T.AIR && !isFlyThrough(vol.get(cx, cy, cz))) return cy + 1;
  return null;
}
var isFlyThrough = (id) => !isSolid(id) && id !== T.LAKE;
function flyTo(f, vol, t, speed, dt, h) {
  const b = f.body, dx = t.x - b.x, dy = t.y - b.y, dz = t.z - b.z, d = Math.hypot(dx, dy, dz);
  if (d < 1e-6) return false;
  const k3 = Math.min(speed * dt, d) / d, sx = dx * k3, sy = dy * k3, sz = dz * k3;
  if (Math.hypot(dx, dz) > 0.05) f.yaw = faunaYaw2(dx, dz);
  for (const [mx, my, mz] of [[sx, sy, sz], [sx, 0, sz], [sx, sy, 0], [0, sy, sz], [sx, 0, 0], [0, 0, sz], [0, sy, 0]]) {
    if (mx === 0 && my === 0 && mz === 0) continue;
    if (fits(vol, b.x + mx, b.y + my, b.z + mz, h)) {
      b.x += mx;
      b.y += my;
      b.z += mz;
      return true;
    }
  }
  return false;
}
function pickAirGoal(f, vol, radius, minAlt, maxAlt, h) {
  const k0 = Math.floor(f.clock * 0.37) + 1;
  for (let i = 0; i < 6; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = radius * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, g = groundBelow(vol, x, f.body.y + 8, z);
    if (g === null) continue;
    const y = g + minAlt + hash2(f.seed, k0 + i * 31, 37) * (maxAlt - minAlt);
    if (fits(vol, x, y, z, h)) return { x, y, z };
  }
  return { x: f.body.x, y: f.body.y, z: f.body.z };
}
function findLeafPerch(vol, x, y, z, radius = FLYER.passaro.perchRadius) {
  let best = null, bd = Infinity;
  const cx = Math.floor(x), cz = Math.floor(z), cy = Math.floor(y);
  for (let dx = -radius; dx <= radius; dx += 2) for (let dz = -radius; dz <= radius; dz += 2) {
    const d0 = Math.hypot(dx, dz);
    if (d0 > radius || d0 >= bd) continue;
    for (let yy = cy + 12; yy >= cy - 12; yy--) {
      if (isLeaves(vol.get(cx + dx, yy, cz + dz)) && vol.get(cx + dx, yy + 1, cz + dz) === T.AIR && vol.get(cx + dx, yy + 2, cz + dz) === T.AIR) {
        const d = Math.hypot(dx, dz, (yy - cy) * 0.5);
        if (d < bd) {
          bd = d;
          best = { x: cx + dx + 0.5, y: yy + 1, z: cz + dz + 0.5 };
        }
        break;
      }
    }
  }
  return best;
}
var isBatRoost = (vol, cx, cy, cz) => {
  if (vol.get(cx, cy, cz) !== T.AIR || vol.get(cx, cy - 1, cz) !== T.AIR) return false;
  const c = vol.get(cx, cy + 1, cz);
  return isSolid(c) && !isLeaves(c) && !isGlass(c) && c !== T.LAKE && vol.skyLight(cx, cy, cz) <= FLYER.morcego.skyMax;
};
function findBatRoost(vol, x, y, z, radius = FLYER.morcego.roostRadius) {
  let best = null, bd = Infinity;
  const cx = Math.floor(x), cz = Math.floor(z), cy = Math.floor(y);
  for (let dx = -radius; dx <= radius; dx += 2) for (let dz = -radius; dz <= radius; dz += 2) {
    const d0 = Math.hypot(dx, dz);
    if (d0 > radius || d0 >= bd) continue;
    for (let yy = cy + 12; yy >= cy - 12; yy--) {
      if (isBatRoost(vol, cx + dx, yy, cz + dz)) {
        const d = Math.hypot(dx, dz, yy - cy);
        if (d < bd) {
          bd = d;
          best = { x: cx + dx + 0.5, y: yy + 1, z: cz + dz + 0.5 };
        }
        break;
      }
    }
  }
  return best;
}
var dist2d = (f, p) => Math.hypot(f.body.x - p.x, f.body.z - p.z);
function stepFlyer(f, vol, dt, env) {
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.baby) f.baby = false;
  return f.kind === "passaro" ? stepBird(f, vol, dt, env) : stepBat(f, vol, dt, env);
}
function stepBird(f, vol, dt, env) {
  const K = FLYER.passaro, b = f.body, h = K.height, pl = env.player;
  const near = pl ? Math.hypot(b.x - pl.x, b.z - pl.z) < (f.pause > 1e6 ? K.sleepFear : K.fear) && Math.abs(b.y - pl.y) < 4 : false;
  const scare = () => {
    f.phase = "panic";
    f.t = 0;
    f.roost = void 0;
    if (pl) f.from = { x: pl.x, z: pl.z };
  };
  if (f.phase === "roost") {
    if (near) {
      scare();
      return { moving: true };
    }
    if (!env.night && f.pause > 1e6) f.pause = hash2(f.seed, Math.floor(f.clock), 61) * 8;
    f.pause -= dt;
    if (f.pause <= 0) {
      f.phase = "wander";
      f.roost = void 0;
      f.home = { x: b.x, z: b.z };
      f.goal = { x: b.x, z: b.z };
      f.gy = b.y + 2;
      f.stuck = 0;
    } else return { moving: false };
  }
  if (f.phase === "panic") {
    if (f.t >= 5) {
      f.phase = "wander";
      f.home = { x: b.x, z: b.z };
      f.gy = void 0;
      f.goal = { x: b.x, z: b.z };
      f.pause = 0;
    } else {
      const a = Math.atan2(b.z - f.from.z, b.x - f.from.x) + (hash2(f.seed, Math.floor(f.clock * 2), 41) - 0.5) * 1.2, g = groundBelow(vol, b.x, b.y + 8, b.z) ?? b.y;
      flyTo(f, vol, { x: b.x + Math.cos(a) * 5, y: Math.min(g + 6, b.y + 2.5), z: b.z + Math.sin(a) * 5 }, 5.5, dt, h);
      return { moving: true };
    }
  }
  if (env.night && !f.roost) {
    if (f.pause > 0) f.pause -= dt;
    else {
      const p = findLeafPerch(vol, b.x, b.y, b.z);
      if (p) {
        f.roost = p;
        f.lost = 0;
      } else {
        f.pause = PERCH_RETRY_S;
        f.lost = (f.lost ?? 0) + PERCH_RETRY_S;
        if (f.lost >= K.lostS) f.gone = true;
      }
    }
    if (!f.roost) return { moving: true };
  }
  if (f.roost) {
    const r = f.roost;
    if (dist2d(f, r) < 0.3 && Math.abs(b.y - r.y) < 0.4) {
      b.x = r.x;
      b.y = r.y;
      b.z = r.z;
      f.phase = "roost";
      f.pause = env.night ? FOREVER : K.restS[0] + hash2(f.seed, Math.floor(f.clock), 67) * (K.restS[1] - K.restS[0]);
      return { moving: false };
    }
    flyTo(f, vol, { x: r.x, y: r.y, z: r.z }, 3.2, dt, h);
    return { moving: true };
  }
  if (!env.night && Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.8 && Math.abs(b.y - (f.gy ?? b.y)) < 0.8) {
    f.goal = { x: b.x, z: b.z };
    f.gy = void 0;
    if (hash2(f.seed, Math.floor(f.clock) + 7, 53) < 0.3) {
      const p = findLeafPerch(vol, b.x, b.y, b.z, 10);
      if (p) {
        f.roost = p;
        return { moving: true };
      }
    }
  }
  if (f.gy === void 0 || Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.8 && Math.abs(b.y - f.gy) < 0.8 || f.stuck > 6) {
    const g = pickAirGoal(f, vol, K.wander, K.minAlt, K.maxAlt, h);
    f.goal = { x: g.x, z: g.z };
    f.gy = g.y;
    f.stuck = 0;
  }
  const moved = flyTo(f, vol, { x: f.goal.x, y: f.gy, z: f.goal.z }, 3.2, dt, h);
  f.stuck = moved ? Math.max(0, f.stuck - dt) : f.stuck + dt * 2;
  return { moving: true };
}
function stepBat(f, vol, dt, env) {
  const K = FLYER.morcego, b = f.body, h = K.height, pl = env.player;
  if (f.bite !== void 0 && f.bite > 0) f.bite -= dt;
  if (f.pause > 0 && f.phase !== "roost") f.pause -= dt;
  const flyOff = () => {
    f.phase = "wander";
    f.roost = void 0;
    f.pause = K.panicS;
    f.home = { x: b.x, z: b.z };
    f.gy = void 0;
    f.stuck = 0;
  };
  if (f.phase === "roost") {
    const r = f.roost;
    const ceil = r ? isSolid(vol.get(Math.floor(r.x), Math.floor(r.y), Math.floor(r.z))) : false;
    if (!r || !ceil || env.night || pl && Math.hypot(b.x - pl.x, b.z - pl.z) < K.disturb && Math.abs(b.y - pl.y) < 3) {
      if (pl && r) f.from = { x: pl.x, z: pl.z };
      flyOff();
      if (!r || !ceil) f.pause = 3;
    } else {
      b.y = r.y - h;
      return { moving: false };
    }
  }
  if (f.phase === "chase") {
    f.rage = (f.rage ?? 0) - dt;
    const tgt = pl, d = tgt ? Math.hypot(b.x - tgt.x, b.z - tgt.z) : Infinity;
    if (!tgt || f.rage <= 0 || d > K.loseRange) {
      f.phase = "wander";
      f.rage = 0;
      f.target = void 0;
      f.home = { x: b.x, z: b.z };
      f.gy = void 0;
      f.pause = 2;
    } else {
      const wob = Math.sin(f.clock * 9) * 0.35;
      flyTo(f, vol, { x: tgt.x, y: tgt.y + 0.9 + wob, z: tgt.z }, K.chaseSpeed, dt, h);
      let bite = false;
      if (Math.hypot(b.x - tgt.x, b.z - tgt.z) < K.biteRange && Math.abs(b.y + h / 2 - (tgt.y + 0.9)) < 1.4 && (f.bite ?? 0) <= 0) {
        bite = true;
        f.bite = K.biteGapS;
      }
      return { moving: true, bite };
    }
  }
  if (f.phase === "panic") f.phase = "wander";
  if (!env.night && f.pause <= 0 && !f.roost) {
    const r = findBatRoost(vol, b.x, b.y, b.z);
    if (r) {
      f.roost = r;
      f.lost = 0;
    } else {
      f.pause = PERCH_RETRY_S;
      f.lost = (f.lost ?? 0) + PERCH_RETRY_S;
      if (f.lost >= K.lostS) f.gone = true;
    }
  }
  if (f.roost && !env.night) {
    const r = f.roost;
    if (Math.hypot(b.x - r.x, b.z - r.z) < 0.35 && Math.abs(b.y + h - r.y) < 0.5) {
      b.x = r.x;
      b.z = r.z;
      b.y = r.y - h;
      f.phase = "roost";
      return { moving: false };
    }
    if (!flyTo(f, vol, { x: r.x, y: r.y - h, z: r.z }, K.chaseSpeed * 0.8, dt, h)) f.roost = void 0;
    return { moving: true };
  }
  if (f.roost && env.night) f.roost = void 0;
  if (f.gy === void 0 || Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.7 && Math.abs(b.y - f.gy) < 0.7 || f.stuck > 1.6) {
    const g = pickAirGoal(f, vol, K.wander, K.minAlt, K.maxAlt, h);
    f.goal = { x: g.x, z: g.z };
    f.gy = g.y;
    f.stuck = 0;
    f.home = { x: (f.home.x * 3 + b.x) / 4, z: (f.home.z * 3 + b.z) / 4 };
  }
  const moved = flyTo(f, vol, { x: f.goal.x, y: f.gy, z: f.goal.z }, K.chaseSpeed * 0.75 + Math.sin(f.clock * 5) * 0.6, dt, h);
  f.stuck = moved ? f.stuck + dt * 0.4 : f.stuck + dt * 2;
  return { moving: true };
}

// src/titan/snake.ts
var isSnake = (k3) => k3 === "cobra";
var SNAKE = {
  hp: 4,
  width: 0.7,
  height: 0.35,
  walk: 1.1,
  // passeio (m/s)
  shy: 3,
  shyWalk: 1.5,
  // a menos de `shy` m de quem chega, afasta-se a `shyWalk` m/s (devagar: o jogador anda a 4,3)
  chaseSpeed: 2.9,
  // perseguição (m/s): mais lenta que quem foge
  wander: 5,
  // raio do passeio em volta de `home`
  biteGapS: 1,
  biteRange: 1.1,
  damage: 1,
  // os do morcego (`FLYER.morcego`)
  rageS: 20,
  loseRange: 14,
  // segundos de revide e distância em que desiste
  skyMax: 14
  // floresta: luz do céu no chão ≤ 14 (copa de folhas por cima)
};
var WALK_REF2 = 4.3;
var faunaYaw3 = (dx, dz) => Math.atan2(-dx, -dz);
function pickGoal2(f, vol) {
  const k0 = Math.floor(f.clock * 0.37) + 1, y = Math.floor(f.body.y + 0.01);
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = SNAKE.wander * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, cx = Math.floor(x), cz = Math.floor(z);
    if (isSolid(vol.get(cx, y - 1, cz)) && vol.get(cx, y - 1, cz) !== T.LAKE && vol.get(cx, y, cz) === T.AIR && vol.get(cx, y + 1, cz) === T.AIR) return { x, z };
  }
  return { x: f.body.x, z: f.body.z };
}
function stepSnake(f, vol, dt, env) {
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.baby) f.baby = false;
  if (f.bite !== void 0 && f.bite > 0) f.bite -= dt;
  const b = f.body, pl = env.player;
  let dirX = 0, dirZ = 0, speed = 0, bite = false;
  const walkTo = (tx, tz, mps) => {
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d < 1e-6) return;
    dirX = dx / d;
    dirZ = dz / d;
    speed = mps / WALK_REF2;
    f.yaw = faunaYaw3(dirX, dirZ);
  };
  if (f.phase === "chase") {
    f.rage = (f.rage ?? 0) - dt;
    const d = pl ? Math.hypot(b.x - pl.x, b.z - pl.z) : Infinity;
    if (!pl || f.rage <= 0 || d > SNAKE.loseRange) {
      f.phase = "wander";
      f.rage = 0;
      f.target = void 0;
      f.home = { x: b.x, z: b.z };
      f.pause = 2;
      f.goal = { x: b.x, z: b.z };
    } else {
      walkTo(pl.x, pl.z, SNAKE.chaseSpeed);
      if (d < SNAKE.biteRange && Math.abs(b.y - pl.y) < 1.2 && (f.bite ?? 0) <= 0) {
        bite = true;
        f.bite = SNAKE.biteGapS;
      }
    }
  } else {
    if (f.phase === "panic") f.phase = "wander";
    if (pl && Math.hypot(b.x - pl.x, b.z - pl.z) < SNAKE.shy && Math.abs(b.y - pl.y) < 2) {
      walkTo(b.x + (b.x - pl.x), b.z + (b.z - pl.z), SNAKE.shyWalk);
      f.home = { x: b.x, z: b.z };
    } else if (f.pause > 0) {
      f.pause -= dt;
      f.stuck = 0;
    } else if (Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.4 || f.stuck > 5) {
      f.pause = 1.5 + 3 * hash2(f.seed, Math.floor(f.clock), 5);
      f.goal = pickGoal2(f, vol);
      f.stuck = 0;
    } else {
      walkTo(f.goal.x, f.goal.z, SNAKE.walk);
      f.stuck += dt;
    }
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: false }, dt);
  return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05, bite };
}
function findSnakeSpot(vol, x, z, y0) {
  for (let y = Math.floor(y0) + 12; y >= Math.floor(y0) - 12; y--) {
    if (vol.get(x, y - 1, z) !== T.GRASS) continue;
    if (vol.get(x, y, z) !== T.AIR || vol.get(x, y + 1, z) !== T.AIR) return null;
    return vol.skyLight(x, y, z) <= SNAKE.skyMax ? y : null;
  }
  return null;
}

// src/titan/spider.ts
var isSpider = (k3) => k3 === "aranha" || k3 === "aranhaCaverna" || k3 === "rainha";
var QUEEN = { hp: 100, width: 2.2, height: 1.2, biteRange: 2.4, damage: 6, biteGapS: 1.5, chaseSpeed: 3.6, sight: 20, leash: 14, respawnS: 600, awake: 40, minSpawnDist: 12, rageS: 30 };
var isHyena = (k3) => k3 === "hiena";
var HYENA = { hp: 16, width: 0.9, height: 1.1, biteRange: 1.5 };
var SPIDER = {
  aranha: { hp: 16, width: 1.4, height: 0.9, biteRange: 1.5 },
  aranhaCaverna: { hp: 12, width: 0.7, height: 0.5, biteRange: 1 },
  damage: 2,
  biteGapS: 1,
  // dano da Wiki (Fácil/Normal 2); intervalo adaptado
  walk: 1.2,
  chaseSpeed: 3.9,
  // passeio e perseguição (m/s)
  wander: 5,
  // raio do passeio em volta de `home`
  darkMax: 7,
  // luz (a maior entre o céu e a de bloco) ≤ isto na célula da aranha = hostil
  sight: 16,
  loseRange: 24,
  keepS: 3,
  rageS: 20,
  // vê a 16 m (Wiki); revida por `rageS` s depois de ferida
  spawnLightMax: 3
  // nasce no escuro (a Wiki pede luz 0; folga para uma tocha longe)
};
var WALK_REF3 = 4.3;
var faunaYaw4 = (dx, dz) => Math.atan2(-dx, -dz);
var spiderLight = (vol, x, y, z) => Math.max(vol.skyLight(x, y, z), vol.light(x, y, z));
function pickGoal3(f, vol) {
  const k0 = Math.floor(f.clock * 0.37) + 1, y = Math.floor(f.body.y + 0.01);
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = SPIDER.wander * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, cx = Math.floor(x), cz = Math.floor(z);
    if (isSolid(vol.get(cx, y - 1, cz)) && vol.get(cx, y - 1, cz) !== T.LAKE && vol.get(cx, y, cz) === T.AIR && vol.get(cx, y + 1, cz) === T.AIR) return { x, z };
  }
  return { x: f.body.x, z: f.body.z };
}
function stepSpider(f, vol, dt, env) {
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.baby) f.baby = false;
  if (f.bite !== void 0 && f.bite > 0) f.bite -= dt;
  const b = f.body, pl = env.player, queen = f.kind === "rainha", hyena = isHyena(f.kind), K = queen ? QUEEN : hyena ? HYENA : SPIDER[f.kind];
  const dark = queen || hyena || spiderLight(vol, Math.floor(b.x), Math.floor(b.y + 0.1), Math.floor(b.z)) <= SPIDER.darkMax;
  const d = pl ? Math.hypot(b.x - pl.x, b.z - pl.z) : Infinity;
  const sight = queen ? QUEEN.sight : SPIDER.sight, leashed = queen && Math.hypot(b.x - f.home.x, b.z - f.home.z) > QUEEN.leash;
  const sees = !!pl && dark && !leashed && d <= sight && Math.abs(b.y - pl.y) < 6;
  if (sees && f.phase !== "chase") {
    f.phase = "chase";
    f.rage = SPIDER.keepS;
  }
  let dirX = 0, dirZ = 0, speed = 0, bite = false, jump = false;
  const walkTo = (tx, tz, mps) => {
    const dx = tx - b.x, dz = tz - b.z, dd = Math.hypot(dx, dz);
    if (dd < 1e-6) return;
    dirX = dx / dd;
    dirZ = dz / dd;
    speed = mps / WALK_REF3;
    f.yaw = faunaYaw4(dirX, dirZ);
  };
  if (f.phase === "chase") {
    if (sees) f.rage = Math.max(f.rage ?? 0, SPIDER.keepS);
    f.rage = (f.rage ?? 0) - dt;
    if (!pl || f.rage <= 0 || d > SPIDER.loseRange || leashed) {
      f.phase = "wander";
      f.rage = 0;
      f.target = void 0;
      if (!queen) f.home = { x: b.x, z: b.z };
      f.pause = 0;
      f.goal = queen ? { x: f.home.x, z: f.home.z } : { x: b.x, z: b.z };
    } else {
      walkTo(pl.x, pl.z, queen ? QUEEN.chaseSpeed : SPIDER.chaseSpeed);
      jump = b.onGround && Math.hypot(b.vx, b.vz) < 0.3;
      if (d < K.biteRange && Math.abs(b.y - pl.y) < 1.4 && (f.bite ?? 0) <= 0) {
        bite = true;
        f.bite = queen ? QUEEN.biteGapS : SPIDER.biteGapS;
      }
    }
  } else {
    if (f.phase === "panic") f.phase = "wander";
    if (f.pause > 0) {
      f.pause -= dt;
      f.stuck = 0;
    } else if (Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.4 || f.stuck > 5) {
      f.pause = 1.5 + 3 * hash2(f.seed, Math.floor(f.clock), 5);
      f.goal = pickGoal3(f, vol);
      f.stuck = 0;
    } else {
      walkTo(f.goal.x, f.goal.z, SPIDER.walk);
      f.stuck += dt;
    }
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump }, dt);
  return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05, bite };
}
function findSpiderSpot(vol, x, z, y0, lightMax = SPIDER.spawnLightMax) {
  const inHall = vol.gen.inHall;
  if (!inHall) return null;
  for (let y = Math.floor(y0) + 10; y >= Math.floor(y0) - 10; y--) {
    const below = vol.get(x, y - 1, z);
    if (!isSolid(below) || below === T.LAKE) continue;
    if (vol.get(x, y, z) !== T.AIR || vol.get(x, y + 1, z) !== T.AIR || !inHall.call(vol.gen, x, y, z)) return null;
    return spiderLight(vol, x, y, z) <= lightMax ? y : null;
  }
  return null;
}

// src/titan/aquatic.ts
var isFish = (k3) => k3 === "salmao" || k3 === "tubarao";
var isShark = (k3) => k3 === "tubarao";
var SHARK = {
  seaRadius: 12,
  seaMin: 7,
  // só no mar (ADR 0259): água aberta num raio de 12 m em pelo menos 7 de 8 direções (lago pequeno não conta)
  hp: QUEEN.hp,
  width: 1.2,
  height: 1,
  swim: 1.6,
  chase: 3.6,
  wander: 8,
  // m/s e m: a perseguição fica abaixo do nado do jogador sprintando? não: o jogador nada a 2,2 — ele alcança, mas sai da água para se salvar
  sight: 20,
  loseRange: 30,
  keepS: 3,
  rageS: 30,
  biteRange: 2.4,
  damage: QUEEN.damage,
  biteGapS: QUEEN.biteGapS,
  spawnDepth: 4
  // profundidade mínima de água para nascer (mar e lagos)
};
var FISH = {
  salmao: { hp: 3, width: 0.6, height: 0.5, swim: 1.4, flee: 3.4, shy: 5, wander: 5 },
  // m/s e m
  dryS: 4,
  // segundos fora d'água até sumir (a Wiki: o salmão sufoca)
  fall: 12,
  // gravidade fora d'água (m/s²)
  pauseS: 1.2,
  // pausa média entre destinos
  schoolMax: 5,
  // membros do cardume por nascimento (a Wiki: grupos de 1 a 5)
  spawnDepth: 2
  // profundidade mínima de água para nascer (células)
};
var faunaYaw5 = (dx, dz) => Math.atan2(-dx, -dz);
var wet = (vol, x, y, z) => isLiquidCell(vol.get(Math.floor(x), Math.floor(y), Math.floor(z)));
function pickGoal4(f, vol, r0) {
  const k0 = Math.floor(f.clock * 0.37) + 1;
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = r0 * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, y = f.body.y + (hash2(f.seed, k0 + i * 31, 37) - 0.5) * 3;
    if (wet(vol, x, y + 0.25, z)) return { x, y, z };
  }
  return null;
}
function stepFish(f, vol, dt, env) {
  const shark = isShark(f.kind), K = shark ? { ...FISH.salmao, ...SHARK, flee: SHARK.chase, shy: 0 } : FISH.salmao, b = f.body, pl = env.player;
  if (f.bite !== void 0 && f.bite > 0) f.bite -= dt;
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.baby) f.baby = false;
  const inWater = wet(vol, b.x, b.y + K.height / 2, b.z);
  b.inLiquid = inWater;
  if (!inWater) {
    f.lost = (f.lost ?? 0) + dt;
    if (f.lost > FISH.dryS) f.gone = true;
    b.vy -= FISH.fall * dt;
    const ny = b.y + b.vy * dt;
    let land = null;
    for (let cy2 = Math.floor(b.y); cy2 >= Math.floor(ny) && land === null; cy2--) if (isSolid(vol.get(Math.floor(b.x), cy2, Math.floor(b.z)))) land = cy2 + 1;
    if (land !== null) {
      b.y = Math.max(ny, land);
      b.vy = 0;
    } else b.y = ny;
    return { moving: false };
  }
  f.lost = 0;
  b.vy = 0;
  let dx = 0, dy = 0, dz = 0, mps = 0, bite = false;
  const near = pl ? Math.hypot(b.x - pl.x, b.y - pl.y, b.z - pl.z) : Infinity;
  if (shark) {
    const sees = !!pl && near <= SHARK.sight;
    if (sees && f.phase !== "chase") {
      f.phase = "chase";
      f.rage = SHARK.keepS;
    }
    if (f.phase === "chase") {
      if (sees) f.rage = Math.max(f.rage ?? 0, SHARK.keepS);
      f.rage = (f.rage ?? 0) - dt;
      if (!pl || f.rage <= 0 || near > SHARK.loseRange) {
        f.phase = "wander";
        f.rage = 0;
        f.target = void 0;
        f.home = { x: b.x, z: b.z };
        f.goal = { x: b.x, z: b.z };
        f.gy = b.y;
        f.pause = 1;
      } else {
        dx = pl.x - b.x;
        dy = pl.y + 0.6 - (b.y + K.height / 2);
        dz = pl.z - b.z;
        mps = SHARK.chase;
        if (near < SHARK.biteRange && (f.bite ?? 0) <= 0) {
          bite = true;
          f.bite = SHARK.biteGapS;
        }
      }
    }
  }
  if (shark && f.phase === "chase") {
  } else if (f.phase === "panic") {
    if (f.t >= 4) {
      f.phase = "wander";
      f.home = { x: b.x, z: b.z };
      f.goal = { x: b.x, z: b.z };
      f.gy = b.y;
      f.pause = 0.5;
      f.t = 0;
    } else {
      dx = b.x - f.from.x;
      dz = b.z - f.from.z;
      mps = K.flee;
    }
  } else if (near < K.shy) {
    dx = b.x - pl.x;
    dy = (b.y - pl.y) * 0.4;
    dz = b.z - pl.z;
    mps = K.flee;
    f.home = { x: b.x, z: b.z };
    f.pause = 0;
  } else if (f.pause > 0) f.pause -= dt;
  else {
    const gy = f.gy ?? b.y;
    if (Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.4 && Math.abs(b.y - gy) < 0.4 || f.stuck > 5) {
      f.pause = FISH.pauseS * (0.5 + hash2(f.seed, Math.floor(f.clock), 5));
      f.stuck = 0;
      const g = pickGoal4(f, vol, K.wander);
      if (g) {
        f.goal = { x: g.x, z: g.z };
        f.gy = g.y;
      }
    } else {
      dx = f.goal.x - b.x;
      dy = gy - b.y;
      dz = f.goal.z - b.z;
      mps = K.swim;
      f.stuck += dt;
    }
  }
  const d = Math.hypot(dx, dy, dz);
  if (d < 1e-6 || mps <= 0) return { moving: false, bite };
  const sx = dx / d * mps * dt, sy = dy / d * mps * dt, sz = dz / d * mps * dt;
  if (Math.hypot(dx, dz) > 1e-6) f.yaw = faunaYaw5(dx, dz);
  let moved = false;
  const cy = K.height / 2;
  if (wet(vol, b.x + sx, b.y + cy, b.z)) {
    b.x += sx;
    moved = true;
  }
  if (wet(vol, b.x, b.y + cy, b.z + sz)) {
    b.z += sz;
    moved = true;
  }
  if (wet(vol, b.x, b.y + sy, b.z) && wet(vol, b.x, b.y + sy + K.height, b.z)) {
    b.y += sy;
    moved = true;
  }
  if (!moved) f.stuck += dt;
  if (b.kx || b.kz) {
    const kx = (b.kx ?? 0) * dt, kz = (b.kz ?? 0) * dt;
    if (wet(vol, b.x + kx, b.y + cy, b.z)) b.x += kx;
    if (wet(vol, b.x, b.y + cy, b.z + kz)) b.z += kz;
    const dec = Math.pow(KNOCK_DECAY, dt);
    b.kx = (b.kx ?? 0) * dec;
    b.kz = (b.kz ?? 0) * dec;
    if (Math.abs(b.kx) < 0.05) b.kx = 0;
    if (Math.abs(b.kz) < 0.05) b.kz = 0;
  }
  return { moving: moved, bite };
}
function findWaterSpot(vol, x, z, y0, minDepth, below) {
  for (let y = Math.floor(y0) + 12; y >= Math.floor(y0) - 12; y--) {
    if (!isLiquidCell(vol.get(x, y, z))) continue;
    if (isLiquidCell(vol.get(x, y + 1, z))) return null;
    let depth = 0;
    while (isLiquidCell(vol.get(x, y - depth, z)) && depth < 64) depth++;
    return depth >= minDepth ? y - Math.min(below, depth - 1) : null;
  }
  return null;
}
function isOpenSea(vol, x, y, z) {
  let n = 0;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    if (isLiquidCell(vol.get(Math.floor(x + Math.cos(a) * SHARK.seaRadius), y, Math.floor(z + Math.sin(a) * SHARK.seaRadius)))) n++;
  }
  return n >= SHARK.seaMin;
}

// src/titan/fauna.ts
var FAUNA_KINDS = {
  porco: { name: "Porco", hp: 10, width: 0.9, height: 0.9, walk: 1.3, panic: 1.25, weight: 10 },
  vaca: { name: "Vaca", hp: 10, width: 0.9, height: 1.4, walk: 1.1, panic: 1.25, weight: 8 },
  ovelha: { name: "Ovelha", hp: 8, width: 0.9, height: 1.3, walk: 1.2, panic: 1.25, weight: 12 },
  galinha: { name: "Galinha", hp: 4, width: 0.4, height: 0.7, walk: 1.3, panic: 1.4, weight: 10 },
  // Voadores (ADR 0206): fauna ambiente, nascem em volta de quem joga (`flyers.ts`), não entram na geração por chunk nem no save; `walk` = voo em m/s.
  passaro: { name: "Passarinho", hp: 4, width: 0.3, height: 0.3, walk: 3.2, panic: 1.7, weight: 0 },
  morcego: { name: "Morcego", hp: 6, width: 0.5, height: 0.9, walk: 3.5, panic: 1.3, weight: 0 },
  // Wiki (Bat): vida 6, caixa 0,5 × 0,9
  cobra: { name: "Cobra", hp: SNAKE.hp, width: SNAKE.width, height: SNAKE.height, walk: SNAKE.walk, panic: 1, weight: 0 },
  // ADR 0238: ambiente de floresta no chão (`snake.ts`); não é da Wiki
  // Aranhas (ADR 0249, Wiki): ambiente das profundezas da Costa (`spider.ts`); vida e caixa da Wiki
  aranha: { name: "Aranha", hp: SPIDER.aranha.hp, width: SPIDER.aranha.width, height: SPIDER.aranha.height, walk: SPIDER.walk, panic: 1, weight: 0 },
  aranhaCaverna: { name: "Aranha-da-caverna", hp: SPIDER.aranhaCaverna.hp, width: SPIDER.aranhaCaverna.width, height: SPIDER.aranhaCaverna.height, walk: SPIDER.walk, panic: 1, weight: 0 },
  salmao: { name: "Salm\xE3o", hp: FISH.salmao.hp, width: FISH.salmao.width, height: FISH.salmao.height, walk: FISH.salmao.swim, panic: 1, weight: 0 },
  // ADR 0255: peixe ambiente (`aquatic.ts`); vida da Wiki
  esquilo: { name: "Esquilo", hp: CRITTER.esquilo.hp, width: CRITTER.esquilo.width, height: CRITTER.esquilo.height, walk: CRITTER.esquilo.walk, panic: 1, weight: 0 },
  // ADR 0255: ambiente de floresta e vila (`critters.ts`)
  gato: { name: "Gato", hp: CRITTER.gato.hp, width: CRITTER.gato.width, height: CRITTER.gato.height, walk: CRITTER.gato.walk, panic: 1, weight: 0 },
  // ADR 0255: só na vila; vida e caixa da Wiki
  hiena: { name: "Hiena", hp: HYENA.hp, width: HYENA.width, height: HYENA.height, walk: SPIDER.walk, panic: 1, weight: 0 },
  // ADR 0255: da caverna, vida e dano da aranha comum
  tubarao: { name: "Tubar\xE3o", hp: SHARK.hp, width: SHARK.width, height: SHARK.height, walk: SHARK.swim, panic: 1, weight: 0 },
  // ADR 0255: água funda, vida e dano da Rainha
  rainha: { name: "Rainha das Aranhas", hp: QUEEN.hp, width: QUEEN.width, height: QUEEN.height, walk: SPIDER.walk, panic: 1, weight: 0 }
  // ADR 0251: chefe da câmara do labirinto
};
var FAUNA_ORDER = ["ovelha", "galinha", "porco", "vaca"];
var GROUP_SIZE = 4;
var GROUP_SPREAD = 4;
var GROUP_CHANCE = 0.1;
var GROUP_CHANCE_V3 = 0.4;
var groupChanceFor = (version) => version >= 4 ? GROUP_CHANCE : GROUP_CHANCE_V3;
var PANIC_S = 5;
var BAT_RAGE_S = 10;
var isAmbient = (k3) => isFlyer(k3) || isSnake(k3) || isSpider(k3) || isFish(k3) || isCritter(k3) || isHyena(k3);
var revides = (k3) => k3 === "morcego" || isSnake(k3) || isSpider(k3) || isHyena(k3) || isShark(k3);
var biteOf = (k3) => isShark(k3) ? { damage: SHARK.damage, hurt: "tubarao", msg: "O tubar\xE3o te mordeu." } : isHyena(k3) ? { damage: SPIDER.damage, hurt: "hiena", msg: "A hiena te mordeu." } : k3 === "rainha" ? { damage: QUEEN.damage, hurt: "rainha", msg: "A Rainha das Aranhas te mordeu." } : isSpider(k3) ? { damage: SPIDER.damage, hurt: "aranha", msg: k3 === "aranha" ? "A aranha te mordeu." : "A aranha-da-caverna te mordeu." } : isSnake(k3) ? { damage: SNAKE.damage, hurt: "cobra", msg: "A cobra te mordeu." } : { damage: FLYER.morcego.damage, hurt: "morcego", msg: "O morcego te mordeu." };
var WALK_REF4 = 4.3;
var WANDER_RADIUS = 6;
var SPAWN_MIN_Y = 64;
var LOVE_S = 30;
var BREED_COOLDOWN_S = 300;
var GROW_S = 1200;
var GROW_FEED = 0.1;
var MATE_RANGE = 8;
var MATE_TOUCH = 1.2;
var MAX_FAUNA = 200;
var BABY_SCALE = 0.5;
var BREED_FOOD = {
  porco: [Item.CENOURA, Item.BATATA, Item.BETERRABA],
  vaca: [Item.TRIGO],
  ovelha: [Item.TRIGO],
  passaro: [],
  morcego: [],
  cobra: [],
  aranha: [],
  aranhaCaverna: [],
  rainha: [],
  salmao: [],
  esquilo: [],
  gato: [Item.SALMAO_CRU],
  hiena: [],
  tubarao: [],
  // o gato cruza só domesticado e do mesmo dono, com salmão cru (ADR 0259); voadores e a cobra não cruzam (Wiki: morcego não se reproduz; ADR 0206)
  galinha: [Item.SEMENTE_TRIGO, Item.SEMENTE_BETERRABA, Item.SEMENTE_ABOBORA, Item.SEMENTE_MELANCIA]
  // Wiki: sementes de trigo, beterraba, abóbora e melancia (ADR 0160, Fase 4)
};
var isBreedFood = (kind, item) => !!item && BREED_FOOD[kind].includes(item);
var hasFauna = (g) => g.world === "orvalis" && g.version >= 3;
function faunaSpecs(g) {
  if (!hasFauna(g)) return [];
  const chance = groupChanceFor(g.version), out = [], total = FAUNA_ORDER.reduce((a, k3) => a + FAUNA_KINDS[k3].weight, 0);
  for (let cx = Math.floor(g.region.min / 16); cx < Math.ceil(g.region.max / 16); cx++) for (let cz = Math.floor(g.region.min / 16); cz < Math.ceil(g.region.max / 16); cz++) {
    const key2 = Math.imul(cx + 64, 4093) + (cz + 64);
    for (let n = 0; n < 3 && hash2(g.seed, key2, 9100 + n * 17) < chance; n++) {
      let pick = hash2(g.seed, key2, 9101 + n * 17) * total, kind = FAUNA_ORDER[0];
      for (const k3 of FAUNA_ORDER) {
        pick -= FAUNA_KINDS[k3].weight;
        if (pick < 0) {
          kind = k3;
          break;
        }
      }
      const ox = cx * 16 + Math.floor(hash2(g.seed, key2, 9102 + n * 17) * 16), oz = cz * 16 + Math.floor(hash2(g.seed, key2, 9103 + n * 17) * 16);
      for (let m = 0; m < GROUP_SIZE; m++) {
        const x = ox + Math.floor(hash2(g.seed, key2, 9200 + n * 31 + m * 2) * (2 * GROUP_SPREAD + 1)) - GROUP_SPREAD, z = oz + Math.floor(hash2(g.seed, key2, 9201 + n * 31 + m * 2) * (2 * GROUP_SPREAD + 1)) - GROUP_SPREAD;
        if (!g.inRegion(x, z)) continue;
        const top = g.column(x, z).top;
        if (top < SPAWN_MIN_Y || g.blockAt(x, top, z) !== T.GRASS || g.blockAt(x, top + 1, z) !== T.AIR || g.blockAt(x, top + 2, z) !== T.AIR) continue;
        out.push({ id: `f${cx}_${cz}_${n}_${m}`, kind, x, y: top + 1, z });
      }
    }
  }
  for (const f of g.farmFauna ?? []) out.push({ id: f.id, kind: f.kind, x: f.x, y: f.y, z: f.z });
  return out;
}
var faunaYaw6 = (dx, dz) => Math.atan2(-dx, -dz);
function newFauna(sp, seed) {
  const hx = sp.x + 0.5, hz = sp.z + 0.5, salt = [...sp.id].reduce((a, ch) => Math.imul(a, 31) + ch.charCodeAt(0) >>> 0, 7);
  return { id: sp.id, kind: sp.kind, body: newBody(hx, sp.y, hz), yaw: hash2(seed, salt, 3) * Math.PI * 2, phase: "wander", t: 0, home: { x: hx, z: hz }, goal: { x: hx, z: hz }, pause: 0.5 + 2 * hash2(seed, salt, 4), stuck: 0, hp: FAUNA_KINDS[sp.kind].hp, hurt: 99, from: { x: hx, z: hz }, clock: 0, seed: (seed >>> 0) + salt >>> 0, baby: false, grow: 0, love: 0, rest: 0 };
}
var newFaunaFromSpecs = (specs, seed) => specs.map((sp) => newFauna(sp, seed));
function pickGoal5(f, vol) {
  const k0 = Math.floor(f.clock * 0.37) + 1, y = Math.floor(f.body.y + 0.01);
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = WANDER_RADIUS * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, cx = Math.floor(x), cz = Math.floor(z);
    if (isSolid(vol.get(cx, y - 1, cz)) && vol.get(cx, y - 1, cz) !== T.LAKE && vol.get(cx, y, cz) === T.AIR && vol.get(cx, y + 1, cz) === T.AIR) return { x, z };
  }
  return { x: f.body.x, z: f.body.z };
}
function stepFauna(f, vol, dt, env) {
  if (isFlyer(f.kind)) return stepFlyer(f, vol, dt, env ?? { night: false, player: null });
  if (isSnake(f.kind)) return stepSnake(f, vol, dt, env ?? { night: false, player: null });
  if (isSpider(f.kind) || isHyena(f.kind)) return stepSpider(f, vol, dt, env ?? { night: false, player: null });
  if (isCritter(f.kind)) return stepCritter(f, vol, dt, env ?? { night: false, player: null });
  if (isFish(f.kind)) return stepFish(f, vol, dt, env ?? { night: false, player: null });
  const K = FAUNA_KINDS[f.kind];
  f.clock += dt;
  f.t += dt;
  f.hurt += dt;
  if (f.love > 0) f.love = Math.max(0, f.love - dt);
  if (f.rest > 0) f.rest = Math.max(0, f.rest - dt);
  if (f.baby) {
    f.grow -= dt;
    if (f.grow <= 0) {
      f.baby = false;
      f.grow = 0;
      f.hp = FAUNA_KINDS[f.kind].hp;
    }
  }
  const b = f.body;
  let dirX = 0, dirZ = 0, speed = 0;
  const walkTo = (tx, tz, mps) => {
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d < 1e-6) return;
    dirX = dx / d;
    dirZ = dz / d;
    speed = mps / WALK_REF4;
    f.yaw = faunaYaw6(dirX, dirZ);
  };
  if (f.phase === "panic") {
    if (f.t >= PANIC_S) {
      f.home = { x: b.x, z: b.z };
      f.pause = 0.8;
      f.phase = "wander";
      f.t = 0;
    } else {
      const away = Math.atan2(b.z - f.from.z, b.x - f.from.x) + (hash2(f.seed, Math.floor(f.clock * 1.4), 41) - 0.5) * 1.2;
      walkTo(b.x + Math.cos(away) * 4, b.z + Math.sin(away) * 4, K.walk * K.panic);
    }
  } else if (f.pause > 0) {
    f.pause -= dt;
    f.stuck = 0;
  } else if (Math.hypot(b.x - f.goal.x, b.z - f.goal.z) < 0.4 || f.stuck > 5) {
    f.pause = 1.5 + 3 * hash2(f.seed, Math.floor(f.clock), 5);
    f.goal = pickGoal5(f, vol);
    f.stuck = 0;
  } else {
    walkTo(f.goal.x, f.goal.z, K.walk);
    f.stuck += dt;
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: false }, dt);
  return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05 };
}
function hurtFauna(f, damage, fromX, fromZ, knock = 1) {
  const dealt = invulnDamage(f.hurt, f.lastDmg ?? 0, damage);
  if (dealt <= 0) return { dead: false, dealt: 0 };
  f.lastDmg = damage;
  knockMob(f.body, fromX, fromZ, knock);
  f.hp = Math.max(0, f.hp - dealt);
  f.hurt = 0;
  f.t = 0;
  f.from = { x: fromX, z: fromZ };
  if (revides(f.kind)) {
    f.phase = "chase";
    f.rage = isShark(f.kind) ? SHARK.rageS : isSpider(f.kind) || isHyena(f.kind) ? SPIDER.rageS : isSnake(f.kind) ? SNAKE.rageS : BAT_RAGE_S;
    f.roost = void 0;
  } else {
    f.phase = "panic";
    f.roost = void 0;
  }
  return { dead: f.hp <= 0, dealt };
}
var faunaBox = (f) => {
  const K = FAUNA_KINDS[f.kind], k3 = f.baby ? BABY_SCALE : 1, h = K.width * k3 / 2;
  return { x0: f.body.x - h, y0: f.body.y, z0: f.body.z - h, x1: f.body.x + h, y1: f.body.y + K.height * k3, z1: f.body.z + h };
};
function rayAabb(ox, oy, oz, dx, dy, dz, bx) {
  let t0 = 0, t1 = Infinity;
  for (const [o, d, lo, hi] of [[ox, dx, bx.x0, bx.x1], [oy, dy, bx.y0, bx.y1], [oz, dz, bx.z0, bx.z1]]) {
    if (Math.abs(d) < 1e-9) {
      if (o < lo || o > hi) return null;
      continue;
    }
    let a = (lo - o) / d, c = (hi - o) / d;
    if (a > c) [a, c] = [c, a];
    t0 = Math.max(t0, a);
    t1 = Math.min(t1, c);
    if (t0 > t1) return null;
  }
  return t0;
}
function faunaLoot(kind, seed, roll2, baby = false) {
  if (baby) return [];
  const r = (i, lo, hi) => lo + Math.floor(hash2(seed, roll2, 700 + i) * (hi - lo + 1));
  const out = [];
  const add = (item, count) => {
    if (count > 0) out.push({ item, count });
  };
  if (kind === "morcego" || kind === "cobra") return out;
  if (kind === "rainha") {
    add(Item.FIO, r(3, 6, 10));
    add(Item.OLHO_ARANHA, r(4, 2, 4));
    return out;
  }
  if (isSpider(kind)) {
    add(Item.FIO, r(2, 0, 2));
    if (hash2(seed, roll2, 711) < 1 / 3) add(Item.OLHO_ARANHA, 1);
    return out;
  }
  if (isShark(kind)) {
    add(Item.CARNE_TUBARAO, r(6, 1, 3));
    return out;
  }
  if (isHyena(kind)) {
    add(Item.CARNE_HIENA, r(5, 1, 2));
    return out;
  }
  if (isCritter(kind)) return out;
  if (kind === "salmao") {
    add(Item.SALMAO_CRU, 1);
    return out;
  }
  if (kind === "passaro") {
    if (hash2(seed, roll2, 710) < 0.5) add(Item.PENA, 1);
    return out;
  }
  if (kind === "porco") add(Item.PORCO_CRU, r(0, 1, 3));
  else if (kind === "vaca") {
    add(Item.COURO, r(0, 0, 2));
    add(Item.BOVINA_CRUA, r(1, 1, 3));
  } else if (kind === "ovelha") {
    add(Item.LA, 1);
    add(Item.CARNEIRO_CRU, r(0, 1, 2));
  } else {
    add(Item.PENA, r(0, 0, 2));
    add(Item.FRANGO_CRU, 1);
  }
  return out;
}
var maxHp = (f) => f.baby ? Math.ceil(FAUNA_KINDS[f.kind].hp / 2) : FAUNA_KINDS[f.kind].hp;
function newBaby(a, b, n) {
  const x = (a.body.x + b.body.x) / 2, z = (a.body.z + b.body.z) / 2;
  const f = newFauna({ id: `${a.id}~${n}`, kind: a.kind, x: Math.floor(x), y: a.body.y, z: Math.floor(z) }, a.seed);
  f.body.x = x;
  f.body.z = z;
  f.body.y = Math.max(a.body.y, b.body.y);
  f.baby = true;
  f.grow = GROW_S;
  f.hp = maxHp(f);
  if (a.kind === "gato") f.owner = a.owner;
  return f;
}
function feedFauna(f, item) {
  if (!isBreedFood(f.kind, item)) return { ok: false, reason: "food" };
  if (f.baby) {
    f.grow = Math.max(0, f.grow * (1 - GROW_FEED));
    return { ok: true, effect: "grow" };
  }
  if (f.love > 0) return { ok: false, reason: "love" };
  if (f.rest > 0) return { ok: false, reason: "rest" };
  f.love = LOVE_S;
  return { ok: true, effect: "love" };
}
function tickBreeding(list, counter) {
  const born = [];
  const dist3 = (a, b) => Math.hypot(a.body.x - b.body.x, a.body.z - b.body.z);
  for (const a of list) {
    if (a.baby || a.love <= 0 || a.phase === "panic") continue;
    let mate = null;
    for (const b of list) if (b !== a && !b.baby && b.kind === a.kind && (a.kind !== "gato" || a.owner !== void 0 && a.owner === b.owner) && b.love > 0 && b.phase !== "panic" && Math.abs(b.body.y - a.body.y) < 2 && (!mate || dist3(a, b) < dist3(a, mate))) mate = b;
    if (!mate || dist3(a, mate) > MATE_RANGE) continue;
    if (dist3(a, mate) <= MATE_TOUCH) {
      if (list.length + born.length >= MAX_FAUNA) continue;
      if (a.kind === "gato" && list.reduce((n, c) => n + (c.kind === "gato" && c.owner === a.owner ? 1 : 0), 0) + born.filter((c) => c.kind === "gato" && c.owner === a.owner).length >= CAT_MAX_PER_OWNER) continue;
      const baby = newBaby(a, mate, counter.n++);
      a.love = 0;
      mate.love = 0;
      a.rest = BREED_COOLDOWN_S;
      mate.rest = BREED_COOLDOWN_S;
      born.push(baby);
    } else {
      a.goal = { x: mate.body.x, z: mate.body.z };
      a.pause = 0;
      a.stuck = 0;
    }
  }
  for (const f of list) {
    if (!f.baby) continue;
    let adult = null;
    for (const b of list) if (!b.baby && b.kind === f.kind && dist3(f, b) <= 12 && (!adult || dist3(f, b) < dist3(f, adult))) adult = b;
    if (adult && dist3(f, adult) > 2.5) {
      f.goal = { x: adult.body.x, z: adult.body.z };
      f.pause = 0;
      f.stuck = 0;
    }
  }
  list.push(...born);
  return born;
}
var r2 = (n) => Math.round(n * 100) / 100;
var faunaToData = (list) => list.filter((f) => !isAmbient(f.kind) || f.kind === "gato" && f.owner !== void 0).map((f) => ({ id: f.id, k: f.kind, x: r2(f.body.x), y: r2(f.body.y), z: r2(f.body.z), hp: f.hp, ...f.baby ? { b: 1, g: r2(f.grow) } : {}, ...f.rest > 0 ? { r: r2(f.rest) } : {}, ...f.kind === "gato" && f.owner !== void 0 ? { o: f.owner === "eu" ? 1 : f.owner, ...f.sit ? { s: 1 } : {} } : {} }));
function faunaFromData(raw, seed, inRegion2) {
  if (!Array.isArray(raw)) return null;
  const out = [], ids = /* @__PURE__ */ new Set(), num3 = (v) => typeof v === "number" && Number.isFinite(v);
  for (const d of raw) {
    if (out.length >= MAX_FAUNA) break;
    if (!d || typeof d.id !== "string" || d.id.length > 64 || ids.has(d.id) || !(d.k && d.k in FAUNA_KINDS) || !num3(d.x) || !num3(d.y) || !num3(d.z) || !inRegion2(Math.floor(d.x), Math.floor(d.z))) continue;
    const f = newFauna({ id: d.id, kind: d.k, x: Math.floor(d.x), y: Math.floor(d.y), z: Math.floor(d.z) }, seed);
    f.body.x = d.x;
    f.body.y = d.y;
    f.body.z = d.z;
    if (d.b === 1) {
      f.baby = true;
      f.grow = num3(d.g) ? Math.min(GROW_S, Math.max(1, d.g)) : GROW_S;
    }
    f.hp = num3(d.hp) ? Math.min(maxHp(f), Math.max(1, Math.round(d.hp))) : maxHp(f);
    if (d.k === "gato" && (d.o === 1 || typeof d.o === "string" && d.o.length > 0 && d.o.length <= 40)) {
      f.owner = d.o === 1 ? "eu" : d.o;
      if (d.s === 1) f.sit = true;
    } else if (isAmbient(d.k)) continue;
    if (num3(d.r)) f.rest = Math.min(BREED_COOLDOWN_S, Math.max(0, d.r));
    ids.add(d.id);
    out.push(f);
  }
  return out;
}

// src/titan/grunho.ts
var GRUNHO = {
  hp: 20,
  damage: 3,
  /** Pausa mínima entre o início de um golpe e o seguinte (s). */
  hitIntervalS: 1,
  // combate rápido (ADR 0189); era 1,5 s
  /** Duração do gesto do golpe (s) e o instante em que a clava acerta. */
  swingS: 0.4,
  hitAtS: 0.22,
  // era 0,5 / 0,3 s
  /** Alcance para começar o golpe e para ele ainda acertar (m, entre os pés). */
  reach: 1.6,
  hitReach: 2,
  /** Avisa o viajante a este raio (m) e não persegue além deste raio **da fogueira**. */
  alertRadius: 12,
  chaseRadius: 25,
  /** Passeio em volta do lugar dele na roda (m) e as velocidades (m/s): o jogador anda 4,3 e corre 5,6, então dá para fugir. */
  wanderRadius: 1.5,
  walk: 1,
  run: 3,
  /** Caixa de acerto (m): largura × altura. */
  width: 0.8,
  height: 1.6,
  // caixa de golpe do corpo Guardião (ADR 0151; era 0,7 × 1,4)
  /** Depois de abatido, volta em tantos segundos. */
  respawnS: 600,
  /** Chance de soltar a Clava de Madeira ao ser abatido (ADR 0148; o sorteio é da seed, do goblin e do instante). */
  dropChance: 0.25,
  /** Investida (ADR 0193): a cada `lungeEvery`-ésimo ataque seguido ele avisa `lungeWindupS` s (braços para o alto), salta `lungeSpeed` m/s por `lungeS` s (~2,5 m) e acerta `lungeDamage` se chega a `lungeHitReach` m. Começa a até `lungeTrigger` m do alvo. */
  lungeEvery: 3,
  lungeWindupS: 0.3,
  lungeS: 0.25,
  lungeSpeed: 11,
  lungeDamage: 4,
  lungeHitReach: 1.4,
  lungeTrigger: 3.5,
  lungeKnock: 1.8
};
var WALK_REF5 = 4.3;
function newGrunho(sp, seed) {
  const hx = sp.x + 0.5, hz = sp.z + 0.5, cx = sp.campX + 0.5, cz = sp.campZ + 0.5;
  const salt = [...sp.id].reduce((a, ch) => Math.imul(a, 31) + ch.charCodeAt(0) >>> 0, 7);
  return { id: sp.id, camp: { x: cx, z: cz }, body: newBody(hx, sp.y, hz), yaw: faunaYaw6(cx - hx, cz - hz), phase: "wander", t: 0, home: { x: hx, z: hz }, goal: { x: hx, z: hz }, pause: 0.5 + 2 * hash2(seed, salt, 7), stuck: 0, hp: GRUNHO.hp, hurt: 99, cooldown: 0, swing: -1, hitDone: false, target: null, deadFor: 0, clock: hash2(seed, salt, 5) * 10, seed: salt };
}
var grunhoSpecs = (g) => (g.camps ?? []).flatMap((c) => c.slots.map((s, i) => ({ id: `g:${c.id}:${i}`, x: s.x, y: s.y, z: s.z, campX: c.x, campZ: c.z })));
var newGrunhosFromSpecs = (specs, seed) => specs.map((sp) => newGrunho(sp, seed));
var dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
function stepGrunho(g, vol, dt, targets) {
  const hits = [];
  g.clock += dt;
  g.t += dt;
  g.hurt += dt;
  if (g.phase === "dead") {
    g.deadFor += dt;
    if (g.deadFor >= GRUNHO.respawnS) {
      g.phase = "wander";
      g.t = 0;
      g.hp = GRUNHO.hp;
      g.deadFor = 0;
      g.target = null;
      g.swing = -1;
      g.cooldown = 0;
      g.body.x = g.home.x;
      g.body.z = g.home.z;
      g.body.vx = g.body.vz = 0;
      g.goal = { x: g.home.x, z: g.home.z };
      g.pause = 1;
    }
    return { hits, moving: false };
  }
  if (g.cooldown > 0) g.cooldown = Math.max(0, g.cooldown - dt);
  const b = g.body;
  let dirX = 0, dirZ = 0, speed = 0;
  const walkTo = (tx, tz, mps) => {
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d < 1e-6) return;
    dirX = dx / d;
    dirZ = dz / d;
    speed = mps / WALK_REF5;
    g.yaw = faunaYaw6(dirX, dirZ);
  };
  const face = (tx, tz) => {
    if (Math.hypot(tx - b.x, tz - b.z) > 1e-6) g.yaw = faunaYaw6(tx - b.x, tz - b.z);
  };
  if (g.swing >= 0) {
    g.swing += dt;
    if (!g.hitDone && g.swing >= GRUNHO.hitAtS) {
      g.hitDone = true;
      const tg = targets.find((t) => t.id === g.target);
      if (tg && dist2(tg.x, tg.z, b.x, b.z) <= GRUNHO.hitReach && Math.abs(tg.y - b.y) < 1.6) hits.push({ target: tg.id, damage: GRUNHO.damage, dx: tg.x - b.x, dz: tg.z - b.z });
    }
    if (g.swing >= GRUNHO.swingS) g.swing = -1;
  }
  const radius = g.phase === "chase" ? GRUNHO.chaseRadius : GRUNHO.alertRadius;
  let best = null, bestD = Infinity;
  for (const t of targets) {
    const d = dist2(t.x, t.z, b.x, b.z);
    if (d <= radius && dist2(t.x, t.z, g.camp.x, g.camp.z) <= GRUNHO.chaseRadius && Math.abs(t.y - b.y) < 6 && d < bestD) {
      best = t;
      bestD = d;
    }
  }
  const leashed = dist2(b.x, b.z, g.camp.x, g.camp.z) > GRUNHO.chaseRadius;
  if (best && !leashed && g.phase !== "return") {
    if (g.phase !== "chase") {
      g.phase = "chase";
      g.t = 0;
    }
    g.target = best.id;
  } else if (g.phase === "chase") {
    g.phase = "return";
    g.t = 0;
    g.target = null;
    g.swing = -1;
    g.lunge = -1;
  }
  const lunging = (g.lunge ?? -1) >= 0;
  if (lunging) {
    const tg = targets.find((t) => t.id === g.target), before = g.lunge;
    g.lunge = before + dt;
    if (before < GRUNHO.lungeWindupS && g.lunge >= GRUNHO.lungeWindupS && tg) {
      face(tg.x, tg.z);
      const dx = tg.x - b.x, dz = tg.z - b.z, d = Math.hypot(dx, dz) || 1;
      b.kx = dx / d * GRUNHO.lungeSpeed;
      b.kz = dz / d * GRUNHO.lungeSpeed;
    } else if (g.lunge < GRUNHO.lungeWindupS && tg) face(tg.x, tg.z);
    if (g.lunge >= GRUNHO.lungeWindupS && !g.lungeHit && tg && dist2(tg.x, tg.z, b.x, b.z) <= GRUNHO.lungeHitReach && Math.abs(tg.y - b.y) < 1.6) {
      g.lungeHit = true;
      hits.push({ target: tg.id, damage: GRUNHO.lungeDamage, dx: tg.x - b.x, dz: tg.z - b.z, knock: GRUNHO.lungeKnock });
    }
    if (g.lunge >= GRUNHO.lungeWindupS + GRUNHO.lungeS) {
      g.lunge = -1;
      g.cooldown = GRUNHO.hitIntervalS;
    }
  }
  if (g.phase === "chase" && best) {
    if (lunging) {
    } else if (g.swing >= 0) face(best.x, best.z);
    else if (g.cooldown === 0 && (g.strikes ?? 0) >= GRUNHO.lungeEvery - 1 && bestD <= GRUNHO.lungeTrigger) {
      g.lunge = 0;
      g.lungeHit = false;
      g.strikes = 0;
      face(best.x, best.z);
    } else if (bestD <= GRUNHO.reach) {
      face(best.x, best.z);
      if (g.cooldown === 0) {
        g.swing = 0;
        g.hitDone = false;
        g.cooldown = GRUNHO.hitIntervalS;
        g.strikes = (g.strikes ?? 0) + 1;
      }
    } else walkTo(best.x, best.z, GRUNHO.run);
  } else if (g.phase === "return") {
    if (dist2(b.x, b.z, g.home.x, g.home.z) < 0.6) {
      g.phase = "wander";
      g.t = 0;
      g.hp = GRUNHO.hp;
      g.pause = 1;
      g.goal = { x: g.home.x, z: g.home.z };
    } else walkTo(g.home.x, g.home.z, GRUNHO.run);
  } else if (g.pause > 0) {
    g.pause -= dt;
    g.stuck = 0;
    face(g.camp.x, g.camp.z);
  } else if (dist2(b.x, b.z, g.goal.x, g.goal.z) < 0.3 || g.stuck > 4) {
    g.pause = 2 + 4 * hash2(g.seed, Math.floor(g.clock), 5);
    g.stuck = 0;
    const a = hash2(g.seed, Math.floor(g.clock * 0.5), 11) * Math.PI * 2, r = GRUNHO.wanderRadius * (0.3 + 0.7 * hash2(g.seed, Math.floor(g.clock * 0.5), 23));
    g.goal = { x: g.home.x + Math.cos(a) * r, z: g.home.z + Math.sin(a) * r };
  } else {
    walkTo(g.goal.x, g.goal.z, GRUNHO.walk);
    g.stuck += dt;
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: false }, dt);
  return { hits, moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05 };
}
function hurtGrunho(g, damage, by = null, fromX, fromZ, knock = 1) {
  if (g.phase === "dead") return { dead: false, dealt: 0 };
  const dealt = invulnDamage(g.hurt, g.lastDmg ?? 0, damage);
  if (dealt <= 0) return { dead: false, dealt: 0 };
  g.lastDmg = damage;
  knockMob(g.body, fromX, fromZ, knock);
  g.hp = Math.max(0, g.hp - dealt);
  g.hurt = 0;
  if (g.hp <= 0) {
    g.phase = "dead";
    g.deadFor = 0;
    g.swing = -1;
    g.target = null;
    g.t = 0;
    return { dead: true, dealt };
  }
  if (by) {
    g.target = by;
    if (g.phase !== "chase") {
      g.phase = "chase";
      g.t = 0;
    }
  }
  return { dead: false, dealt };
}
var grunhoDrops = (g, seed) => hash2(seed, g.seed, Math.floor(g.clock * 10) + 17) < GRUNHO.dropChance ? [{ item: Item.CLAVA_MADEIRA, count: 1 }] : [];
var grunhoAlive = (g) => g.phase !== "dead";
var grunhoNearBed = (list, x, y, z) => list.some((g) => grunhoAlive(g) && Math.abs(g.body.x - (x + 0.5)) <= 8 && Math.abs(g.body.z - (z + 0.5)) <= 8 && Math.abs(g.body.y - y) <= 5);

// src/titan/leaves.ts
var LEAF_RANGE = 6;
var LEAF_DROP = { apple: 1 / 200, stick: 1 / 50, sapling: 1 / 20 };
function leafLoot(seed, x, y, z, id) {
  const cell = Math.imul(x, 73856093) ^ Math.imul(z, 83492791) | 0, out = [];
  if (id === T.LEAVES_OAK && hash2(seed, cell, y) < LEAF_DROP.apple) out.push([Item.MACA, 1]);
  if (hash2(seed + 15485863, cell, y) < LEAF_DROP.sapling) out.push([id === T.LEAVES_CHERRY ? Item.MUDA_CEREJEIRA : id === T.LEAVES_BIRCH ? Item.MUDA_BETULA : Item.MUDA_CARVALHO, 1]);
  if (hash2(seed + 7919, cell, y) < LEAF_DROP.stick) out.push([Item.HASTE, hash2(seed + 104729, cell, y) < 0.5 ? 1 : 2]);
  return out;
}
var LEAF_TICK_MEAN_S = 4096 / 3 / 20;
var DIRS2 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
var k2 = (x, y, z) => `${x},${y},${z}`;
var isGeneratedLeaf = (v, x, y, z) => {
  const id = v.get(x, y, z);
  return isLeaves(id) && (id === v.base(x, y, z) || v.grownLeaves.has(k2(x, y, z)));
};
function leafDistance(v, x, y, z) {
  const seen = /* @__PURE__ */ new Set([k2(x, y, z)]);
  let frontier = [[x, y, z]];
  for (let depth = 0; depth < LEAF_RANGE; depth++) {
    const next = [];
    for (const [fx, fy, fz] of frontier) for (const [dx, dy, dz] of DIRS2) {
      const nx = fx + dx, ny = fy + dy, nz = fz + dz, id = v.get(nx, ny, nz);
      if (isLog(id)) return depth + 1;
      if (!isLeaves(id)) continue;
      const key2 = k2(nx, ny, nz);
      if (!seen.has(key2)) {
        seen.add(key2);
        next.push([nx, ny, nz]);
      }
    }
    frontier = next;
  }
  return LEAF_RANGE + 1;
}
function seedLeaves(v, x, y, z) {
  const seen = /* @__PURE__ */ new Set([k2(x, y, z)]);
  let frontier = [[x, y, z]];
  for (let depth = 0; depth < LEAF_RANGE; depth++) {
    const next = [];
    for (const [fx, fy, fz] of frontier) for (const [dx, dy, dz] of DIRS2) {
      const nx = fx + dx, ny = fy + dy, nz = fz + dz, key2 = k2(nx, ny, nz);
      if (seen.has(key2) || !isLeaves(v.get(nx, ny, nz))) continue;
      seen.add(key2);
      next.push([nx, ny, nz]);
      if (isGeneratedLeaf(v, nx, ny, nz)) v.leafWatch.set(key2, [nx, ny, nz]);
    }
    frontier = next;
  }
}
function tickLeaves(v, dt, rng, onDecay) {
  if (!v.leafScanned) {
    v.leafScanned = true;
    for (const [x, y, z] of v.leafSeedsFromEdits()) seedLeaves(v, x, y, z);
  }
  const pend = v.takeLeafPending();
  for (let i = 0; i + 2 < pend.length; i += 3) seedLeaves(v, pend[i], pend[i + 1], pend[i + 2]);
  if (!v.leafWatch.size) return false;
  const p = 1 - Math.exp(-dt / LEAF_TICK_MEAN_S);
  let changed = false;
  for (const [key2, [x, y, z]] of [...v.leafWatch]) {
    if (!isGeneratedLeaf(v, x, y, z)) {
      v.leafWatch.delete(key2);
      continue;
    }
    if (rng() >= p) continue;
    v.leafWatch.delete(key2);
    if (leafDistance(v, x, y, z) > LEAF_RANGE) {
      const id = v.get(x, y, z);
      if (v.remove(x, y, z)) {
        changed = true;
        onDecay?.(x, y, z, id);
      }
    }
  }
  return changed;
}

// src/titan/biomes.ts
var MARGEM_SILENCIOSA = { id: "margem", name: "Margem Silenciosa", nutRate: 0.01, nutSpacing: 4, pequenoPerPlant: 1, plantsPerGrande: 5 };
var biomeAt = (_x, _z) => MARGEM_SILENCIOSA;

// src/titan/creature.ts
var KINDS = {
  pequeno: { scale: 0.5, damage: 2, sight: 8, walk: 0.2, charge: 1.15, hitRadius: 0.8, hp: 10, name: "Farejador pequeno" },
  grande: { scale: 1.3, damage: 4, sight: 11, walk: 0.14, charge: 0.95, hitRadius: 1.5, hp: 30, name: "Farejador grande" }
};
var FAREJADOR = {
  /** Passeio em volta da toca (m). */
  wanderRadius: 8,
  /** Não persegue o viajante que está além disto da toca; a investida aborta se o animal passa disto. */
  chaseRadius: 20,
  returnSpeed: 0.4,
  /** A investida dura no máximo isto (s). */
  chargeMaxS: 1.7,
  /** Parado, estonteado, depois de bater (s). */
  stunS: 2,
  /** Tempo de virar de costas e de se levantar dentro do atordoamento (s). */
  flipS: 0.35,
  /** Pausa depois de uma investida que errou (s). */
  missPauseS: 1.5
};
function newFarejador(kind, den, seed, id = kind) {
  const hx = den.x + 0.5, hz = den.z + 0.5, idSalt = id === kind ? 0 : [...id].reduce((a, ch) => Math.imul(a, 31) + ch.charCodeAt(0) >>> 0, 7), s = (seed >>> 0) + (kind === "grande" ? 7919 : 104729) + idSalt >>> 0;
  return { id, kind, body: newBody(hx, den.y, hz), yaw: Math.PI / 2, phase: "wander", t: 0, home: { x: hx, z: hz }, goal: { x: hx, z: hz }, pause: kind === "grande" ? 1.5 : 0.4, cooldown: 0, stuck: 0, hp: KINDS[kind].hp, aggro: 0, hurt: 99, clock: 0, seed: s };
}
function creatureSpecs(g) {
  if (g.version < 12) return g.den ? [{ id: "grande", kind: "grande", ...g.den }, { id: "pequeno", kind: "pequeno", ...g.den }] : [];
  const biome = biomeAt(g.arrival.x, g.arrival.z), out = [];
  const near = (p, id, kind, r) => {
    const k3 = [...id].reduce((a, ch) => Math.imul(a, 31) + ch.charCodeAt(0) >>> 0, 11);
    for (let i = 0; i < 8; i++) {
      const ang = (Math.floor(hash2(g.seed, k3, 3) * 8) + i) % 8 * (Math.PI / 4), x = Math.round(p.x + Math.cos(ang) * r), z = Math.round(p.z + Math.sin(ang) * r), top = g.column(x, z).top;
      if (Math.abs(top - (p.y - 1)) <= 1 && top >= 64) return { id, kind, x, y: top + 1, z };
    }
    return { id, kind, x: p.x, y: p.y, z: p.z };
  };
  let free2 = -1;
  if (g.version >= 13) g.nutPlants.forEach((p, i) => {
    if (free2 < 0 || Math.hypot(p.x - g.arrival.x, p.z - g.arrival.z) < Math.hypot(g.nutPlants[free2].x - g.arrival.x, g.nutPlants[free2].z - g.arrival.z)) free2 = i;
  });
  const wanted = Math.max(1, Math.floor(g.nutPlants.length / biome.plantsPerGrande));
  if (g.den) out.push({ id: "g0", kind: "grande", ...g.den });
  const bigs = g.den ? [g.den] : [];
  for (const [minArrival, apart] of [[24, 20], [20, 14], [18, 10]]) {
    for (let i = 0; i < g.nutPlants.length && bigs.length < wanted; i++) {
      if (i === free2) continue;
      const p = g.nutPlants[i];
      if (Math.hypot(p.x - g.arrival.x, p.z - g.arrival.z) < minArrival || bigs.some((o) => Math.hypot(o.x - p.x, o.z - p.z) < apart)) continue;
      bigs.push(p);
      out.push(near(p, `g${bigs.length - 1}`, "grande", 3));
    }
  }
  g.nutPlants.forEach((p, i) => {
    if (i === free2) return;
    for (let k3 = 0; k3 < biome.pequenoPerPlant; k3++) out.push(near(p, k3 ? `p${i}_${k3}` : `p${i}`, "pequeno", 2));
  });
  return out;
}
var newFromSpec = (sp, seed) => newFarejador(sp.kind, sp, seed, sp.id);
var dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
var facingYaw = (dx, dz) => Math.atan2(dz, -dx);
function pickGoal6(f, vol) {
  const k0 = Math.floor(f.clock * 0.37) + 1, y = Math.floor(f.body.y + 0.01);
  for (let i = 0; i < 8; i++) {
    const a = hash2(f.seed, k0 + i * 31, 11) * Math.PI * 2, r = FAREJADOR.wanderRadius * (0.3 + 0.7 * hash2(f.seed, k0 + i * 31, 23));
    const x = f.home.x + Math.cos(a) * r, z = f.home.z + Math.sin(a) * r, cx = Math.floor(x), cz = Math.floor(z);
    if (isSolid(vol.get(cx, y - 1, cz)) && vol.get(cx, y - 1, cz) !== T.LAKE && vol.get(cx, y, cz) === T.AIR && vol.get(cx, y + 1, cz) === T.AIR) return { x, z };
  }
  return { x: f.body.x, z: f.body.z };
}
function setPhase(f, p, ev) {
  f.phase = p;
  f.t = 0;
  ev.phase = p;
}
function stepFarejador(f, vol, player, dt) {
  const ev = { hit: false, damage: 0, phase: null, moving: false };
  const K = KINDS[f.kind];
  f.clock += dt;
  f.t += dt;
  if (f.cooldown > 0) f.cooldown = Math.max(0, f.cooldown - dt);
  if (f.aggro > 0) f.aggro = Math.max(0, f.aggro - dt);
  f.hurt += dt;
  const b = f.body;
  const pd = player ? dist(b.x, b.z, player.x, player.z) : Infinity;
  const playerHome = player ? dist(f.home.x, f.home.z, player.x, player.z) : Infinity;
  const sees = !!player && f.cooldown === 0 && Math.abs(player.y - b.y) < 3 && (pd <= K.sight || f.aggro > 0 && pd <= FAREJADOR.chaseRadius) && playerHome <= FAREJADOR.chaseRadius;
  let dirX = 0, dirZ = 0, speed = 0;
  const walkTo = (tx, tz, s) => {
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d < 1e-6) return;
    dirX = dx / d;
    dirZ = dz / d;
    speed = s;
    f.yaw = facingYaw(dirX, dirZ);
  };
  if (f.phase === "wander" || f.phase === "return") {
    if (sees) setPhase(f, "charge", ev);
    else if (f.phase === "return") {
      if (dist(b.x, b.z, f.home.x, f.home.z) < 1.2) {
        f.pause = 0.6;
        setPhase(f, "wander", ev);
      } else walkTo(f.home.x, f.home.z, FAREJADOR.returnSpeed);
    } else if (f.pause > 0) {
      f.pause -= dt;
      f.stuck = 0;
    } else if (dist(b.x, b.z, f.goal.x, f.goal.z) < 0.4 || f.stuck > 5) {
      f.pause = 1 + 2 * hash2(f.seed, Math.floor(f.clock), 5);
      f.goal = pickGoal6(f, vol);
      f.stuck = 0;
    } else {
      walkTo(f.goal.x, f.goal.z, K.walk);
      f.stuck += dt;
    }
  } else if (f.phase === "charge") {
    const away = dist(f.home.x, f.home.z, b.x, b.z) > FAREJADOR.chaseRadius;
    if (!player || away || f.t >= FAREJADOR.chargeMaxS) {
      f.cooldown = FAREJADOR.missPauseS;
      setPhase(f, "return", ev);
    } else {
      walkTo(player.x, player.z, K.charge);
      if (pd <= K.hitRadius && Math.abs(player.y - b.y) < 1.4) {
        ev.hit = true;
        ev.damage = K.damage;
        setPhase(f, "stunned", ev);
      }
    }
  } else {
    if (f.t >= FAREJADOR.stunS) setPhase(f, "wander", ev);
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: false }, dt);
  ev.moving = speed > 0 && Math.hypot(b.vx, b.vz) > 0.05;
  return ev;
}
function hurtFarejador(f, damage, fromX, fromZ, knock = 1) {
  const dealt = invulnDamage(f.hurt, f.lastDmg ?? 0, damage);
  if (dealt <= 0) return { dead: false, dealt: 0 };
  f.lastDmg = damage;
  knockMob(f.body, fromX, fromZ, knock);
  f.hp = Math.max(0, f.hp - dealt);
  f.hurt = 0;
  f.aggro = 8;
  f.cooldown = 0;
  return { dead: f.hp <= 0, dealt };
}
var hitSphere = (f) => ({ x: f.body.x, y: f.body.y + 0.45 * KINDS[f.kind].scale, z: f.body.z, r: 0.95 * KINDS[f.kind].scale });

// src/titan/arrow.ts
var ARROW_GRAVITY = 20;
var ARROW_MAX_SPEED = 60;
var ARROW_MAX_DAMAGE = 6;
var BOW_DRAW_S = 1;
var BOW_MIN_PROGRESS = 0.15;
var HEADSHOT_MULT = 1.5;
var HEADSHOT_FROM = 0.75;
var ARROW_LIFE_S = 6;
var bowPower = (p) => Math.min(1, (p * p + 2 * p) / 3);
var bowProgress = (sinceS) => Math.min(1, Math.max(0, sinceS / BOW_DRAW_S));
function newArrow(id, owner, x, y, z, dx, dy, dz, power) {
  const m = Math.hypot(dx, dy, dz) || 1, v = ARROW_MAX_SPEED * power;
  return { id, owner, x, y, z, vx: dx / m * v, vy: dy / m * v, vz: dz / m * v, age: 0, dmg: ARROW_MAX_DAMAGE * power };
}
function arrowTargets(s) {
  const out = [];
  s.fauna.forEach((f, index) => {
    if (f.hp > 0) out.push({ kind: "fauna", index, box: faunaBox(f) });
  });
  s.grunhos.forEach((g, index) => {
    if (grunhoAlive(g)) {
      const h = GRUNHO.width / 2;
      out.push({ kind: "grunho", index, box: { x0: g.body.x - h, y0: g.body.y, z0: g.body.z - h, x1: g.body.x + h, y1: g.body.y + GRUNHO.height, z1: g.body.z + h } });
    }
  });
  s.creatures.forEach((f, index) => {
    if (f.hp > 0) {
      const c = hitSphere(f);
      out.push({ kind: "creature", index, box: { x0: c.x - c.r, y0: c.y - c.r, z0: c.z - c.r, x1: c.x + c.r, y1: c.y + c.r, z1: c.z + c.r } });
    }
  });
  return out;
}
function stepArrow(a, dt, vol, targets) {
  a.age += dt;
  if (a.age > ARROW_LIFE_S) return { state: "gone" };
  a.vy -= ARROW_GRAVITY * dt;
  const dx = a.vx * dt, dy = a.vy * dt, dz = a.vz * dt, len = Math.hypot(dx, dy, dz);
  if (len < 1e-9) return { state: "fly" };
  const ux = dx / len, uy = dy / len, uz = dz / len;
  let best = null;
  for (const target of targets) {
    const t = rayAabb(a.x, a.y, a.z, ux, uy, uz, target.box);
    if (t !== null && t <= len && (!best || t < best.t)) best = { t, target };
  }
  let tBlock = Infinity;
  for (let d = 0; d <= len; d += 0.25) {
    if (isSolid(vol.get(Math.floor(a.x + ux * d), Math.floor(a.y + uy * d), Math.floor(a.z + uz * d)))) {
      tBlock = d;
      break;
    }
  }
  if (best && best.t <= tBlock) {
    const hy = a.y + uy * best.t, b = best.target.box;
    a.x += ux * best.t;
    a.y = hy;
    a.z += uz * best.t;
    return { state: "hit", target: best.target, headshot: hy >= b.y0 + (b.y1 - b.y0) * HEADSHOT_FROM };
  }
  if (tBlock !== Infinity) return { state: "block" };
  a.x += dx;
  a.y += dy;
  a.z += dz;
  return { state: "fly" };
}

// src/titan/armor.ts
var ARMOR_START = 51;
var ARMOR_SLOTS = 4;
var ARMOR_END = ARMOR_START + ARMOR_SLOTS;
var SETS = [
  { first: Item.CAPACETE_COBRE, points: [2, 4, 3, 1], toughness: 0 },
  { first: Item.CAPACETE_FERRO, points: [2, 6, 5, 2], toughness: 0 },
  { first: Item.CAPACETE_OURO, points: [2, 5, 3, 1], toughness: 0 },
  { first: Item.CAPACETE_DIAMANTE, points: [3, 8, 6, 3], toughness: 2 }
];
var ARMOR = Object.fromEntries(
  SETS.flatMap((s) => [0, 1, 2, 3].map((p) => [s.first + p, { piece: p, points: s.points[p], toughness: s.toughness }]))
);
var PIECE_DUR = [11, 16, 15, 13];
var MAT_DUR = [11, 15, 7, 33];
var ARMOR_DURABILITY = Object.fromEntries(
  SETS.flatMap((s, m) => [0, 1, 2, 3].map((p) => [s.first + p, PIECE_DUR[p] * MAT_DUR[m]]))
);
var isArmor = (item) => item !== void 0 && item !== null && item in ARMOR;
var armorPieceOf = (item) => isArmor(item) ? ARMOR[item].piece : null;
var armorSlotFor = (item) => {
  const p = armorPieceOf(item);
  return p === null ? -1 : ARMOR_START + p;
};
var isArmorSlot = (i) => i >= ARMOR_START && i < ARMOR_END;
function reducedDamage(damage, points, toughness) {
  if (!(damage > 0)) return 0;
  const ap = Math.min(30, Math.max(0, points)), t = Math.min(20, Math.max(0, toughness));
  const r = Math.min(20, Math.max(ap / 5, ap - 4 * damage / (t + 8)));
  return damage * (1 - r / 25);
}
function armorTotals(inv) {
  let points = 0, toughness = 0;
  for (let i = ARMOR_START; i < ARMOR_END; i++) {
    const d = ARMOR[inv.get(i)?.item ?? -1];
    if (d) {
      points += d.points;
      toughness += d.toughness;
    }
  }
  return { points, toughness };
}
function applyArmor(inv, damage) {
  const { points, toughness } = armorTotals(inv);
  const broken = [];
  if (points <= 0 || !(damage > 0)) return { damage, broken };
  const wear = Math.max(1, Math.floor(damage / 4));
  for (let i = ARMOR_START; i < ARMOR_END; i++) {
    const c = inv.get(i);
    if (c && c.item in ARMOR) {
      const r = inv.damage(i, wear);
      if (r?.broken) broken.push(c.item);
    }
  }
  return { damage: reducedDamage(damage, points, toughness), broken };
}

// src/titan/wear.ts
var MAX_DURABILITY = {
  ...ARMOR_DURABILITY,
  // armaduras do Orvalis (ADR 0231)
  [Item.STONE_PICK]: 131,
  [Item.STONE_DAGGER]: 131,
  [Item.COPPER_PICK]: 190,
  [Item.COPPER_DAGGER]: 190,
  // Orvalis (ADR 0112), como o Minecraft: madeira 59, pedra 131
  [Item.PICARETA_MADEIRA]: 59,
  [Item.MACHADO_MADEIRA]: 59,
  [Item.PA_MADEIRA]: 59,
  [Item.ENXADA_MADEIRA]: 59,
  [Item.BALDE_MADEIRA]: 32,
  [Item.BALDE_MADEIRA_CHEIO]: 32,
  [Item.BALDE_MADEIRA_LEITE]: 32,
  // balde de madeira do Orvalis (ADR 0205): 32 usos, 1 por encher
  [Item.VARA_PESCA]: 64,
  // Wiki (Java): 64 usos, 1 por captura (ADR 0133)
  [Item.PICARETA_PEDRA]: 131,
  [Item.MACHADO_PEDRA]: 131,
  [Item.PA_PEDRA]: 131,
  [Item.ENXADA_PEDRA]: 131,
  [Item.ARCO]: 385,
  // Wiki: 385 usos, 1 por disparo (ADR 0190)
  [Item.PICARETA_COBRE]: 190,
  [Item.MACHADO_COBRE]: 190,
  [Item.PA_COBRE]: 190,
  [Item.ENXADA_COBRE]: 190,
  [Item.ESPADA_COBRE]: 190,
  // Wiki (Java): cobre 190, ferro 250 (ADR 0226)
  [Item.PICARETA_OURO]: 32,
  [Item.MACHADO_OURO]: 32,
  [Item.PA_OURO]: 32,
  [Item.ENXADA_OURO]: 32,
  [Item.ESPADA_OURO]: 32,
  [Item.PICARETA_DIAMANTE]: 1561,
  [Item.MACHADO_DIAMANTE]: 1561,
  [Item.PA_DIAMANTE]: 1561,
  [Item.ENXADA_DIAMANTE]: 1561,
  [Item.ESPADA_DIAMANTE]: 1561,
  [Item.PICARETA_FERRO]: 250,
  [Item.MACHADO_FERRO]: 250,
  [Item.PA_FERRO]: 250,
  [Item.ENXADA_FERRO]: 250,
  [Item.ESPADA_FERRO]: 250,
  [Item.CLAVA_MADEIRA]: 59,
  [Item.ESPADA_MADEIRA]: 59,
  [Item.ESPADA_PEDRA]: 131
  // espadas do Orvalis (ADR 0145): como as outras ferramentas de madeira e pedra
};
var maxDurability = (item) => MAX_DURABILITY[item] ?? null;
function wearCost(tool, action) {
  const t = toolOf(tool);
  if (!t) return 0;
  if (action.type === "use") return 1;
  if (action.type === "break_block") return isCollectBlock(action.block) ? 0 : t.kind === "dagger" || t.kind === "sword" || t.kind === "club" ? 2 : 1;
  return t.kind === "dagger" || t.kind === "sword" || t.kind === "club" ? 1 : 2;
}

// src/titan/inventory.ts
var HOTBAR = 9;
var BAG = 27;
var SLOTS = HOTBAR + BAG;
var OLD_HOTBAR = 7;
var OLD_BAG = 24;
var CRAFT_SLOTS = 4;
var CRAFT_START = SLOTS;
var OUTPUT = CRAFT_START + CRAFT_SLOTS;
var BENCH_SLOTS = 9;
var BENCH_START = OUTPUT + 1;
var BENCH_OUT = BENCH_START + BENCH_SLOTS;
var isGrid = (i) => i >= CRAFT_START && i < OUTPUT || i >= BENCH_START && i < BENCH_OUT;
var Inventory = class _Inventory {
  /** hotbar + mochila + grade 2 × 2 + (40 sem uso) + grade 3 × 3 da mesa (índices 0–49). */
  s = new Array(ARMOR_END).fill(null);
  /** Sobe a cada mudança (o save compara com a revisão gravada). */
  rev = 0;
  /** Inventário inicial: **vazio** (ADR 0045: o jogador chega de mãos vazias; a cápsula saiu, o id 7 fica reservado). */
  static starting() {
    return new _Inventory();
  }
  get(slot) {
    return this.s[slot] ? { ...this.s[slot] } : null;
  }
  /** Quantidade total de um item na hotbar e na mochila (a grade não conta). */
  total(item) {
    let n = 0;
    for (let i = 0; i < SLOTS; i++) if (this.s[i]?.item === item) n += this.s[i].count;
    return n;
  }
  /** Quanto de `item` ainda cabe (pilhas parciais + espaços vazios). */
  room(item) {
    const m = maxStack(item);
    let r = 0;
    for (let i = 0; i < SLOTS; i++) {
      const c = this.s[i];
      r += c ? c.item === item ? m - c.count : 0 : m;
    }
    return r;
  }
  canAdd(item, count = 1) {
    return this.room(item) >= count;
  }
  /** Põe `count` de `item` (completa pilhas da hotbar e da mochila, depois espaços vazios). Tudo ou nada: sem espaço, não muda nada e devolve false. */
  add(item, count = 1, wear = 0) {
    if (!isItem(item) || count < 1 || !this.canAdd(item, count)) return false;
    const m = maxStack(item);
    let left = count;
    for (let i = 0; i < SLOTS && left > 0; i++) {
      const c = this.s[i];
      if (c && c.item === item && c.count < m) {
        const t = Math.min(m - c.count, left);
        c.count += t;
        left -= t;
      }
    }
    for (let i = 0; i < SLOTS && left > 0; i++) {
      if (!this.s[i]) {
        const t = Math.min(m, left);
        this.s[i] = { item, count: t, ...wear > 0 && maxDurability(item) !== null ? { wear } : {} };
        left -= t;
      }
    }
    this.rev++;
    return true;
  }
  /** Tira a pilha inteira de um espaço da hotbar ou da mochila e a devolve (`null` se vazio ou fora delas): usado ao guardar no baú (ADR 0089). */
  take(slot) {
    if (!Number.isInteger(slot) || slot < 0 || slot >= SLOTS || !this.s[slot]) return null;
    const c = { ...this.s[slot] };
    this.s[slot] = null;
    this.rev++;
    return c;
  }
  /** Esvazia tudo (hotbar, mochila e as grades) e devolve as pilhas: usado ao morrer, quando os itens caem no chão (ADR 0059). */
  takeAll() {
    const out = [];
    for (let i = 0; i < ARMOR_END; i++) {
      const c = this.s[i];
      if (i === OUTPUT || i === BENCH_OUT || !c) continue;
      out.push({ ...c });
      this.s[i] = null;
    }
    if (out.length) this.rev++;
    return out;
  }
  /**
   * Desgasta a ferramenta do espaço (ADR 0067): soma `points` ao contador; ao chegar em `maxDurability` o item **quebra** e o espaço fica vazio. Devolve se quebrou e quanto resta
   * (`null` se o espaço não tem ferramenta desgastável ou `points` ≤ 0: nada muda).
   */
  damage(slot, points) {
    const c = this.s[slot], max = c ? maxDurability(c.item) : null;
    if (!c || max === null || points <= 0) return null;
    const wear = Math.min(max, (c.wear ?? 0) + points);
    this.rev++;
    if (wear >= max) {
      this.s[slot] = null;
      return { broken: true, left: 0 };
    }
    c.wear = wear;
    return { broken: false, left: max - wear };
  }
  /** Troca o item de uma pilha de 1 (balde vazio ↔ cheio, ADR 0091); o espaço continua o mesmo. */
  replace(slot, item) {
    const c = this.s[slot];
    if (!c || c.count !== 1) return false;
    this.s[slot] = c.wear && maxDurability(item) !== null ? { item, count: 1, wear: c.wear } : { item, count: 1 };
    this.rev++;
    return true;
  }
  /** Gasta 1 do espaço (colocar bloco/lanterna). */
  consume(slot) {
    const c = this.s[slot];
    if (!c) return false;
    if (--c.count <= 0) this.s[slot] = null;
    this.rev++;
    return true;
  }
  /**
   * Move/une/troca entre dois espaços (0–39 e 41–49; as saídas 40 e 50 são virtuais; para as grades de fabricação vai 1 de cada vez). Vazio → move; mesmo item empilhável → une até o limite (o resto fica na origem);
   * item diferente → troca. Devolve se algo mudou.
   */
  move(from, to) {
    if (from === to || from < 0 || from >= ARMOR_END || from === OUTPUT || from === BENCH_OUT || to < 0 || to >= ARMOR_END || to === OUTPUT || to === BENCH_OUT) return false;
    const a = this.s[from], b = this.s[to];
    if (!a) return false;
    if (isArmorSlot(to) && armorSlotFor(a.item) !== to) return false;
    if (isArmorSlot(from) && b && armorSlotFor(b.item) !== from) return false;
    if (isArmorSlot(to) && isArmorSlot(from)) return false;
    if (isGrid(to) && a.count > 1) {
      if (b && (b.item !== a.item || b.count >= maxStack(a.item))) return false;
      if (b) b.count++;
      else this.s[to] = { item: a.item, count: 1 };
      a.count--;
    } else if (!b) {
      this.s[to] = a;
      this.s[from] = null;
    } else if (a.item === b.item) {
      const m = maxStack(a.item), t = Math.min(m - b.count, a.count);
      if (t <= 0) return false;
      b.count += t;
      a.count -= t;
      if (a.count <= 0) this.s[from] = null;
    } else {
      this.s[to] = a;
      this.s[from] = b;
    }
    this.rev++;
    return true;
  }
  // ---- Fabricação ----
  /** Débito simulado: copia dos espaços (hotbar + mochila) depois de tirar os ingredientes, ou `null` se faltar algum. Tira da mochila antes da hotbar, das pilhas menores primeiro. */
  debited(ingredients) {
    const copy = this.s.map((c) => c ? { ...c } : null);
    for (const g of ingredients) {
      let left = g.count;
      const order = [...Array(SLOTS).keys()].filter((i) => copy[i]?.item === g.item).sort((a, b) => (a >= HOTBAR ? 0 : 1) - (b >= HOTBAR ? 0 : 1) || copy[a].count - copy[b].count || b - a);
      for (const i of order) {
        const c = copy[i], t = Math.min(c.count, left);
        c.count -= t;
        left -= t;
        if (c.count <= 0) copy[i] = null;
        if (left === 0) break;
      }
      if (left > 0) return null;
    }
    return copy;
  }
  /** Quanto de `item` cabe numa cópia dos espaços (mesma regra de `room`). */
  static roomIn(copy, item) {
    const m = maxStack(item);
    let r = 0;
    for (let i = 0; i < SLOTS; i++) {
      const c = copy[i];
      r += c ? c.item === item ? m - c.count : 0 : m;
    }
    return r;
  }
  /** Dá para fabricar? Tem os ingredientes e, **depois dos débitos**, o resultado cabe. Não muda nada. */
  canCraft(ingredients, result) {
    const d = this.debited(ingredients);
    return !!d && _Inventory.roomIn(d, result.item) >= result.count;
  }
  /** Fabrica de forma atômica: consumo e resultado numa operação só. Falhou → as pilhas ficam como estavam e devolve o motivo. */
  tryCraft(ingredients, result) {
    const d = this.debited(ingredients);
    if (!d) return "missing";
    if (_Inventory.roomIn(d, result.item) < result.count) return "full";
    for (let i = 0; i < SLOTS; i++) this.s[i] = d[i];
    this.add(result.item, result.count);
    return "ok";
  }
  /** Veste a peça do espaço `from` (troca com a que já estiver no espaço de armadura dela, que volta para `from`). Devolve se algo mudou (ADR 0231). */
  equip(from) {
    const c = this.s[from];
    const to = c ? armorSlotFor(c.item) : -1;
    return to >= 0 && from !== to && !isArmorSlot(from) && this.move(from, to);
  }
  /** Tira a peça vestida para o primeiro espaço livre da hotbar/mochila; devolve o espaço escolhido (ou -1 se a bolsa está cheia ou o espaço está vazio). */
  unequip(armorSlot) {
    if (!isArmorSlot(armorSlot) || !this.s[armorSlot]) return -1;
    for (let i = 0; i < SLOTS; i++) if (!this.s[i]) return this.move(armorSlot, i) ? i : -1;
    return -1;
  }
  /** Troca todas as pilhas de `from` por `to` (hotbar, mochila e grade), uma a uma e com a mesma quantidade. Devolve quantas unidades trocou. Usado na migração da cápsula (ADR 0045). */
  convertItem(from, to) {
    let n = 0;
    for (let i = 0; i < this.s.length; i++) {
      const c = this.s[i];
      if (c && c.item === from) {
        n += c.count;
        this.s[i] = { item: to, count: Math.min(c.count, maxStack(to)) };
      }
    }
    if (n) this.rev++;
    return n;
  }
  /** Legado (grade 2 × 2 removida, ADR 0050): devolve à hotbar/mochila o que um save antigo deixou nas posições 36–39 (cabe sempre: os itens vieram de lá). Devolve se tudo voltou. */
  returnCraft() {
    let ok = true;
    for (let i = 0; i < CRAFT_SLOTS; i++) {
      const c = this.s[CRAFT_START + i];
      if (!c) continue;
      this.s[CRAFT_START + i] = null;
      if (!this.add(c.item, c.count)) {
        this.s[CRAFT_START + i] = c;
        ok = false;
      }
    }
    return ok;
  }
  // ---- Grade 3 × 3 da de montagem (ADR 0049/0050) ----
  /** Quantidade por item na grade da mesa (somando as células). */
  benchTotals() {
    const m = /* @__PURE__ */ new Map();
    for (let i = 0; i < BENCH_SLOTS; i++) {
      const c = this.s[BENCH_START + i];
      if (c) m.set(c.item, (m.get(c.item) ?? 0) + c.count);
    }
    return m;
  }
  /** Receita formada pela grade: ingredientes **exatos** (qualquer disposição); extra, errado ou faltando = `null` (a saída fica vazia). Mesmo catálogo da fabricação direta. */
  benchRecipe() {
    const t = this.benchTotals();
    return t.size ? matchBench(t) : null;
  }
  benchResult() {
    const r = this.benchRecipe();
    return r ? { ...r.result } : null;
  }
  /**
   * Recolhe a saída: consome **todos** os ingredientes da grade e entrega o resultado numa operação só. `at` = estação em uso (`null` = só a bolsa): receita da Mesa sem a Mesa → `station`. Sem receita completa → `none`; sem espaço para o resultado na hotbar/mochila → `full`
   * (nada muda: os ingredientes continuam na grade). A validação da mesa e do alcance é da interface, a cada toque.
   */
  takeBenchResult(at) {
    const rec = this.benchRecipe();
    if (!rec) return "none";
    if (!stationMet(rec, at)) return "station";
    const r = rec.result;
    if (!this.canAdd(r.item, r.count)) return "full";
    for (let i = 0; i < BENCH_SLOTS; i++) this.s[BENCH_START + i] = null;
    this.add(r.item, r.count);
    return "ok";
  }
  /**
   * Devolve a grade da mesa à hotbar/mochila (ao fechar o painel, perder a mesa ou abrir o save). O que não couber **fica na grade** (e no save). Devolve quantas unidades ficaram.
   */
  returnBench() {
    let left = 0;
    for (let i = 0; i < BENCH_SLOTS; i++) {
      const c = this.s[BENCH_START + i];
      if (!c) continue;
      this.s[BENCH_START + i] = null;
      if (this.add(c.item, c.count)) continue;
      let rest = c.count;
      while (rest > 0 && this.add(c.item, 1)) rest--;
      if (rest > 0) {
        this.s[BENCH_START + i] = { item: c.item, count: rest };
        left += rest;
        this.rev++;
      }
    }
    return left;
  }
  // ---- Save ----
  toData() {
    const pack2 = (c) => c ? c.wear ? [c.item, c.count, c.wear] : [c.item, c.count] : null;
    const bench = this.s.slice(BENCH_START, BENCH_OUT).map(pack2);
    const armor = this.s.slice(ARMOR_START, ARMOR_END).map(pack2);
    return { v: 3, slots: this.s.slice(0, SLOTS).map(pack2), craft: this.s.slice(SLOTS, SLOTS + CRAFT_SLOTS).map(pack2), ...bench.some(Boolean) ? { bench } : {}, ...armor.some(Boolean) ? { armor } : {} };
  }
  /** Lê um registro gravado, descartando o que não for válido (item desconhecido, contagem fora do limite). */
  static fromData(d) {
    const inv = new _Inventory();
    const o = d;
    const read = (arr, n, off) => {
      if (!Array.isArray(arr)) return;
      for (let i = 0; i < n && i < arr.length; i++) {
        const e = arr[i];
        if (Array.isArray(e) && isItem(e[0]) && Number.isInteger(e[1]) && e[1] >= 1 && e[1] <= maxStack(e[0])) {
          const max = maxDurability(e[0]), w = e[2];
          inv.s[off + i] = { item: e[0], count: e[1], ...max !== null && Number.isInteger(w) && w >= 1 && w < max ? { wear: w } : {} };
        }
      }
    };
    if (o?.v === 1) {
      read(Array.isArray(o.slots) ? o.slots.slice(0, OLD_HOTBAR) : [], OLD_HOTBAR, 0);
      read(Array.isArray(o.slots) ? o.slots.slice(OLD_HOTBAR, OLD_HOTBAR + OLD_BAG) : [], OLD_BAG, HOTBAR);
    } else read(o?.slots, SLOTS, 0);
    read(o?.craft, CRAFT_SLOTS, SLOTS);
    read(o?.bench, BENCH_SLOTS, BENCH_START);
    if (Array.isArray(o?.armor)) for (let p = 0; p < ARMOR_SLOTS; p++) {
      const e = o.armor[p];
      if (Array.isArray(e) && armorSlotFor(e[0]) === ARMOR_START + p) read([e], 1, ARMOR_START + p);
    }
    return inv;
  }
};

// src/titan/drops.ts
var DROP_GRAVITY = 22;
var DROP_TERMINAL = 38;
var LIQUID_GRAVITY = 4;
var LIQUID_TERMINAL = 2.2;
var SUBSTEP = 0.05;
var EPS3 = 1e-6;
function restY(s, x, y, z) {
  let yy = y;
  while (yy > Y_MIN + 1 && !isSolid(s.volume.get(x, yy - 1, z))) yy--;
  return yy;
}
function stepDrops(s, dt) {
  let active = false, left = Math.min(Math.max(dt, 0), 1);
  while (left > EPS3) {
    const h = Math.min(SUBSTEP, left);
    left -= h;
    for (const d of [...s.drops.values()]) {
      const ry = restY(s, d.x, d.y, d.z), fx = s.dropFx.get(d.id);
      let fy = fx?.fy ?? d.y;
      if (fy <= ry + EPS3 && d.y <= ry) {
        if (fx && fx.fy !== void 0) {
          delete fx.fy;
          delete fx.vy;
          active = true;
        }
        continue;
      }
      const state = fx ?? { delay: 0, age: 0 };
      if (!fx) s.dropFx.set(d.id, state);
      const wet2 = isLiquidCell(s.volume.get(d.x, Math.floor(fy + EPS3), d.z));
      const vy = Math.min(wet2 ? LIQUID_TERMINAL : DROP_TERMINAL, (state.vy ?? 0) + (wet2 ? LIQUID_GRAVITY : DROP_GRAVITY) * h);
      fy -= vy * h;
      if (fy <= ry + EPS3) {
        fy = ry;
        delete state.fy;
        delete state.vy;
      } else {
        state.fy = fy;
        state.vy = vy;
      }
      const cell = Math.max(ry, Math.floor(fy + EPS3));
      if (cell !== d.y) {
        s.drops.set(d.id, { ...d, y: cell });
        s.dropsRev++;
      }
      active = true;
    }
  }
  return active;
}
function settleDrops(s) {
  let moved = false;
  for (const d of [...s.drops.values()]) {
    const ry = restY(s, d.x, d.y, d.z), fx = s.dropFx.get(d.id);
    if (fx) {
      delete fx.fy;
      delete fx.vy;
    }
    if (ry !== d.y) {
      s.drops.set(d.id, { ...d, y: ry });
      s.dropsRev++;
      moved = true;
    }
  }
  return moved;
}
var DIRS3 = [[1, 0], [0, 1], [-1, 0], [0, -1]];
var hashId = (id) => {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return h >>> 0;
};
function planDisplace(s, cells) {
  const taken = new Set(cells.map(([x, y, z]) => `${x},${y},${z}`)), plan2 = /* @__PURE__ */ new Map();
  const free2 = (x, y, z) => y > Y_MIN && s.volume.gen.inRegion(x, z) && !taken.has(`${x},${y},${z}`) && !isSolid(s.volume.get(x, y, z));
  for (const [x, y, z] of cells) {
    for (const d of s.drops.values()) {
      if (d.x !== x || d.y !== y || d.z !== z) continue;
      const r = hashId(d.id) % 4;
      let spot = null;
      for (let i = 0; i < 4 && !spot; i++) {
        const [dx, dz] = DIRS3[(i + r) % 4];
        if (free2(x + dx, y, z + dz)) spot = { x: x + dx, y, z: z + dz };
      }
      for (let up = 1; up <= 2 && !spot; up++) if (free2(x, y + up, z)) spot = { x, y: y + up, z };
      if (!spot) return null;
      plan2.set(d.id, spot);
    }
  }
  return plan2;
}
function applyDisplace(s, plan2) {
  for (const [id, to] of plan2) {
    const d = s.drops.get(id);
    if (!d) continue;
    s.drops.set(id, { ...d, x: to.x, y: to.y, z: to.z });
    const fx = s.dropFx.get(id);
    if (fx) {
      delete fx.fy;
      delete fx.vy;
    }
  }
  if (plan2.size) s.dropsRev++;
}

// src/titan/chest.ts
var CHEST_SLOTS = 18;
var ORVALIS_CHEST_SLOTS = 27;
var chestSlotsOf = (block) => isOrvalisChest(block) ? ORVALIS_CHEST_SLOTS : CHEST_SLOTS;
var newChest = (slots = CHEST_SLOTS) => new Array(slots).fill(null);
function chestRoom(c, item) {
  const m = maxStack(item);
  return c.reduce((r, s) => r + (s ? s.item === item && !s.wear ? m - s.count : 0 : m), 0);
}
function chestPut(c, st) {
  if (st.count < 1 || chestRoom(c, st.item) < st.count) return false;
  let left = st.count;
  const m = maxStack(st.item);
  if (!st.wear) {
    for (const s of c) if (s && s.item === st.item && !s.wear && s.count < m && left > 0) {
      const t = Math.min(m - s.count, left);
      s.count += t;
      left -= t;
    }
  }
  for (let i = 0; i < c.length && left > 0; i++) if (!c[i]) {
    const t = Math.min(m, left);
    c[i] = { item: st.item, count: t, ...st.wear ? { wear: st.wear } : {} };
    left -= t;
  }
  return left === 0;
}
var chestToData = (c) => c.map((s) => s ? s.wear ? [s.item, s.count, s.wear] : [s.item, s.count] : null);
function chestFromData(d, slots = CHEST_SLOTS) {
  const c = newChest(slots);
  if (!Array.isArray(d)) return c;
  for (let i = 0; i < slots && i < d.length; i++) {
    const e = d[i];
    if (!Array.isArray(e) || !isItem(e[0]) || !Number.isInteger(e[1]) || e[1] < 1 || e[1] > maxStack(e[0])) continue;
    const max = maxDurability(e[0]), wear = max !== null && Number.isInteger(e[2]) && e[2] >= 1 && e[2] < max ? e[2] : 0;
    c[i] = { item: e[0], count: e[1], ...wear ? { wear } : {} };
  }
  return c;
}
var chestIsEmpty = (c) => c.every((s) => !s);

// src/titan/oreDrops.ts
var ORE_DROPS = {
  [T.COAL_ORE]: { item: Item.CARVAO, min: 1, max: 1, level: 0 },
  [T.COPPER_ORE]: { item: Item.COBRE_BRUTO, min: 2, max: 5, level: 1 },
  // Wiki: 2 a 5 cobre bruto, pedra ou melhor
  [T.GOLD_ORE]: { item: Item.OURO_BRUTO, min: 1, max: 1, level: 2 },
  // Wiki: 1 ouro bruto, só com picareta de ferro ou melhor (ADR 0227)
  [T.DIAMOND_ORE]: { item: Item.DIAMANTE, min: 1, max: 1, level: 2 },
  // Wiki: 1 diamante, só com picareta de ferro ou melhor (ADR 0228)
  [T.IRON_ORE]: { item: Item.FERRO_BRUTO, min: 1, max: 1, level: 1 }
  // Wiki: 1 ferro bruto, pedra ou melhor
};
var BLOCK_NEEDS = {
  [T.IRON_BLOCK]: 1,
  [T.COPPER_BLOCK]: 1,
  [T.RAW_IRON_BLOCK]: 1,
  [T.RAW_COPPER_BLOCK]: 1,
  // pedra ou melhor
  [T.GOLD_BLOCK]: 2,
  [T.DIAMOND_BLOCK]: 2,
  [T.RAW_GOLD_BLOCK]: 2
  // ferro ou melhor
};
function metalBlockDrops(block, held) {
  const need = BLOCK_NEEDS[block];
  if (need === void 0) return true;
  const t = toolOf(held);
  return t?.kind === "pick" && TIER_LEVEL[t.tier] >= need;
}
var isOre = (block) => block in ORE_DROPS;
function oreDropFor(block, held, x, y, z) {
  const d = ORE_DROPS[block];
  if (!d) return void 0;
  const t = toolOf(held);
  if (t?.kind !== "pick" || TIER_LEVEL[t.tier] < d.level) return null;
  const h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) >>> 0;
  return { item: d.item, count: d.min + h % (d.max - d.min + 1) };
}

// src/titan/crops.ts
var GARDEN_SPECIES = ["trigo", "cenoura", "batata", "tomate", "beterraba", "abobora", "melancia"];
var isGarden = (species) => GARDEN_SPECIES.includes(species);
var STEM_MAX_AGE = 7;
var EIGHT_AGE_SPECIES = ["trigo", "cenoura", "batata"];
var isEightAge = (species) => EIGHT_AGE_SPECIES.includes(species);
var isStem = (species) => species === "abobora" || species === "melancia";
var STEM_DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
var FRUIT_BLOCK = { abobora: T.PUMPKIN, melancia: T.MELON };
var fruitGround = (below) => below === T.GRASS || below === T.DIRT || below === T.DIRT_INFERTILE || below === T.FARMLAND_DRY || below === T.FARMLAND_WET;
var CROP_TICK_MEAN_S = 4096 / 3 / 20;
var CROP_SIM_RADIUS = 56;
var CROP_MIN_LIGHT = 9;
var CROP_YIELD = 2;
var cropKey = (x, y, z) => `${x},${y},${z}`;
var cropId = (x, y, z) => `crop:${x},${y},${z}`;
function parseCropId(id) {
  const m = /^crop:(-?\d+),(-?\d+),(-?\d+)$/.exec(id);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
var soilKind = (block) => block === T.DAMP_SAND ? "umido" : block === T.SAND ? "seco" : null;
var maxAge = (kind) => kind === "umido" ? 2 : 1;
var maxAgeOf = (species, soil) => isStem(species) || isEightAge(species) ? STEM_MAX_AGE : species === "beterraba" ? BEET_MAX_AGE : species === "noz" || isGarden(species) ? 2 : maxAge(soil);
var BEET_MAX_AGE = 3;
var BEET_SKIP = 1 / 3;
var BEET_SEEDS = { min: 1, max: 4 };
var isRipe = (species, soil, age) => age >= maxAgeOf(species, soil);
function harvestOf(species, soil) {
  if (isStem(species)) return { item: seedOf(species), count: 0, backTo: STEM_MAX_AGE, label: "" };
  if (species === "beterraba") return { item: Item.BETERRABA, count: 1, backTo: 0, label: "beterraba", extra: { item: Item.SEMENTE_BETERRABA, ...BEET_SEEDS } };
  if (species === "trigo") return { item: Item.TRIGO, count: 1, backTo: 0, label: "trigo", extra: { item: Item.SEMENTE_TRIGO, min: 1, max: 4 } };
  if (species === "cenoura" || species === "batata") return { item: GARDEN_HARVEST[species].item, count: 1, countMax: 4, backTo: 0, label: GARDEN_HARVEST[species].label };
  if (isGarden(species)) {
    const g = GARDEN_HARVEST[species];
    return { item: g.item, count: GARDEN_YIELD, backTo: 0, label: g.label };
  }
  if (species === "noz") return { item: Item.NOZ, count: NUT_YIELD, backTo: 1, label: "nozes" };
  return soil === "umido" ? { item: Item.GLASS_REED, count: CROP_YIELD, backTo: 1, label: "mudas de junco" } : { item: Item.DRY_REED, count: CROP_YIELD, backTo: 0, label: "hastes secas" };
}
var seedOf = (species) => isGarden(species) ? GARDEN_SEED[species] : species === "noz" ? Item.NOZ : Item.GLASS_REED;
var GARDEN_SEED = { trigo: Item.SEMENTE_TRIGO, cenoura: Item.CENOURA, batata: Item.BATATA, tomate: Item.TOMATE, beterraba: Item.SEMENTE_BETERRABA, abobora: Item.SEMENTE_ABOBORA, melancia: Item.SEMENTE_MELANCIA };
var GARDEN_HARVEST = { trigo: { item: Item.TRIGO, label: "trigo" }, cenoura: { item: Item.CENOURA, label: "cenouras" }, batata: { item: Item.BATATA, label: "batatas" }, beterraba: { item: Item.BETERRABA, label: "beterraba" }, tomate: { item: Item.TOMATE, label: "tomates" } };
var GARDEN_YIELD = 2;
function wildSeedAt(x, y, z) {
  const h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) >>> 0, r = h % 24;
  return r < 4 ? Item.SEMENTE_TRIGO : r === 4 ? Item.CENOURA : r === 5 ? Item.BATATA : r === 6 ? Item.TOMATE : r === 7 ? Item.SEMENTE_BETERRABA : r === 8 ? Item.SEMENTE_ABOBORA : r === 9 ? Item.SEMENTE_MELANCIA : null;
}
var gardenSpeciesOf = (item) => GARDEN_SPECIES.find((sp) => GARDEN_SEED[sp] === item) ?? null;
var plantableSoil = (species, block) => isGarden(species) ? isFarmland(block) : species === "noz" ? block === T.SAND : block === T.SAND || block === T.DAMP_SAND;
var isFarmland = (block) => block === T.FARMLAND_DRY || block === T.FARMLAND_WET;
var soilKindFor = (species, block) => isGarden(species) ? block === T.FARMLAND_WET ? "umido" : block === T.FARMLAND_DRY ? "seco" : null : soilKind(block);
function growthPoints(soilAt) {
  const c = soilAt(0, 0);
  if (!c) return 0;
  let p = c === "umido" ? 4 : 2;
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
    if (!dx && !dz) continue;
    const k3 = soilAt(dx, dz);
    if (k3) p += k3 === "umido" ? 0.75 : 0.25;
  }
  return p;
}
function crowded(sameAt) {
  const ns = sameAt(0, -1) || sameAt(0, 1), ew = sameAt(-1, 0) || sameAt(1, 0);
  const diag = sameAt(-1, -1) || sameAt(1, -1) || sameAt(-1, 1) || sameAt(1, 1);
  return diag || ns && ew;
}
var growChance = (points) => points > 0 ? 1 / (Math.floor(25 / points) + 1) : 0;
function randomTick(crop, ctx, rng) {
  const kind = ctx.soilAt(0, 0);
  if (!kind || crop.species === "noz" && kind !== "seco" || crop.age >= maxAgeOf(crop.species, kind) || ctx.light < CROP_MIN_LIGHT) return false;
  let points = growthPoints(ctx.soilAt);
  if (crowded(ctx.sameAt)) points *= 0.5;
  if (crop.species === "beterraba" && rng() < BEET_SKIP) return false;
  if (rng() < growChance(points)) {
    crop.age++;
    return true;
  }
  return false;
}
function stemFruitTick(crop, points, light, rng, free2) {
  if (!isStem(crop.species) || crop.age < STEM_MAX_AGE || crop.dir !== void 0 || light < CROP_MIN_LIGHT) return null;
  if (!(rng() < growChance(points))) return null;
  const dir = Math.min(3, Math.floor(rng() * 4));
  return free2(dir) ? dir : null;
}

// src/titan/actions.ts
var FULL = { ok: false, msg: "Mochila cheia" };
var COPPER_YIELD = 2;
var amberYield = (x, y, z) => hash2(41906, x * 31 + z, y) < 0.5 ? 1 : 2;
function collectItem(s, id) {
  if (id.startsWith("bt:")) return pickBoat(s, id.slice(3));
  if (id.startsWith("reed:")) return collectReed(s, id);
  if (id.startsWith("nut:")) return collectNut(s, id);
  if (id.startsWith("crop:")) return collectCrop(s, id);
  const it = s.volume.gen.surfaceItems.find((i) => i.id === id) ?? s.volume.gen.dryReeds.find((i) => i.id === id) ?? s.volume.gen.plates.find((i) => i.id === id);
  if (!it || s.collected.has(id)) return { ok: false };
  const item = it.item;
  if (!s.inventory.canAdd(item)) return FULL;
  s.inventory.add(item);
  s.collected.add(id);
  s.collectedRev++;
  return { ok: true };
}
function collectCrop(s, id) {
  const p = parseCropId(id), crop = p ? s.crops.get(cropKey(p[0], p[1], p[2])) : void 0;
  const kind = crop ? soilKindFor(crop.species, s.volume.get(crop.x, crop.y - 1, crop.z)) : null;
  if (!crop || !kind) return { ok: false };
  if (isStem(crop.species)) return { ok: false, msg: crop.dir === void 0 ? crop.age >= STEM_MAX_AGE ? "O caule est\xE1 maduro: o fruto vem logo" : "Ainda est\xE1 crescendo" : "O fruto est\xE1 ao lado: quebre-o" };
  if (!isRipe(crop.species, kind, crop.age)) {
    if (!isGarden(crop.species)) return { ok: false, msg: "Ainda est\xE1 crescendo" };
    const back = seedOf(crop.species);
    if (!s.inventory.canAdd(back, 1)) return FULL;
    s.inventory.add(back, 1);
    s.crops.delete(cropKey(crop.x, crop.y, crop.z));
    s.metaRev++;
    return { ok: true, msg: `Planta arrancada: 1 ${ITEM_NAMES[back]?.toLowerCase() ?? "semente"}` };
  }
  const h = harvestOf(crop.species, kind);
  const cell = Math.imul(crop.x, 73856093) ^ Math.imul(crop.z, 83492791) | 0, salt = crop.y + s.days * 1009 + Math.floor(s.time * 1e3);
  const base = h.countMax ? h.count + Math.floor(hash2(s.seed, cell, salt + 77) * (h.countMax - h.count + 1)) : h.count;
  const count = base + (hash2(s.seed, cell, salt + 991) < bonusOf(s.hero).cropExtraChance ? 1 : 0);
  const key2 = `${crop.x},${crop.y},${crop.z}:s${s.days}:${Math.floor(s.time * 1e3)}`;
  s.crops.delete(cropKey(crop.x, crop.y, crop.z));
  restDrop(s, `colheita:${key2}`, h.item, crop.x, crop.y, crop.z, count);
  let extraN = 0;
  if (h.extra) {
    extraN = h.extra.min + Math.floor(hash2(s.seed, cell, salt) * (h.extra.max - h.extra.min + 1));
    restDrop(s, `colheita-semente:${key2}`, h.extra.item, crop.x, crop.y, crop.z, extraN);
  }
  s.metaRev++;
  awardCrop(s, h.label);
  return { ok: true, msg: `${count} ${h.label}${extraN ? ` e ${extraN} ${extraN > 1 ? "sementes" : "semente"}` : ""} no ch\xE3o` };
}
function canPlantHeld(s, hit, item) {
  const mush = blockOfItem(item);
  if (mush !== null && isMushroom(mush)) {
    const x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz;
    return !hit.item && s.volume.get(x, y, z) === T.AIR && mushroomSoil(s.volume.get(x, y - 1, z)) && !s.items.at(x, y, z);
  }
  const garden = gardenSpeciesOf(item);
  return !!garden && hit.ny === 1 && !hit.item && plantableSoil(garden, s.volume.get(hit.x, hit.y, hit.z)) && plantSpotFree(s, hit);
}
function plantSpotFree(s, hit) {
  const x = hit.x, y = hit.y + 1, z = hit.z;
  const busy = s.items.at(x, y, z) || [...s.drops.values()].some((d) => d.x === x && d.y === y && d.z === z);
  return s.volume.get(x, y, z) === T.AIR && !busy && !s.crops.has(cropKey(x, y, z));
}
var canPlantNut = (s, hit) => hit.ny === 1 && !hit.item && plantableSoil("noz", s.volume.get(hit.x, hit.y, hit.z)) && plantSpotFree(s, hit);
function plantCrop(s, hit, slot, species) {
  if (hit.ny !== 1 || !plantableSoil(species, s.volume.get(hit.x, hit.y, hit.z))) return { ok: false, msg: gardenSpeciesOf(seedOf(species)) ? "Isto se planta no topo da terra arada" : "A muda se planta no topo da areia" };
  if (!plantSpotFree(s, hit)) return { ok: false };
  const x = hit.x, y = hit.y + 1, z = hit.z;
  s.crops.set(cropKey(x, y, z), { x, y, z, age: 0, species });
  s.inventory.consume(slot);
  s.metaRev++;
  return { ok: true };
}
function plantGardenAt(s, inv, x, y, z, species) {
  if (!isGarden(species) || !plantableSoil(species, s.volume.get(x, y - 1, z)) || !plantSpotFree(s, { x, y: y - 1, z, nx: 0, ny: 1, nz: 0 })) return false;
  const seed = seedOf(species), slot = [...Array(SLOTS).keys()].find((i) => inv.get(i)?.item === seed);
  if (slot === void 0 || !inv.consume(slot)) return false;
  s.crops.set(cropKey(x, y, z), { x, y, z, age: 0, species });
  s.metaRev++;
  return true;
}
var matSupported = (s, x, y, z) => isSolid(s.volume.get(x, y - 1, z)) && blockSpan(s.volume.get(x, y - 1, z))[1] >= 1;
function releaseLadders(s, x, y, z) {
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const id = s.volume.get(x + dx, y, z + dz), [fx, fz] = isLadder(id) ? ladderFacing(ladderTurn(id)) : [0, 0];
    if (isLadder(id) && fx === dx && fz === dz && s.volume.remove(x + dx, y, z + dz)) spillBlock(s, Item.ESCADA, 1, x + dx, y, z + dz);
  }
}
var torchTopSupport = (id) => isSolid(id) && !isLeaves(id) && blockSpan(id)[1] >= 1;
var torchSideSupport = (id) => isFull(id) && !isLeaves(id);
function releaseTorches(s, x, y, z) {
  const drop = (tx, ty, tz) => {
    if (s.volume.remove(tx, ty, tz)) spillBlock(s, Item.TOCHA, 1, tx, ty, tz);
  };
  if (s.volume.get(x, y + 1, z) === T.TORCH) drop(x, y + 1, z);
  if (s.volume.get(x, y + 1, z) === T.CAMPFIRE) {
    if (s.volume.remove(x, y + 1, z)) spillBlock(s, Item.FOGUEIRA, 1, x, y + 1, z);
  }
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const id = s.volume.get(x + dx, y, z + dz);
    if (isWallTorch(id)) {
      const [fx, fz] = ladderFacing(wallTorchTurn(id));
      if (fx === dx && fz === dz) drop(x + dx, y, z + dz);
    }
  }
}
function placeBoat(s, hit, slot, kind) {
  const v = s.volume, x = hit.x + 0.5, z = hit.z + 0.5;
  if (hit.item || !boatWater(v, x, z)) return { ok: false, msg: "O bote se p\xF5e na superf\xEDcie da \xE1gua" };
  if (!boatFits(v, x, z, s.yaw)) return { ok: false, msg: "Falta \xE1gua para o bote" };
  if (s.boats.length >= 64 || s.boats.some((b) => Math.hypot(b.x - x, b.z - z) < 1.6)) return { ok: false, msg: "J\xE1 h\xE1 um bote aqui" };
  s.boats.push({ id: newBoatId(s.boats), kind, x, y: BOAT_Y, z, yaw: s.yaw });
  s.inventory.consume(slot);
  s.metaRev++;
  return { ok: true, msg: BOAT_NAMES[kind] };
}
function mountBoat(s, id) {
  const b = s.boats.find((e) => e.id === id);
  if (!b || s.boatRide) return { ok: false };
  if (Math.hypot(b.x - s.body.x, b.z - s.body.z) > BOAT_REACH + 1.5) return { ok: false, msg: "Longe demais do bote" };
  s.boatRide = { id, speed: 0 };
  const p = boatSeat(b);
  s.body.x = p.x;
  s.body.y = p.y;
  s.body.z = p.z;
  s.body.vx = s.body.vy = s.body.vz = 0;
  s.body.inLiquid = false;
  s.body.onGround = true;
  return { ok: true, msg: "A bordo \xB7 W e S remam, A e D giram, pular desembarca" };
}
function dismountBoat(s) {
  const ride = s.boatRide, b = ride && s.boats.find((e) => e.id === ride.id);
  s.boatRide = null;
  if (b) {
    s.body.x = b.x;
    s.body.z = b.z;
    s.body.y = b.y + 0.6;
    s.body.vx = s.body.vy = s.body.vz = 0;
  }
}
function pickBoat(s, id) {
  const i = s.boats.findIndex((e) => e.id === id), b = s.boats[i];
  if (!b) return { ok: false };
  if (s.boatRide?.id === id) return { ok: false, msg: "Des\xE7a antes de recolher o bote" };
  const item = Item.BOTE_CARVALHO + b.kind;
  s.boats.splice(i, 1);
  s.metaRev++;
  if (s.inventory.canAdd(item, 1)) s.inventory.add(item, 1);
  else {
    let n = 0;
    while (s.drops.has(`m:bote:${n}`)) n++;
    restDrop(s, `m:bote:${n}`, item, b.x, LAKE_LAST_Y + 1, b.z, 1);
  }
  return { ok: true, msg: BOAT_NAMES[b.kind] };
}
function placeWaterPlant(s, hit, slot, block) {
  const kelp = block === T.KELP, label = kelp ? "A alga" : isCoralPlant(block) || isCoralFan(block) ? isCoralFan(block) ? "A gorg\xF4nia" : "O coral" : "A erva marinha";
  const v = s.volume, x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz;
  if (hit.item || !v.editable(x, y, z) || v.get(x, y, z) !== T.LAKE || v.get(x, y + 1, z) !== T.LAKE) return { ok: false, msg: `${label} se planta dentro da \xE1gua, sob a superf\xEDcie` };
  const below = v.get(x, y - 1, z);
  if (!(isFull(below) || kelp && (below === T.KELP || below === T.KELP_TOP))) return { ok: false, msg: "Precisa de um piso firme" };
  if (!v.set(x, y, z, kelp ? T.KELP_TOP : block)) return { ok: false };
  if (kelp && below === T.KELP_TOP) v.set(x, y - 1, z, T.KELP);
  s.inventory.consume(slot);
  return { ok: true };
}
function releaseWaterPlants(s, x, y, z, was) {
  if (was === T.SEAGRASS_TALL_TOP && s.volume.get(x, y - 1, z) === T.SEAGRASS_TALL && s.volume.remove(x, y - 1, z)) spillBlock(s, Item.ERVA_MARINHA, 1, x, y - 1, z);
  for (let yy = y + 1; isWaterPlant(s.volume.get(x, yy, z)); yy++) {
    const item = itemOfBlock(s.volume.get(x, yy, z));
    if (!s.volume.remove(x, yy, z)) break;
    if (item !== null) spillBlock(s, item, 1, x, yy, z);
  }
}
function releaseSapling(s, x, y, z) {
  const id = s.volume.get(x, y, z), item = isSmallPlant(id) ? itemOfBlock(id) : null;
  if (item === null || !s.volume.remove(x, y, z)) return;
  spillBlock(s, item, 1, x, y, z);
}
function stepWater(s, dt) {
  return tickWater(s.volume, dt, {
    crop: (x, y, z) => s.crops.has(cropKey(x, y, z)),
    washed: (x, y, z, id) => {
      if (id === 0) releaseCrop(s, x, y, z);
      else {
        const item = itemOfBlock(id);
        if (item !== null) spillBlock(s, item, 1, x, y, z);
      }
    }
  });
}
function releaseMat(s, x, y, z) {
  if (!isMat(s.volume.get(x, y, z)) || !s.volume.remove(x, y, z)) return;
  spillBlock(s, Item.ESTEIRA, 1, x, y, z);
}
function placeBed(s, hit, slot, color = -1, wood = 0) {
  const x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz, turn = bedTurnFacing(s.yaw), [fx, fz] = ladderFacing(turn), hx = x + fx, hz = z + fz;
  const occupied = s.items;
  for (const [cx, cz] of [[x, z], [hx, hz]]) {
    if (!matSupported(s, cx, y, cz)) return { ok: false, msg: "A cama precisa de piso firme nas duas c\xE9lulas" };
    if (!canPlaceAt(s.volume, s.body, cx, y, cz, occupied, [0, BED_HEIGHT])) return { ok: false };
  }
  const plan2 = planDisplace(s, [[x, y, z], [hx, y, hz]]);
  if (!plan2) return { ok: false, msg: "H\xE1 um item no local e n\xE3o h\xE1 espa\xE7o ao lado para ele" };
  if (!s.volume.place(x, y, z, bedFootId(turn, color, wood))) return { ok: false };
  if (!s.volume.place(hx, y, hz, bedHeadId(turn, color, wood))) {
    s.volume.remove(x, y, z);
    return { ok: false };
  }
  applyDisplace(s, plan2);
  s.inventory.consume(slot);
  return { ok: true };
}
function breakBed(s, x, y, z) {
  const id = s.volume.get(x, y, z);
  if (!isBed(id) || !s.volume.breakable(x, y, z)) return { ok: false };
  const [dx, dz] = bedPartnerOffset(id), px = x + dx, pz = z + dz, color = bedColor(id);
  s.volume.remove(x, y, z);
  if (isBed(s.volume.get(px, y, pz)) && bedTurn(s.volume.get(px, y, pz)) === bedTurn(id)) s.volume.remove(px, y, pz);
  const fx = isBedFoot(id) ? x : px, fz = isBedFoot(id) ? z : pz;
  spillBlock(s, color < 0 ? Item.CAMA : bedItemOf(bedWood(id), color), 1, fx, y, fz);
  return { ok: true };
}
function doorHingeFor(v, x, y, z, turn) {
  const [rx, rz] = doorRight(turn), left = v.get(x - rx, y, z - rz);
  return isDoor(left) && !isDoorUpper(left) && doorTurn(left) === turn && !isDoorHingeRight(left);
}
function placeDoor(s, hit, slot, family = 0) {
  const x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz, turn = marcoTurnFacing(s.yaw);
  if (!matSupported(s, x, y, z)) return { ok: false, msg: "A porta precisa de piso firme" };
  if (!canPlaceAt(s.volume, s.body, x, y, z, s.items, [0, 1])) return { ok: false };
  if (!canPlaceAt(s.volume, s.body, x, y + 1, z, s.items, [0, 1])) return { ok: false, msg: "Falta espa\xE7o em cima para a porta" };
  const plan2 = planDisplace(s, [[x, y, z], [x, y + 1, z]]);
  if (!plan2) return { ok: false, msg: "H\xE1 um item no local e n\xE3o h\xE1 espa\xE7o ao lado para ele" };
  const hinge = doorHingeFor(s.volume, x, y, z, turn);
  if (!s.volume.place(x, y, z, doorId(turn, hinge, false, false, family))) return { ok: false };
  if (!s.volume.place(x, y + 1, z, doorId(turn, hinge, false, true, family))) {
    s.volume.remove(x, y, z);
    return { ok: false };
  }
  applyDisplace(s, plan2);
  s.inventory.consume(slot);
  return { ok: true };
}
function breakDoor(s, x, y, z) {
  const id = s.volume.get(x, y, z);
  if (!isDoor(id) || !s.volume.breakable(x, y, z)) return { ok: false };
  const ly = isDoorUpper(id) ? y - 1 : y;
  for (const yy of [ly, ly + 1]) if (isDoor(s.volume.get(x, yy, z))) s.volume.remove(x, yy, z);
  const fam = doorFamily(id);
  spillBlock(s, fam === 0 ? Item.PORTA_JUNCO : Item.PORTA_CARVALHO + fam - 1, 1, x, ly, z);
  return { ok: true };
}
function useGate(s, x, y, z, id) {
  const b = s.body, turn = gateTurn(id), wood = woodOf(id);
  if (isGateOpen(id)) {
    const cb = blockBoxes(gateId(wood, turn, false))?.[0];
    if (cb && b.x + BODY_HALF > x + cb[0] && b.x - BODY_HALF < x + cb[3] && b.z + BODY_HALF > z + cb[2] && b.z - BODY_HALF < z + cb[5] && b.y < y + 1.5 && b.y + BODY_HEIGHT > y) return { ok: false, msg: "Tem algu\xE9m no caminho" };
    s.volume.set(x, y, z, gateId(wood, turn, false));
    return { ok: true, open: false };
  }
  const [fx, fz] = ladderFacing(turn), side = (b.x - (x + 0.5)) * fx + (b.z - (z + 0.5)) * fz;
  const t = side > 0 ? (turn + 2) % 4 : turn, [ox, oz] = ladderFacing(t);
  if (isSolid(s.volume.get(x + ox, y, z + oz))) return { ok: false, msg: "O port\xE3o n\xE3o abre: tem algo no caminho" };
  s.volume.set(x, y, z, gateId(wood, t, true));
  return { ok: true, open: true };
}
function useTrapdoor(s, x, y, z, id) {
  const next = trapdoorToggled(id), b = s.body;
  for (const cb of blockBoxes(next) ?? []) if (b.x + BODY_HALF > x + cb[0] && b.x - BODY_HALF < x + cb[3] && b.z + BODY_HALF > z + cb[2] && b.z - BODY_HALF < z + cb[5] && b.y < y + cb[4] && b.y + BODY_HEIGHT > y + cb[1]) return { ok: false, msg: "Tem algu\xE9m no caminho" };
  s.volume.set(x, y, z, next);
  return { ok: true, open: isTrapdoorOpen(next) };
}
function useDoor(s, x, y, z) {
  const id = s.volume.get(x, y, z);
  if (isGate(id)) return useGate(s, x, y, z, id);
  if (isTrapdoor(id)) return useTrapdoor(s, x, y, z, id);
  if (!isDoor(id)) return { ok: false };
  const ly = isDoorUpper(id) ? y - 1 : y, lo = s.volume.get(x, ly, z);
  if (!isDoor(lo) || isDoorUpper(lo) || !isDoor(s.volume.get(x, ly + 1, z))) return { ok: false };
  const closing = isDoorOpen(lo);
  if (closing) {
    const cb = blockBoxes(doorToggled(lo))?.[0], b = s.body;
    if (cb && b.x + BODY_HALF > x + cb[0] && b.x - BODY_HALF < x + cb[3] && b.z + BODY_HALF > z + cb[2] && b.z - BODY_HALF < z + cb[5] && b.y < ly + 2 && b.y + BODY_HEIGHT > ly) return { ok: false, msg: "Tem algu\xE9m no caminho da porta" };
  }
  const flip = (cx, cz) => {
    for (const yy of [ly, ly + 1]) {
      const d = s.volume.get(cx, yy, cz);
      if (isDoor(d) && isDoorOpen(d) === closing) s.volume.set(cx, yy, cz, doorToggled(d));
    }
  };
  flip(x, z);
  const [rx, rz] = doorRight(doorTurn(lo)), sgn = isDoorHingeRight(lo) ? -1 : 1, px = x + sgn * rx, pz = z + sgn * rz, pd = s.volume.get(px, ly, pz);
  if (isDoor(pd) && !isDoorUpper(pd) && doorTurn(pd) === doorTurn(lo) && isDoorHingeRight(pd) !== isDoorHingeRight(lo)) flip(px, pz);
  return { ok: true, open: !closing };
}
function useBed(s, x, y, z, sleep = true) {
  const id = s.volume.get(x, y, z);
  if (!isBed(id)) return { ok: false };
  const [dx, dz] = bedPartnerOffset(id), footX = isBedFoot(id) ? x : x + dx, footZ = isBedFoot(id) ? z : z + dz;
  s.spawn = { x: footX, y, z: footZ };
  s.metaRev++;
  if (!canSleep(s.time, s.weather.raining && hasWeather(s.volume.gen.world))) return { ok: true, msg: "Ponto de retorno marcado. S\xF3 se dorme \xE0 noite." };
  if (grunhoNearBed(s.grunhos, x, y, z)) return { ok: true, msg: "Ponto de retorno marcado. N\xE3o d\xE1 para dormir: h\xE1 um Grunho por perto." };
  if (!sleep) return { ok: true, msg: "Ponto de retorno marcado." };
  const wake = tickFrac(WAKE_TICKS);
  if (s.time > wake) s.days++;
  s.time = wake;
  clearWeather(s.weather);
  const gifts = catGifts(s, { x: footX, y, z: footZ }, "eu", Math.random);
  return { ok: true, msg: gifts ? "Voc\xEA dormiu at\xE9 o amanhecer. Seu gato deixou um presente." : "Voc\xEA dormiu at\xE9 o amanhecer. Ponto de retorno marcado." };
}
function catGifts(s, bed, owner, rng) {
  let n = 0;
  for (const f of s.fauna) {
    if (f.kind !== "gato" || f.owner !== owner || Math.hypot(f.body.x - bed.x, f.body.z - bed.z) > CAT_GIFT.range || Math.abs(f.body.y - bed.y) > 6) continue;
    if (rng() >= CAT_GIFT.chance) continue;
    restDrop(s, `presente:${f.id}:${s.days}`, giftFor(rng()), f.body.x, f.body.y, f.body.z, 1);
    n++;
  }
  return n;
}
function bedSpawn(s) {
  const p = s.spawn;
  if (!p || !isBedFoot(s.volume.get(p.x, p.y, p.z))) return null;
  const [fx, fz] = ladderFacing(bedTurn(s.volume.get(p.x, p.y, p.z))), cells = [[p.x, p.z], [p.x + fx, p.z + fz]];
  const isBedCell = (cx, cz) => cells.some(([a, b]) => a === cx && b === cz);
  for (const [cx, cz] of cells) for (const [dx, dz] of [[fz, fx], [-fz, -fx], [-fx, -fz], [fx, fz]]) {
    const nx = cx + dx, nz = cz + dz;
    if (isBedCell(nx, nz) || s.volume.get(nx, p.y, nz) !== T.AIR || s.volume.get(nx, p.y + 1, nz) !== T.AIR || !matSupported(s, nx, p.y, nz)) continue;
    return { x: nx + 0.5, y: p.y, z: nz + 0.5, yaw: Math.atan2(-(cx - nx), -(cz - nz)) };
  }
  return null;
}
function releaseCrop(s, x, y, z) {
  const crop = s.crops.get(cropKey(x, y, z));
  if (!crop) return;
  s.crops.delete(cropKey(x, y, z));
  s.metaRev++;
  const n = isStem(crop.species) ? Math.floor(hash2(s.seed, Math.imul(x, 73856093) ^ Math.imul(z, 83492791) | 0, y + s.days * 1009 + Math.floor(s.time * 1e3)) * 4) : 1;
  if (n > 0) dropShard(s, seedOf(crop.species), x, y, z, n);
}
function collectReed(s, id) {
  const m = /^reed:(-?\d+),(-?\d+),(-?\d+)$/.exec(id);
  if (!m || s.items.at(Number(m[1]), Number(m[2]), Number(m[3])) !== id) return { ok: false };
  if (!s.inventory.canAdd(Item.GLASS_REED)) return FULL;
  s.inventory.add(Item.GLASS_REED);
  s.collected.add(id);
  s.collectedRev++;
  return { ok: true };
}
function collectNut(s, id) {
  if (s.regrow.has(id) || !/^nut:(-?\d+),(-?\d+),(-?\d+)$/.test(id)) return { ok: false };
  const m = /^nut:(-?\d+),(-?\d+),(-?\d+)$/.exec(id);
  if (s.items.at(Number(m[1]), Number(m[2]), Number(m[3])) !== id) return { ok: false };
  if (!s.inventory.canAdd(Item.NOZ, NUT_YIELD)) return FULL;
  s.inventory.add(Item.NOZ, NUT_YIELD);
  s.regrow.set(id, NUT_REGROW_S);
  s.collectedRev++;
  return { ok: true, msg: `${NUT_YIELD} nozes colhidas` };
}
function eatFromSlot(s, slot) {
  const stack = s.inventory.get(slot);
  if (stack && isMilkBucket(stack.item)) {
    s.inventory.replace(slot, Item.BALDE_MADEIRA);
    return { ok: true, msg: "Voc\xEA bebeu o leite" };
  }
  const food = stack ? foodOf(stack.item) : null;
  if (!stack || !food) return { ok: false };
  if (!eat(s.vitals, food)) return { ok: false, msg: "Sem fome agora" };
  const poison = poisonOf(stack.item);
  s.inventory.consume(slot);
  if (poison > 0) {
    applyPoison(s.vitals, poison);
    return { ok: true, msg: "Voc\xEA foi envenenado" };
  }
  return { ok: true };
}
function furnaceAt(s, x, y, z) {
  const id = s.volume.get(x, y, z);
  if (!rulesOf(id)) return null;
  const k3 = furnaceKey(x, y, z);
  let f = s.furnaces.get(k3);
  if (!f) {
    f = newFurnace();
    s.furnaces.set(k3, f);
    s.metaRev++;
  }
  return f;
}
function furnaceMoveIn(s, x, y, z, slot, invSlot) {
  const f = furnaceAt(s, x, y, z), st = s.inventory.get(invSlot);
  if (!f || !st) return { ok: false };
  const rules = rulesOf(s.volume.get(x, y, z));
  if (!accepts(slot, st.item, rules.station)) return { ok: false, msg: slot === "fuel" ? "Isso n\xE3o queima" : rules.station === "furnace" ? "A fornalha n\xE3o cozinha isso" : "O braseiro n\xE3o cozinha isso" };
  const cur = f[slot];
  if (cur && cur.item !== st.item) return { ok: false, msg: "O espa\xE7o j\xE1 tem outro item" };
  const room = maxStack(st.item) - (cur?.count ?? 0), n = Math.min(room, st.count);
  if (n <= 0) return { ok: false, msg: "O espa\xE7o est\xE1 cheio" };
  f[slot] = { item: st.item, count: (cur?.count ?? 0) + n };
  for (let i = 0; i < n; i++) s.inventory.consume(invSlot);
  s.metaRev++;
  return { ok: true };
}
function furnaceTakeOut(s, x, y, z, slot) {
  const f = furnaceAt(s, x, y, z), st = f?.[slot];
  if (!f || !st) return { ok: false };
  if (!s.inventory.canAdd(st.item, st.count)) return FULL;
  s.inventory.add(st.item, st.count);
  f[slot] = null;
  s.metaRev++;
  return { ok: true };
}
function chestAt(s, x, y, z) {
  const id = s.volume.get(x, y, z);
  if (!isChest(id)) return null;
  const k3 = furnaceKey(x, y, z);
  let c = s.chests.get(k3);
  if (!c) {
    c = newChest(chestSlotsOf(id));
    s.chests.set(k3, c);
  }
  return c;
}
function chestMoveIn(s, x, y, z, invSlot) {
  const c = chestAt(s, x, y, z), st = s.inventory.get(invSlot);
  if (!c || !st || invSlot >= SLOTS) return { ok: false };
  if (chestRoom(c, st.item) < st.count) return { ok: false, msg: "Ba\xFA cheio" };
  const taken = s.inventory.take(invSlot);
  chestPut(c, taken);
  s.metaRev++;
  return { ok: true };
}
function chestTakeOut(s, x, y, z, slot) {
  const c = chestAt(s, x, y, z), st = c && Number.isInteger(slot) && slot >= 0 && slot < c.length ? c[slot] : null;
  if (!c || !st) return { ok: false };
  if (!s.inventory.canAdd(st.item, st.count)) return FULL;
  s.inventory.add(st.item, st.count, st.wear ?? 0);
  c[slot] = null;
  s.metaRev++;
  return { ok: true };
}
function spillChest(s, x, y, z) {
  const k3 = furnaceKey(x, y, z), c = s.chests.get(k3);
  if (!c) return;
  const ry = y;
  c.forEach((st, n) => {
    if (!st) return;
    const id = `k:${x},${y},${z}:${n}`;
    s.drops.set(id, { id, item: st.item, ...st.count > 1 ? { count: st.count } : {}, ...st.wear ? { wear: st.wear } : {}, x, y: ry, z });
    s.dropsRev++;
  });
  s.chests.delete(k3);
  s.metaRev++;
}
function spillFurnace(s, x, y, z) {
  const k3 = furnaceKey(x, y, z), f = s.furnaces.get(k3);
  if (!f) return;
  const ry = y;
  ["input", "fuel", "output"].forEach((slot, n) => {
    const st = f[slot];
    if (!st) return;
    const id = `f:${x},${y},${z}:${n}`;
    s.drops.set(id, { id, item: st.item, ...st.count > 1 ? { count: st.count } : {}, x, y: ry, z });
    s.dropsRev++;
  });
  s.furnaces.delete(k3);
  s.metaRev++;
}
function wearHeldTool(s, action) {
  const held = s.inventory.get(s.selected);
  if (!held) return { broken: false };
  const cost = wearCost(held.item, action);
  const r = cost > 0 ? s.inventory.damage(s.selected, cost) : null;
  return r?.broken ? { broken: true, name: ITEM_NAMES[held.item] } : { broken: false };
}
function breakOrCollect(s, hit) {
  if (hit.item) return collectItem(s, hit.item);
  const block = s.volume.get(hit.x, hit.y, hit.z);
  const r = breakOrCollectBlock(s, hit);
  if (!r.ok) return r;
  const w = wearHeldTool(s, { type: "break_block", block });
  return w.broken ? { ...r, broken: true, msg: `${w.name} quebrou` } : r;
}
function breakOrCollectBlock(s, hit) {
  if (hit.item) return collectItem(s, hit.item);
  const { x, y, z } = hit;
  if (!s.volume.breakable(x, y, z)) return { ok: false };
  if (isCobweb(s.volume.get(x, y, z))) return s.volume.remove(x, y, z) ? { ok: true } : { ok: false };
  if (isBed(s.volume.get(x, y, z))) return breakBed(s, x, y, z);
  if (isDoor(s.volume.get(x, y, z))) return breakDoor(s, x, y, z);
  if (isCopperVein(s.volume.get(x, y, z))) {
    if (!isPick(s.inventory.get(s.selected)?.item)) return { ok: false, msg: "S\xF3 p\xF3 nos dedos. Falta uma picareta." };
    const reed0 = s.items.at(x, y + 1, z);
    if (!s.volume.remove(x, y, z)) return { ok: false };
    dropShard(s, Item.COPPER_SHARD, x, y, z, COPPER_YIELD);
    releaseReed(s, reed0, x, y + 1, z);
    return { ok: true };
  }
  if (isAmberVein(s.volume.get(x, y, z))) {
    if (!isPick(s.inventory.get(s.selected)?.item)) return { ok: false, msg: "S\xF3 p\xF3 nos dedos. Falta uma picareta." };
    const reed0 = s.items.at(x, y + 1, z);
    if (!s.volume.remove(x, y, z)) return { ok: false };
    dropShard(s, Item.EMBER, x, y, z, amberYield(x, y, z));
    releaseReed(s, reed0, x, y + 1, z);
    return { ok: true };
  }
  const reed = s.items.at(x, y + 1, z);
  if (s.volume.get(x, y, z) === T.EMBER) {
    if (!s.volume.remove(x, y, z)) return { ok: false };
    dropShard(s, Item.EMBER, x, y, z);
    releaseReed(s, reed, x, y + 1, z);
    return { ok: true };
  }
  const item = itemOfBlock(s.volume.get(x, y, z));
  if (item === null) return { ok: false };
  const count = s.volume.get(x, y, z) === T.MELON ? 3 + Math.floor(hash2(s.seed, Math.imul(x, 73856093) ^ Math.imul(z, 83492791) | 0, y) * 5) : dropCountOf(s.volume.get(x, y, z));
  const block = s.volume.get(x, y, z);
  const direct = item === Item.LANTERN;
  if (direct && !s.inventory.canAdd(item, count)) return FULL;
  if (!s.volume.remove(x, y, z)) return { ok: false };
  if (direct) s.inventory.add(item, count);
  else if (isLeaves(block)) dropLeafLoot(s, x, y, z, block);
  else if (block === T.GLASS) {
  } else if (!metalBlockDrops(block, s.inventory.get(s.selected)?.item)) {
  } else if (isOre(block)) {
    const d = oreDropFor(block, s.inventory.get(s.selected)?.item, x, y, z);
    if (d) {
      spillBlock(s, d.item, d.count, x, y, z);
      awardOre(s, block, BLOCK_NAMES[block] ?? "Min\xE9rio");
    }
  } else spillBlock(s, item, count, x, y, z);
  if (block === T.GRASS) {
    const seed = wildSeedAt(x, y, z);
    if (seed !== null) spillBlock(s, seed, 1, x, y, z);
  }
  if (isBrazier(block) || isFurnace(block)) spillFurnace(s, x, y, z);
  if (isChest(block)) spillChest(s, x, y, z);
  if (isVein(block)) dropShard(s, block === T.VEIN_ROCK ? 5 : 6, x, y, z);
  releaseReed(s, reed, x, y + 1, z);
  releaseCrop(s, x, y + 1, z);
  releaseMat(s, x, y + 1, z);
  releaseSapling(s, x, y + 1, z);
  releaseLadders(s, x, y, z);
  releaseTorches(s, x, y, z);
  releaseWaterPlants(s, x, y, z, block);
  if (isBed(s.volume.get(x, y + 1, z))) breakBed(s, x, y + 1, z);
  if (isDoor(s.volume.get(x, y + 1, z))) breakDoor(s, x, y + 1, z);
  return { ok: true };
}
function releaseReed(s, id, x, y, z) {
  if (!id || !id.startsWith("reed:") || s.collected.has(id)) return;
  s.collected.add(id);
  s.collectedRev++;
  dropShard(s, Item.GLASS_REED, x, y, z);
}
function restDrop(s, id, item, x, y, z, count) {
  if (count < 1 || s.drops.has(id)) return;
  const cx = Math.floor(x), cy = Math.floor(y), cz = Math.floor(z);
  s.drops.set(
    id,
    { id, item, ...count > 1 ? { count } : {}, x: cx, y: cy, z: cz }
    /* cai por gravidade (ADR 0098) */
  );
  s.dropsRev++;
}
function dropShard(s, item, x, y, z, count = 1) {
  const id = `v:${x},${y},${z}`;
  if (s.drops.has(id)) return;
  s.drops.set(id, { id, item, ...count > 1 ? { count } : {}, x, y, z });
  s.dropsRev++;
}
var PICKUP_DELAY_S = 0.5;
var DROP_LIFE_S = 300;
function spillBlock(s, item, count, x, y, z) {
  let n = 0;
  while (s.drops.has(`b:${x},${y},${z}:${n}`)) n++;
  const id = `b:${x},${y},${z}:${n}`;
  s.drops.set(id, { id, item, ...count > 1 ? { count } : {}, x, y, z });
  s.dropFx.set(id, { delay: PICKUP_DELAY_S, age: 0 });
  s.dropsRev++;
}
function dropLeafLoot(s, x, y, z, id) {
  for (const [item, count] of leafLoot(s.seed, x, y, z, id)) spillBlock(s, item, count, x, y, z);
}
function dropArrow(s, x, y, z) {
  const cx = Math.floor(x), cy = Math.floor(y), cz = Math.floor(z);
  if (cy < -64 || cy > 319) return;
  spillBlock(s, Item.FLECHA, 1, cx, cy, cz);
}
function mergeDrops(s) {
  const cells = /* @__PURE__ */ new Map();
  for (const d of s.drops.values()) {
    if (d.wear || s.dropFx.get(d.id)?.fy !== void 0) continue;
    const k3 = `${d.x},${d.y},${d.z},${d.item},${everLasts(d.id) ? 1 : 0}`, l = cells.get(k3);
    if (l) l.push(d);
    else cells.set(k3, [d]);
  }
  let merged = false;
  for (const l of cells.values()) {
    if (l.length < 2) continue;
    const cap = maxStack(l[0].item), age = (d) => s.dropFx.get(d.id)?.age ?? 0;
    l.sort((a, b) => age(a) - age(b) || (a.id < b.id ? -1 : 1));
    let keep = l[0];
    for (let i = 1; i < l.length; i++) {
      const o = l[i], sum = (keep.count ?? 1) + (o.count ?? 1);
      if (sum > cap) {
        keep = o;
        continue;
      }
      const kf = s.dropFx.get(keep.id), of = s.dropFx.get(o.id);
      if (kf && of) kf.delay = Math.max(kf.delay, of.delay);
      keep = { ...keep, count: sum };
      s.drops.set(keep.id, keep);
      s.drops.delete(o.id);
      s.dropFx.delete(o.id);
      s.dropsRev++;
      merged = true;
    }
  }
  return merged;
}
var PICKUP_RADIUS = 1.425;
var everLasts = (id) => id.startsWith("d:");
function collectNearby(s, px, py, pz, dt = 0) {
  let collected = 0, full = false, moved = dt > 0 ? stepDrops(s, dt) : settleDrops(s);
  if (mergeDrops(s)) moved = true;
  for (const d of [...s.drops.values()]) {
    let fx = s.dropFx.get(d.id);
    if (!fx && !everLasts(d.id)) {
      fx = { delay: 0, age: 0 };
      s.dropFx.set(d.id, fx);
    }
    if (fx) {
      fx.delay = Math.max(0, fx.delay - dt);
      fx.age += dt;
      if (!everLasts(d.id) && fx.age >= DROP_LIFE_S) {
        s.drops.delete(d.id);
        s.dropFx.delete(d.id);
        s.dropsRev++;
        moved = true;
        continue;
      }
      if (fx.delay > 0) continue;
    }
    const dd = s.drops.get(d.id);
    if (Math.hypot(dd.x + 0.5 - px, dd.z + 0.5 - pz) > PICKUP_RADIUS || py > dd.y + 1.5 || py + 1.8 < dd.y) continue;
    const item = dd.item, count = dd.count ?? 1;
    if (!s.inventory.canAdd(item, count)) {
      full = true;
      continue;
    }
    s.inventory.add(item, count, dd.wear ?? 0);
    s.drops.delete(dd.id);
    s.dropFx.delete(dd.id);
    s.dropsRev++;
    collected++;
  }
  return { collected, full, moved };
}
function useBucket(s, hit, slot) {
  const stack = s.inventory.get(slot);
  if (!stack) return { ok: false };
  const v = s.volume;
  if (isBucketEmpty(stack.item)) {
    if (v.get(hit.x, hit.y, hit.z) !== T.LAKE) return { ok: false, msg: "Aponte o balde para o lago" };
    if (v.flow.has(`${hit.x},${hit.y},${hit.z}`)) return { ok: false, msg: "O balde s\xF3 recolhe a fonte, n\xE3o a \xE1gua que corre" };
    if (!v.set(hit.x, hit.y, hit.z, T.AIR)) return { ok: false };
    const name = ITEM_NAMES[stack.item];
    s.inventory.replace(slot, bucketFilled(stack.item));
    if (s.inventory.damage(slot, maxDurability(stack.item) === null ? 0 : 1)?.broken) return { ok: true, broken: true, msg: `${name} quebrou` };
    return { ok: true, msg: "Balde cheio" };
  }
  if (!hit.item && v.get(hit.x, hit.y, hit.z) === T.LAKE && v.makeSource(hit.x, hit.y, hit.z)) {
    s.inventory.replace(slot, bucketEmptied(stack.item));
    return { ok: true, msg: "L\xEDquido despejado" };
  }
  const x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz;
  if (hit.item || !v.editable(x, y, z) || v.get(x, y, z) !== T.AIR) return { ok: false, msg: "Aqui n\xE3o d\xE1 para despejar" };
  const occupied = s.items.at(x, y, z) ?? [...s.drops.values()].find((d) => d.x === x && d.y === y && d.z === z)?.id ?? null;
  if (occupied || !v.set(x, y, z, T.LAKE)) return { ok: false, msg: "Aqui n\xE3o d\xE1 para despejar" };
  s.inventory.replace(slot, bucketEmptied(stack.item));
  return { ok: true, msg: "L\xEDquido despejado" };
}
function reelIn(s, slot, rng = Math.random) {
  const f = s.fishing;
  s.fishing = null;
  s.dropsRev++;
  if (!f || f.phase !== "bite") return { ok: true, msg: "Linha recolhida" };
  const fish = rollFish(rng);
  awardFish(s, ITEM_NAMES[fish] ?? "Peixe");
  if (s.inventory.canAdd(fish, 1)) s.inventory.add(fish, 1);
  else {
    let n = 0;
    while (s.drops.has(`f:${f.x},${f.y},${f.z}:${n}`)) n++;
    restDrop(s, `f:${f.x},${f.y},${f.z}:${n}`, fish, f.x, f.y, f.z, 1);
  }
  const w = s.inventory.damage(slot, 1);
  return w?.broken ? { ok: true, broken: true, msg: `Pescou: ${ITEM_NAMES[fish]} \xB7 a vara quebrou` } : { ok: true, msg: `Pescou: ${ITEM_NAMES[fish]}` };
}
function useRod(s, hit, slot, rng = Math.random) {
  if (s.fishing) return reelIn(s, slot, rng);
  const v = s.volume;
  if (hit.item || v.get(hit.x, hit.y, hit.z) !== T.LAKE) return { ok: false, msg: "Lance a vara na \xE1gua" };
  let y = hit.y;
  while (v.get(hit.x, y + 1, hit.z) === T.LAKE) y++;
  if (v.get(hit.x, y + 1, hit.z) !== T.AIR) return { ok: false, msg: "Falta espa\xE7o livre sobre a \xE1gua" };
  s.fishing = newBobber(hit.x, y + 1, hit.z, rng, bonusOf(s.hero).fishWaitMult);
  s.dropsRev++;
  return { ok: true, msg: "Vara lan\xE7ada" };
}
function useSoilTool(s, hit, hoe) {
  const { x, y, z } = hit;
  if (hit.item || hit.ny !== 1 || !s.volume.editable(x, y, z)) return { ok: false, msg: hoe ? "A enxada ara a face de cima da terra" : "A p\xE1 abre caminho na face de cima da grama" };
  const block = s.volume.get(x, y, z), to = hoe ? hoeResult(s.volume, block, x, y, z) : shovelResult(block);
  if (to === null) return { ok: false, msg: hoe ? "Aqui n\xE3o d\xE1 para arar" : "Aqui n\xE3o d\xE1 para abrir caminho" };
  if (s.volume.get(x, y + 1, z) !== T.AIR) return { ok: false, msg: "Falta espa\xE7o livre em cima" };
  if (!s.volume.set(x, y, z, to)) return { ok: false };
  const w = wearHeldTool(s, { type: "use" });
  return w.broken ? { ok: true, broken: true, msg: `${w.name} quebrou` } : { ok: true };
}
function placeFromSlot(s, hit, slot) {
  const held = s.inventory.get(slot)?.item, block = held ? blockOfItem(held) : null;
  const r = placeFromSlotCore(s, hit, slot);
  if (r.ok && block !== null && isCoralBlock(block)) watchCoral(s, hit.x + hit.nx, hit.y + hit.ny, hit.z + hit.nz);
  return r;
}
function placeFromSlotCore(s, hit, slot) {
  const stack = s.inventory.get(slot);
  if (!stack) return { ok: false };
  if (isHoe(stack.item) || isShovel(stack.item)) return useSoilTool(s, hit, isHoe(stack.item));
  if (isBoatItem(stack.item)) return placeBoat(s, hit, slot, stack.item - Item.BOTE_CARVALHO);
  {
    const wp = blockOfItem(stack.item);
    if (wp !== null && (stack.item === Item.ERVA_MARINHA || stack.item === Item.ALGA || isCoralPlant(wp) || isCoralFan(wp))) return placeWaterPlant(s, hit, slot, wp === T.KELP ? T.KELP : wp);
  }
  if (stack.item === Item.VARA_PESCA) return useRod(s, hit, slot);
  if (isBucket(stack.item)) return useBucket(s, hit, slot);
  if (stack.item === Item.NOZ && canPlantNut(s, hit)) return plantCrop(s, hit, slot, "noz");
  const garden = gardenSpeciesOf(stack.item);
  if (garden && hit.ny === 1 && !hit.item && plantableSoil(garden, s.volume.get(hit.x, hit.y, hit.z)) && plantSpotFree(s, hit)) return plantCrop(s, hit, slot, garden);
  if (garden && !foodOf(stack.item)) return { ok: false, msg: "A semente se planta no topo da terra arada" };
  if ((foodOf(stack.item) || isMilkBucket(stack.item)) && !canPlantHeld(s, hit, stack.item)) return eatFromSlot(s, slot);
  if (stack.item === Item.GLASS_REED) return plantCrop(s, hit, slot, "junco");
  let block = blockOfItem(stack.item);
  if (block === null) return { ok: false, msg: "Este item n\xE3o se coloca" };
  if (isDoor(block)) return placeDoor(s, hit, slot, doorFamily(block));
  if (isBedFoot(block)) return placeBed(s, hit, slot, bedColor(block), Math.max(0, bedWood(block)));
  if (block === T.LADDER) {
    if (hit.ny !== 0 || hit.item) return { ok: false, msg: "A escada se prende \xE0 lateral de um bloco" };
    if (!isFull(s.volume.get(hit.x, hit.y, hit.z))) return { ok: false, msg: "A escada precisa de um bloco inteiro atr\xE1s" };
    block = ladderId(ladderTurnOf(hit.nx, hit.nz));
  } else if (block === T.TORCH) {
    const base = s.volume.get(hit.x, hit.y, hit.z);
    if (hit.item || hit.ny < 0) return { ok: false, msg: "A tocha n\xE3o se prende por baixo" };
    if (hit.ny > 0) {
      if (!torchTopSupport(base)) return { ok: false, msg: "A tocha precisa de um apoio firme" };
    } else if (!torchSideSupport(base)) return { ok: false, msg: "A tocha precisa de um bloco inteiro para se prender" };
    else block = wallTorchId(ladderTurnOf(hit.nx, hit.nz));
  } else if (block === T.CAMPFIRE) {
    const base = s.volume.get(hit.x, hit.y, hit.z);
    if (hit.item || hit.ny <= 0 || !torchTopSupport(base)) return { ok: false, msg: "A fogueira precisa de um ch\xE3o firme" };
  } else if (block === T.WORKBENCH) block = workbenchId(workbenchTurnFacing(s.yaw));
  else if (block === T.MARCO) block = marcoId(marcoTurnFacing(s.yaw));
  else if (block === T.PAINEL) block = panelIdFacing(s.yaw);
  else if (block === T.REED_STAIR) block = stairId(marcoTurnFacing(s.yaw));
  else if (block === T.STONE_STAIR) block = stairId(marcoTurnFacing(s.yaw), true);
  else if (isTrapdoor(block)) block = trapdoorId(woodOf(block), marcoTurnFacing(s.yaw), false, hit.ny < 0 || hit.ny === 0 && (hit.hy ?? 0) >= 0.5);
  else if (isGate(block)) block = gateId(woodOf(block), marcoTurnFacing(s.yaw), false);
  else if (isWoodStair(block)) block = woodStairId(woodOf(block), marcoTurnFacing(s.yaw));
  else if (block === T.REED_CHAIR) block = chairId(marcoTurnFacing(s.yaw));
  else if (block === T.FURNACE) block = furnaceId(carpentryTurnFacing(s.yaw), false);
  else if (block === T.CARPENTRY) block = carpentryId(carpentryTurnFacing(s.yaw));
  else if (isOrvalisChest(block)) block = orvalisChestId(chestTurnFacing(s.yaw), chestWood(block));
  else if (block === T.CHEST) block = chestId(chestTurnFacing(s.yaw));
  if (isSlabBottom(block)) {
    const r = resolveSlabPlacement(s.volume.get(hit.x, hit.y, hit.z), hit.ny, hit.hy, block);
    if (r.merge) {
      const target = s.volume.get(hit.x, hit.y, hit.z);
      const added = isSlabBottom(target) ? [0.5, 1] : [0, 0.5];
      const b = s.body;
      const overlap = hit.x + 1 > b.x - BODY_HALF && hit.x < b.x + BODY_HALF && hit.z + 1 > b.z - BODY_HALF && hit.z < b.z + BODY_HALF && hit.y + added[1] > b.y + 1e-4 && hit.y + added[0] < b.y + BODY_HEIGHT;
      if (overlap || !s.volume.editable(hit.x, hit.y, hit.z) || !s.volume.set(hit.x, hit.y, hit.z, r.block)) return { ok: false };
      s.inventory.consume(slot);
      return { ok: true };
    }
    block = r.block;
  }
  const x = hit.x + hit.nx, y = hit.y + hit.ny, z = hit.z + hit.nz;
  if (isSapling(block) && !saplingSoil(s.volume.get(x, y - 1, z))) return { ok: false, msg: "A muda precisa de grama ou terra" };
  if (isFlower(block) && !flowerSoil(s.volume.get(x, y - 1, z))) return { ok: false, msg: "A flor precisa de grama ou terra" };
  if (isMushroom(block) && !mushroomSoil(s.volume.get(x, y - 1, z))) return { ok: false, msg: "O cogumelo precisa de um bloco firme embaixo" };
  if (block === T.MAT && !matSupported(s, x, y, z)) return { ok: false, msg: "A esteira precisa de piso firme" };
  const occupied = s.items;
  if (!canPlaceAt(s.volume, s.body, x, y, z, occupied, blockSpan(block))) return { ok: false };
  const plan2 = planDisplace(s, [[x, y, z]]);
  if (!plan2) return { ok: false, msg: "H\xE1 um item no local e n\xE3o h\xE1 espa\xE7o ao lado para ele" };
  if (!s.volume.place(x, y, z, block)) return { ok: false };
  applyDisplace(s, plan2);
  s.inventory.consume(slot);
  return { ok: true };
}
function dieAndRespawn(s) {
  const x = Math.floor(s.body.x), y = Math.max(Y_MIN + 2, Math.floor(s.body.y)), z = Math.floor(s.body.z);
  const stacks = s.inventory.takeAll();
  const ry = y;
  stacks.forEach((st, n) => {
    const id = `d:${x},${ry},${z}:${n}`;
    s.drops.set(id, { id, item: st.item, ...st.count > 1 ? { count: st.count } : {}, ...st.wear ? { wear: st.wear } : {}, x, y: ry, z });
  });
  if (stacks.length) s.dropsRev++;
  s.selected = Math.min(s.selected, 8);
  const a = bedSpawn(s) ?? s.volume.gen.arrival;
  s.body = newBody(a.x, a.y, a.z);
  s.yaw = a.yaw;
  s.pitch = -0.12;
  revive(s.vitals);
  applyHeroBonuses(s);
  s.vitals.health = s.vitals.maxHealth;
  return stacks.length;
}
function shootBow(s, dir, sinceS, owner, id) {
  const held = s.inventory.get(s.selected);
  if (!held || !isBow(held.item)) return { ok: false };
  const p = bowProgress(sinceS);
  if (p < BOW_MIN_PROGRESS) return { ok: false };
  let slot = -1;
  for (let i = 0; i < SLOTS; i++) if (s.inventory.get(i)?.item === Item.FLECHA) {
    slot = i;
    break;
  }
  if (slot < 0) return { ok: false, msg: "Sem flechas" };
  s.inventory.consume(slot);
  const w = wearHeldTool(s, { type: "use" });
  s.arrows.push(newArrow(id, owner, s.body.x + dir.x * 0.6, s.body.y + EYE_HEIGHT + dir.y * 0.6, s.body.z + dir.z * 0.6, dir.x, dir.y, dir.z, bowPower(p)));
  return { ok: true, ...w.broken ? { broken: true, msg: `${w.name} quebrou` } : {} };
}

// src/titan/combat.ts
var ATTACK_REACH = 3;
var ATTACK_COOLDOWN_S = 0.35;
function attackCooldownOf(item) {
  const t = toolOf(item);
  if (!t) return FIST_COOLDOWN_S;
  switch (t.kind) {
    case "axe":
      return 0.8;
    case "pick":
      return 0.5;
    case "shovel":
      return 0.6;
    case "hoe":
      return t.tier === "wood" ? 0.6 : 0.35;
    default:
      return ATTACK_COOLDOWN_S;
  }
}
var FIST_COOLDOWN_S = 0.2;
var ATTACK_TICK_S = 0.05;
var CRIT_MIN_PROGRESS = 0.848;
var CRIT_MULT = 1.5;
var MIN_STRIKE_GAP_S = 0.1;
var attackProgress = (sinceS, cooldownS) => Math.min(1, Math.max(0, (sinceS + ATTACK_TICK_S / 2) / cooldownS));
var chargeFactor = (p) => 0.2 + 0.8 * p * p;
var COMBO_WINDOW_S = 1.2;
var COMBO_HITS = 3;
var COMBO_KNOCK = 1.6;
function comboStep(sinceLastS, prev) {
  const n = sinceLastS <= COMBO_WINDOW_S ? prev + 1 : 1;
  return n >= COMBO_HITS ? { combo: 0, knock: COMBO_KNOCK } : { combo: n, knock: 1 };
}
function strikeDamage(item, o = {}) {
  const p = o.progress ?? 1, crit = !!o.crit && p >= CRIT_MIN_PROGRESS;
  return { damage: damageOf(item) * chargeFactor(p) * (crit ? CRIT_MULT : 1), crit };
}
var FIST_DAMAGE = 1;
var WEAPON_DAMAGE = {
  [Item.STONE_DAGGER]: 4,
  [Item.COPPER_DAGGER]: 6,
  [Item.STONE_PICK]: 2,
  [Item.COPPER_PICK]: 3,
  [Item.PICARETA_MADEIRA]: 2,
  [Item.PICARETA_PEDRA]: 3,
  [Item.MACHADO_MADEIRA]: 7,
  [Item.MACHADO_PEDRA]: 9,
  [Item.PA_MADEIRA]: 2.5,
  [Item.PA_PEDRA]: 3.5,
  [Item.ENXADA_MADEIRA]: 1,
  [Item.ENXADA_PEDRA]: 1,
  // Wiki (ADR 0170)
  [Item.PICARETA_COBRE]: 3,
  [Item.MACHADO_COBRE]: 9,
  [Item.PA_COBRE]: 3.5,
  [Item.ENXADA_COBRE]: 1,
  [Item.ESPADA_COBRE]: 5,
  // Wiki (ADR 0226): cobre
  [Item.PICARETA_OURO]: 2,
  [Item.MACHADO_OURO]: 7,
  [Item.PA_OURO]: 2.5,
  [Item.ENXADA_OURO]: 1,
  [Item.ESPADA_OURO]: 4,
  [Item.PICARETA_DIAMANTE]: 5,
  [Item.MACHADO_DIAMANTE]: 9,
  [Item.PA_DIAMANTE]: 5.5,
  [Item.ENXADA_DIAMANTE]: 1,
  [Item.ESPADA_DIAMANTE]: 7,
  // ouro e diamante (Wiki; pá de ouro 2,5 inferida)
  [Item.PICARETA_FERRO]: 4,
  [Item.MACHADO_FERRO]: 9,
  [Item.PA_FERRO]: 4.5,
  [Item.ENXADA_FERRO]: 1,
  [Item.ESPADA_FERRO]: 6,
  // e ferro
  [Item.ESPADA_MADEIRA]: 4,
  [Item.ESPADA_PEDRA]: 5,
  [Item.CLAVA_MADEIRA]: 5
};
var damageOf = (item) => item ? WEAPON_DAMAGE[item] ?? FIST_DAMAGE : FIST_DAMAGE;
var LOOT = { pequeno: { meat: 1, plate: 1 }, grande: { meat: 2, plate: 1 } };
var RESPAWN_S = 600;
function attackCreature(s, index, o = {}) {
  const f = s.creatures[index];
  if (!f) return { ok: false, damage: 0, dead: false, broken: false };
  const { damage: raw, crit } = meleeStrike(s, o);
  const w = o.ranged ? { broken: false, name: void 0 } : wearHeldTool(s, { type: "attack" });
  const r = hurtFarejador(f, raw, s.body.x, s.body.z, o.knock), damage = r.dealt;
  if (!r.dead) return { ok: true, crit, damage, dead: false, broken: w.broken, toolName: w.name, msg: w.broken ? `${w.name} quebrou` : void 0 };
  const loot = LOOT[f.kind];
  awardKill(s, "farejador", KINDS[f.kind].name);
  s.creatures.splice(index, 1);
  s.respawn.set(f.id, RESPAWN_S);
  s.metaRev++;
  const base = `m:${f.id}:${Math.floor(f.clock * 10)}`;
  let n = 0;
  while (s.drops.has(`${base}:${n}:0`) || s.drops.has(`${base}:${n}:1`)) n++;
  restDrop(s, `${base}:${n}:0`, Item.RAW_MEAT, f.body.x, f.body.y, f.body.z, loot.meat);
  restDrop(s, `${base}:${n}:1`, Item.PLATE, f.body.x, f.body.y, f.body.z, loot.plate);
  return { ok: true, crit, damage, dead: true, broken: w.broken, toolName: w.name, loot, msg: `${KINDS[f.kind].name} abatido: ${loot.meat} ${loot.meat > 1 ? "por\xE7\xF5es" : "por\xE7\xE3o"} de carne e ${loot.plate} placa${w.broken ? `; ${w.name} quebrou` : ""}` };
}
function tickRespawn(s, dt) {
  const back = [];
  const gen = s.volume.gen;
  for (const [id, left] of [...s.respawn]) {
    const rest = left - dt;
    if (rest > 0) {
      s.respawn.set(id, rest);
      continue;
    }
    s.respawn.delete(id);
    const sp = creatureSpecs(gen).find((c) => c.id === id);
    if (sp && !s.creatures.some((c) => c.id === id)) {
      const f = newFromSpec(sp, gen.seed);
      s.creatures.push(f);
      back.push(f);
    }
    s.metaRev++;
  }
  return back;
}
function attackFauna(s, index, o = {}) {
  const f = s.fauna[index];
  if (!f) return { ok: false, damage: 0, dead: false, broken: false };
  const { damage: raw, crit } = meleeStrike(s, o);
  const w = o.ranged ? { broken: false, name: void 0 } : wearHeldTool(s, { type: "attack" });
  const r = hurtFauna(f, raw, s.body.x, s.body.z, o.knock), damage = r.dealt;
  const broke = w.broken ? `${w.name} quebrou` : void 0;
  if (!r.dead) return { ok: true, crit, damage, dead: false, broken: w.broken, toolName: w.name, msg: broke };
  s.fauna.splice(index, 1);
  s.metaRev++;
  if (!f.baby) awardKill(s, f.kind, FAUNA_KINDS[f.kind].name);
  const loot = faunaLoot(f.kind, s.seed, Math.floor(f.clock * 10) + index * 7919, f.baby), base = `m:${f.id}`;
  let n = 0;
  while (loot.some((_, i) => s.drops.has(`${base}:${n}:${i}`))) n++;
  loot.forEach((l, i) => restDrop(s, `${base}:${n}:${i}`, l.item, f.body.x, f.body.y, f.body.z, l.count));
  const txt = loot.map((l) => `${l.count} ${ITEM_NAMES[l.item]}`).join(", ");
  return { ok: true, crit, damage, dead: true, broken: w.broken, toolName: w.name, msg: `${FAUNA_KINDS[f.kind].name}${f.baby ? " (filhote)" : ""} abatido${txt ? `: ${txt}` : ""}${broke ? `; ${broke}` : ""}` };
}
function attackGrunho(s, index, by = null, o = {}) {
  const g = s.grunhos[index];
  if (!g || !grunhoAlive(g)) return { ok: false, damage: 0, dead: false, broken: false };
  const { damage: raw, crit } = meleeStrike(s, o);
  const w = o.ranged ? { broken: false, name: void 0 } : wearHeldTool(s, { type: "attack" });
  const r = hurtGrunho(g, raw, by, s.body.x, s.body.z, o.knock), damage = r.dealt;
  const broke = w.broken ? `${w.name} quebrou` : void 0;
  if (!r.dead) return { ok: true, crit, damage, dead: false, broken: w.broken, toolName: w.name, msg: broke };
  awardKill(s, "grunho", "Grunho");
  const loot = grunhoDrops(g, s.seed), base = `m:${g.id}`;
  let n = 0;
  while (s.drops.has(`${base}:${n}`)) n++;
  loot.forEach((l, i) => restDrop(s, `${base}:${n}:${i}`, l.item, g.body.x, g.body.y, g.body.z, l.count));
  const txt = loot.map((l) => `${l.count} ${ITEM_NAMES[l.item]}`).join(", ");
  return { ok: true, crit, damage, dead: true, broken: w.broken, toolName: w.name, msg: `Grunho abatido${txt ? `: ${txt}` : ""}${broke ? `; ${broke}` : ""}` };
}
function meleeStrike(s, o) {
  if (o.damage !== void 0) return { damage: o.damage, crit: !!o.crit };
  const r = strikeDamage(s.inventory.get(s.selected)?.item, o);
  return { damage: r.damage * bonusOf(s.hero).damageMult, crit: r.crit };
}
function tickArrows(s, dt, viewOf = () => s) {
  const hits = [];
  s.arrows = s.arrows.filter((a) => {
    const r = stepArrow(a, dt, s.volume, arrowTargets(s));
    if (r.state === "fly") return true;
    if (r.state === "block") dropArrow(s, a.x, a.y, a.z);
    if (r.state === "hit" && r.target) {
      const who = viewOf(a.owner) ?? s, dmg = a.dmg * (r.headshot ? HEADSHOT_MULT : 1), o = { damage: dmg, crit: !!r.headshot, ranged: true, knock: 0.5 };
      const res = r.target.kind === "fauna" ? attackFauna(who, r.target.index, o) : r.target.kind === "grunho" ? attackGrunho(who, r.target.index, a.owner, o) : attackCreature(who, r.target.index, o);
      if (res.ok) hits.push({ owner: a.owner, damage: res.damage, headshot: !!r.headshot, dead: res.dead });
    }
    return false;
  });
  return hits;
}

// src/titan/goap.ts
var PLAN_MAX_DEPTH = 10;
var PLAN_MAX_NODES = 4e3;
var val = (f, k3) => f[k3] ?? 0;
function holds(c, f) {
  const v = val(f, c.key);
  switch (c.op) {
    case ">=":
      return v >= c.value;
    case "<=":
      return v <= c.value;
    case ">":
      return v > c.value;
    case "<":
      return v < c.value;
    case "==":
      return v === c.value;
    default:
      return v !== c.value;
  }
}
var satisfied = (conds, f) => conds.every((c) => holds(c, f));
function applyAction(a, f) {
  const out = { ...f };
  for (const e of a.effects) out[e.key] = e.op === "set" ? e.value : val(out, e.key) + e.value;
  return out;
}
function plan(facts, want, actions, seed = 0) {
  if (satisfied(want, facts)) return [];
  if (!actions.length) return null;
  const keys = [.../* @__PURE__ */ new Set([...want.map((c) => c.key), ...actions.flatMap((a) => [...a.pre.map((c) => c.key), ...a.effects.map((e) => e.key)])])].sort();
  const sig = (f) => keys.map((k3) => val(f, k3)).join(",");
  const minCost = Math.min(...actions.map((a) => a.cost));
  const h = (f) => satisfied(want, f) ? 0 : minCost;
  const nodes = [{ f: facts, g: 0, h: h(facts), parent: -1, action: null, depth: 0, order: 0 }];
  const best = /* @__PURE__ */ new Map([[sig(facts), 0]]);
  const open2 = [0];
  const tie = (idx2) => hash2(seed, idx2, 17);
  let expanded = 0;
  while (open2.length && expanded < PLAN_MAX_NODES) {
    open2.sort((a, b) => nodes[a].g + nodes[a].h - (nodes[b].g + nodes[b].h) || nodes[a].g - nodes[b].g || nodes[a].order - nodes[b].order || tie(a) - tie(b));
    const idx2 = open2.shift(), n = nodes[idx2];
    if (satisfied(want, n.f)) {
      const out = [];
      for (let i = idx2; nodes[i].action; i = nodes[i].parent) out.unshift(nodes[i].action);
      return out;
    }
    if (n.depth >= PLAN_MAX_DEPTH) continue;
    expanded++;
    actions.forEach((a, ai) => {
      if (!satisfied(a.pre, n.f)) return;
      const f = applyAction(a, n.f), g = n.g + a.cost, s = sig(f);
      if ((best.get(s) ?? Infinity) <= g) return;
      best.set(s, g);
      nodes.push({ f, g, h: h(f), parent: idx2, action: a, depth: n.depth + 1, order: n.order * 64 + ai + 1 });
      open2.push(nodes.length - 1);
    });
  }
  return null;
}
function chooseGoal(facts, goals, actions, seed = 0) {
  const order = goals.map((g, i) => ({ g, i })).filter(({ g }) => g.priority > 0 && !satisfied(g.want, facts)).sort((a, b) => b.g.priority - a.g.priority || a.i - b.i);
  for (const { g } of order) {
    const p = plan(facts, g.want, actions, seed);
    if (p && p.length) return { goal: g, plan: p };
  }
  return null;
}
var newMind = (c) => ({ goal: c.goal.id, steps: c.plan, at: 0, age: 0 });

// src/titan/breaking.ts
var HOLD_MS = 200;
var COLLECT_MS = 350;
var BASE_MS = 1500;
var NEEDS_TOOL_MS = 5e3;
var TICK_MS = 50;
var TOOL_SPEED = { wood: 2, rock: 4, copper: 5, iron: 6, gold: 12, diamond: 8 };
var SOIL_SOFT = 0.5;
var SOIL = 0.6;
var HARD_PLANK = 2;
var STONE_H = 1.5;
var SMOOTH_H = 2;
var LEGACY_SAND = 0.27;
var LEGACY_SLAB = 0.53;
var LEGACY_ICE = 0.53;
var LEGACY_COLLECT = 0.1;
var COPPER_ORE = 3;
var HARDNESS = /* @__PURE__ */ new Map();
var setH = (h, ...ids) => ids.forEach((i) => HARDNESS.set(i, h));
setH(SOIL_SOFT, T.DIRT, T.BEACH, T.DIRT_INFERTILE, T.SAND, T.DAMP_SAND);
setH(SOIL, T.GRASS, T.FARMLAND_DRY, T.FARMLAND_WET, T.CLAY_BLOCK);
setH(0.65, T.PATH);
setH(STONE_H, T.STONE, T.STONE_BRICK, T.DARK_ROCK, T.VEIN_ROCK, T.CARAPACE, T.EMBER_BLOCK);
setH(SMOOTH_H, T.STONE_SMOOTH, T.BRICK_BLOCK, T.STONE_SLAB, T.STONE_SLAB_TOP, T.STONE_STAIR, T.STONE_STAIR_90, T.STONE_STAIR_180, T.STONE_STAIR_270, T.SLAB, T.SLAB_TOP, T.SLAB_DOUBLE, ...Array.from({ length: 16 }, (_, m) => T.STONE_WALL + m));
setH(3.5, T.BRAZIER, T.BRAZIER_LIT, ...Array.from({ length: 8 }, (_, t) => T.FURNACE + t));
setH(HARD_PLANK, T.LOG_OAK, T.LOG_CHERRY, T.LOG_BIRCH, T.PLANKS_OAK, T.PLANKS_CHERRY, T.PLANKS_BIRCH, ...Array.from({ length: 6 }, (_, i) => T.SLAB_OAK + i), ...Array.from({ length: 12 }, (_, i) => T.STAIR_OAK + i), ...Array.from({ length: 48 }, (_, i) => T.FENCE_OAK + i), ...Array.from({ length: 24 }, (_, i) => T.GATE_OAK + i));
setH(2.5, T.CARPENTRY, T.CARPENTRY_90, T.CARPENTRY_180, T.CARPENTRY_270, T.WORKBENCH, T.WORKBENCH_90, T.WORKBENCH_180, T.WORKBENCH_270, T.CHEST, T.CHEST_90, T.CHEST_180, T.CHEST_270, ...Array.from({ length: 4 }, (_, t) => T.OCHEST + t), ...Array.from({ length: 4 }, (_, t) => T.OCHEST_CHERRY + t), ...Array.from({ length: 4 }, (_, t) => T.OCHEST_BIRCH + t));
for (let k3 = 0; k3 < 16; k3++) for (const base of [T.OBED, T.OBED_CHERRY, T.OBED_BIRCH]) HARDNESS.set(base + k3, 0.2);
setH(0.2, T.LEAVES_OAK, T.LEAVES_CHERRY, T.LEAVES_BIRCH, T.BED, T.BED_90, T.BED_180, T.BED_270, T.BED_HEAD, T.BED_HEAD_90, T.BED_HEAD_180, T.BED_HEAD_270);
setH(LEGACY_SAND, T.REED_BLOCK);
setH(LEGACY_SLAB, T.REED_SLAB, T.REED_SLAB_TOP, T.REED_STAIR, T.REED_STAIR_90, T.REED_STAIR_180, T.REED_STAIR_270, T.REED_CHAIR, T.REED_CHAIR_90, T.REED_CHAIR_180, T.REED_CHAIR_270);
for (let d = T.DOOR; d <= T.DOOR_LAST; d++) HARDNESS.set(d, LEGACY_SLAB);
for (let d = T.DOOR_WOOD; d <= T.TRAPDOOR_LAST; d++) HARDNESS.set(d, 3);
setH(LEGACY_ICE, T.FROST, T.VEIN_FROST, T.EMBER);
for (let i = 0; i < 10; i++) setH(1.5, T.CORAL_BLOCK + i);
setH(0.5, T.DRIED_KELP_BLOCK);
setH(1, T.MELON);
setH(1, T.PUMPKIN);
setH(3, T.COAL_ORE, T.COPPER_ORE, T.IRON_ORE, T.GOLD_ORE, T.DIAMOND_ORE);
setH(5, T.COAL_BLOCK, T.IRON_BLOCK, T.DIAMOND_BLOCK, T.RAW_IRON_BLOCK, T.RAW_GOLD_BLOCK, T.RAW_COPPER_BLOCK);
setH(3, T.GOLD_BLOCK, T.COPPER_BLOCK);
setH(4, T.COBWEB);
setH(0.3, T.GLASS);
setH(2, T.CAMPFIRE);
setH(0, T.TORCH, T.TORCH_WALL, T.TORCH_WALL_90, T.TORCH_WALL_180, T.TORCH_WALL_270);
setH(LEGACY_COLLECT, T.MARCO, T.MARCO_90, T.MARCO_180, T.MARCO_270, T.PAINEL, T.PAINEL_Z);
var hardnessOf = (block) => block === void 0 ? null : block === T.VEIN_COPPER || block === T.EMBER_VEIN ? COPPER_ORE : HARDNESS.get(block) ?? null;
var toTick = (ms) => Math.ceil(ms / TICK_MS - 1e-9) * TICK_MS;
function breakTotalMs(kind, block, pick = false) {
  if (kind === "creature") return null;
  if (kind === "lantern" || kind === "shard") return COLLECT_MS;
  const tier = pick === true ? "rock" : pick || null;
  const h = hardnessOf(block);
  if (h === null) return null;
  if (block === T.VEIN_COPPER || block === T.EMBER_VEIN) return tier ? HOLD_MS + toTick(h * BASE_MS / TOOL_SPEED[tier]) : null;
  const right = tier !== null && (pick === true ? blockToolOf(block) === "pick" : blockToolOf(block) !== null);
  const needsTool = blockToolOf(block) === "pick";
  const ms = right && tier ? h * BASE_MS / TOOL_SPEED[tier] : h * (needsTool ? NEEDS_TOOL_MS : BASE_MS);
  return HOLD_MS + toTick(ms);
}
var ROCK_CLASS = /* @__PURE__ */ new Set([T.DARK_ROCK, T.VEIN_ROCK, T.SLAB, T.SLAB_TOP, T.SLAB_DOUBLE, T.BRAZIER, T.BRAZIER_LIT, ...Array.from({ length: 8 }, (_, t) => T.FURNACE + t), T.CARAPACE, T.EMBER_BLOCK, T.COAL_ORE, T.COPPER_ORE, T.IRON_ORE, T.GOLD_ORE, T.DIAMOND_ORE, T.COAL_BLOCK, T.IRON_BLOCK, T.GOLD_BLOCK, T.COPPER_BLOCK, T.DIAMOND_BLOCK, T.RAW_IRON_BLOCK, T.RAW_GOLD_BLOCK, T.RAW_COPPER_BLOCK, T.STONE, T.STONE_SMOOTH, T.STONE_BRICK, T.STONE_STAIR, T.STONE_STAIR_90, T.STONE_STAIR_180, T.STONE_STAIR_270, T.BRICK_BLOCK, ...Array.from({ length: 16 }, (_, m) => T.STONE_WALL + m), T.STONE_SLAB, T.STONE_SLAB_TOP]);
var WOOD_CLASS = /* @__PURE__ */ new Set([T.CAMPFIRE, T.OCHEST, T.OCHEST + 1, T.OCHEST + 2, T.OCHEST + 3, ...Array.from({ length: 4 }, (_, t) => T.OCHEST_CHERRY + t), ...Array.from({ length: 4 }, (_, t) => T.OCHEST_BIRCH + t), ...Array.from({ length: T.TRAPDOOR_LAST - T.DOOR_WOOD + 1 }, (_, i) => T.DOOR_WOOD + i), ...Array.from({ length: 6 }, (_, i) => T.SLAB_OAK + i), ...Array.from({ length: 12 }, (_, i) => T.STAIR_OAK + i), ...Array.from({ length: 48 }, (_, i) => T.FENCE_OAK + i), ...Array.from({ length: 24 }, (_, i) => T.GATE_OAK + i), T.LOG_OAK, T.LOG_CHERRY, T.LOG_BIRCH, T.PLANKS_OAK, T.PLANKS_CHERRY, T.PLANKS_BIRCH, T.CARPENTRY, T.CARPENTRY_90, T.CARPENTRY_180, T.CARPENTRY_270, T.WORKBENCH, T.WORKBENCH_90, T.WORKBENCH_180, T.WORKBENCH_270, T.CHEST, T.CHEST_90, T.CHEST_180, T.CHEST_270]);
var SOIL_CLASS = /* @__PURE__ */ new Set([T.GRASS, T.DIRT, T.BEACH, T.PATH, T.FARMLAND_DRY, T.FARMLAND_WET, T.DIRT_INFERTILE, T.CLAY_BLOCK, T.SAND, T.DAMP_SAND]);
function blockToolOf(block) {
  if (block === void 0) return null;
  if (ROCK_CLASS.has(block) || isPickVein(block) || isWall(block)) return "pick";
  if (WOOD_CLASS.has(block) || block === T.MELON || block === T.PUMPKIN) return "axe";
  if (isCoralBlock(block)) return "pick";
  if (SOIL_CLASS.has(block)) return "shovel";
  if (block === T.COBWEB) return "sword";
  if (isLeaves(block)) return "hoe";
  return null;
}
function toolAdvantage(item, block) {
  const t = toolOf(item);
  return t && blockToolOf(block) === t.kind ? t.tier : null;
}

// src/titan/villa.ts
var VILLA = {
  /** Segundos entre dois avisos ao mesmo jogador. */
  warnCooldownS: 20,
  /** Quanto o NPC corre mais que anda. */
  runMul: 2.6,
  /** Distância (m) a que o NPC para de quem avisa. */
  warnReachM: 1.6,
  /** Desiste de chegar (e avisa de longe) depois destes segundos. */
  giveUpS: 20,
  /** Tomé: segundos entre duas quebras, alcance (m) e tempo máximo tentando um bloco. */
  breakEveryS: 2,
  breakReachM: 2.2,
  breakGiveUpS: 15,
  /** Folga (m) para dentro do muro nos alvos. */
  margin: 1.5,
  /** A partir de quantos avisos ao mesmo jogador a fala é a firme (ADR 0213). */
  firmFromWarning: 3,
  /** Alcance (m) da bancada para fabricar. */
  stationReachM: 3
};
var inVillage = (v, x, z) => x >= v.x0 + 1 && x < v.x1 && z >= v.z0 + 1 && z < v.z1;
var clampToVillage = (v, x, z) => ({
  x: Math.min(v.x1 - VILLA.margin, Math.max(v.x0 + 1 + VILLA.margin, x)),
  z: Math.min(v.z1 - VILLA.margin, Math.max(v.z0 + 1 + VILLA.margin, z))
});
var isBuildingBlock = (id) => id !== T.AIR && !isTorch(id) && !isWallTorch(id) && !isCampfire(id);
var WARN_LINES = {
  bento: ["Ei! Aqui dentro da vila n\xE3o se constr\xF3i, forasteiro!", "Pare com isso! N\xE3o queremos constru\xE7\xE3o nenhuma dentro do muro."],
  amelia: ["Ei, voc\xEA! N\xE3o queremos obras dentro da vila!", "Por favor, construa l\xE1 fora. Aqui dentro a gente n\xE3o quer."],
  tome: ["Ei! Nada de construir na vila! Eu mesmo desfa\xE7o isso!", "Isso n\xE3o fica aqui! A vila n\xE3o quer constru\xE7\xE3o sua."],
  gaspar: ["Alto l\xE1. Construir dentro da vila n\xE3o \xE9 permitido.", "Recolha isso. A vila n\xE3o aceita obra de fora."]
};
var FIRM_WARN_LINES = {
  bento: ["Basta! A coroa n\xE3o admite mais obra nenhuma aqui dentro."],
  amelia: ["\xC9 a \xFAltima vez. Depois disso, o Tom\xE9 desfaz tudo."],
  tome: ["Eu avisei! J\xE1 estou indo desfazer."],
  gaspar: ["\xDAltima vez. Depois disso, o Tom\xE9 desfaz tudo."]
};
var warnLine = (npcId, seed, firm = false) => {
  const l = (firm ? FIRM_WARN_LINES[npcId] : void 0) ?? WARN_LINES[npcId] ?? WARN_LINES.gaspar;
  return l[Math.abs(seed) % l.length];
};
var DEED_LINES = {
  tome: {
    undo: ["Isso n\xE3o ficava aqui. Desculpe, \xE9 a regra da vila.", "Desfeito! O material volta para o ch\xE3o, pode pegar."],
    craft: ["Peguei emprestado o seu m\xE9todo: t\xE1bua mais haste e pronto.", "Essa ferramenta ainda est\xE1 quentinha de carpintaria."]
  },
  gaspar: {
    craft: ["A espada gastou. Hora da bancada, que ningu\xE9m faz ronda sem ela.", "Pedra e haste: o resto \xE9 paci\xEAncia."],
    night: ["Noite fechada. Quem ficar fora do muro, fica por conta pr\xF3pria.", "Os grunhos j\xE1 acordaram. Eu tamb\xE9m."]
  }
};
var deedLine = (npcId, kind, seed) => {
  const l = DEED_LINES[npcId]?.[kind];
  return l ? l[Math.abs(seed) % l.length] : null;
};
var VillageWatch = class {
  constructor(box) {
    this.box = box;
  }
  box;
  placed = /* @__PURE__ */ new Map();
  warned = /* @__PURE__ */ new Map();
  /** Quantos avisos cada jogador já levou (ADR 0213: do 3º em diante a fala é a firme). */
  strikes = /* @__PURE__ */ new Map();
  key = (x, y, z) => `${x},${y},${z}`;
  /** Registra um bloco posto por um jogador; só vale dentro da vila e se for construção. */
  note(x, y, z, id) {
    if (!inVillage(this.box, x + 0.5, z + 0.5) || !isBuildingBlock(id)) return false;
    this.placed.set(this.key(x, y, z), { x, y, z });
    return true;
  }
  /** Adota obras já feitas (arquivo antigo): só construção, dentro da vila, que não seja porta, portão ou alçapão (o NPC as abre e fecha). */
  adopt(cells) {
    for (const [x, y, z, id] of cells) if (!isOpenable(id)) this.note(x, y, z, id);
  }
  clear(x, y, z) {
    this.placed.delete(this.key(x, y, z));
  }
  /** Pode avisar este jogador agora (e marca)? No máximo um aviso a cada `warnCooldownS`. */
  canWarn(playerId, clock) {
    const last = this.warned.get(playerId);
    if (last !== void 0 && clock - last < VILLA.warnCooldownS) return false;
    this.warned.set(playerId, clock);
    this.strikes.set(playerId, (this.strikes.get(playerId) ?? 0) + 1);
    return true;
  }
  /** O aviso que acabou de ser marcado para este jogador é o firme (3º ou mais)? */
  firm(playerId) {
    return (this.strikes.get(playerId) ?? 0) >= VILLA.firmFromWarning;
  }
  nearest(x, z) {
    let best = null, bd = Infinity;
    for (const c of this.placed.values()) {
      const d = Math.hypot(c.x + 0.5 - x, c.z + 0.5 - z);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    return best;
  }
  toData() {
    return [...this.placed.values()].map((c) => [c.x, c.y, c.z]);
  }
  fromData(d) {
    this.placed.clear();
    if (!Array.isArray(d)) return;
    for (const c of d.slice(0, 4096)) if (Array.isArray(c) && c.length === 3 && c.every((n) => Number.isInteger(n))) this.placed.set(this.key(c[0], c[1], c[2]), { x: c[0], y: c[1], z: c[2] });
  }
};
var TIER_RANK = { wood: 1, rock: 2, copper: 3 };
function bestToolSlot(bag, block) {
  const need = blockToolOf(block);
  if (!need) return null;
  let best = null, rank = 0;
  for (let i = 0; i < 36; i++) {
    const s = bag.get(i), t = s ? toolOf(s.item) : null;
    if (t && t.kind === need && (TIER_RANK[t.tier] ?? 0) > rank) {
      rank = TIER_RANK[t.tier] ?? 0;
      best = i;
    }
  }
  return best;
}
function tableNear(vol, x, y, z, reach = VILLA.stationReachM) {
  let best = null, bd = Infinity;
  const r = Math.ceil(reach);
  for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) for (let dy = -1; dy <= 2; dy++) {
    const cx = Math.floor(x) + dx, cy = Math.floor(y) + dy, cz = Math.floor(z) + dz;
    if (!isCraftingTable(vol.get(cx, cy, cz))) continue;
    const d = Math.hypot(cx + 0.5 - x, cz + 0.5 - z);
    if (d <= reach && d < bd) {
      bd = d;
      best = { x: cx, y: cy, z: cz };
    }
  }
  return best;
}
function craftToolFor(bag, block, atTable) {
  const need = blockToolOf(block);
  if (!need) return null;
  const options = RECIPES.filter((r) => r.world === "orvalis" && isTool(r.result.item) && toolOf(r.result.item)?.kind === need).sort((a, b) => (TIER_RANK[toolOf(b.result.item).tier] ?? 0) - (TIER_RANK[toolOf(a.result.item).tier] ?? 0));
  for (const r of options) if (craft(bag, r, atTable ? "workbench" : null).ok) return r.result.item;
  return null;
}
function craftItem(bag, item, atTable) {
  for (let i = 0; i < 36; i++) if (bag.get(i)?.item === item) return false;
  const r = RECIPES.find((q) => q.world === "orvalis" && q.result.item === item);
  return !!r && craft(bag, r, atTable ? "workbench" : null).ok;
}

// src/titan/npc.ts
var NPCS = {
  bento: {
    id: "bento",
    name: "Bento Barrodoce",
    role: "Fazendeiro",
    width: 0.8,
    height: 1.6,
    walk: 1,
    work: "hoe",
    // do tamanho do Grunho (0,8 × 1,6 m)
    lines: [
      "Bom dia! A ab\xF3bora que batizei de Rei Greg\xF3rio est\xE1 quase pronta para a coroa\xE7\xE3o.",
      "Toda colheita \xE9 uma coroa\xE7\xE3o, e eu sou o mestre de cerim\xF4nias.",
      "Cuidado com os canteiros: cada broto aqui \xE9 s\xFAdito da coroa.",
      "Se o trigo estiver dourado, \xE9 sinal de que o reino vai bem.",
      "Minha Am\xE9lia diz que as ab\xF3boras-reis rendam a melhor sopa. Que trai\xE7\xE3o!",
      "Quem planta com paci\xEAncia colhe com rever\xEAncia. Vossa Majestade, a Batata, agradece."
    ],
    kit: [[Item.SEMENTE_TRIGO, 6], [Item.CENOURA, 6], [Item.BATATA, 6], [Item.SEMENTE_BETERRABA, 6]],
    // 6 de cada para plantar (ADR 0160, provisório)
    chatter: ["Am\xE9lia, a ab\xF3bora Rei Greg\xF3rio ser\xE1 coroada amanh\xE3. J\xE1 ensaiei o discurso!", "O trigo est\xE1 t\xE3o dourado hoje que merece t\xEDtulo de duque.", "Sopa de rei? S\xF3 depois da cerim\xF4nia, minha querida."]
  },
  amelia: {
    id: "amelia",
    name: "Am\xE9lia Barrodoce",
    role: "Pomareira",
    width: 0.8,
    height: 1.6,
    walk: 1,
    work: "feed",
    // do tamanho do Bento e do Grunho
    lines: [
      "Bom dia! Se for para a horta, n\xE3o deixe o Bento batizar mais ab\xF3boras: j\xE1 s\xE3o reis demais.",
      "As galinhas comem melhor do que muita gente do reino.",
      "Ma\xE7\xE3 boa \xE9 a que ainda est\xE1 na \xE1rvore. A do cesto j\xE1 \xE9 conversa de sopa.",
      "Rei de ab\xF3bora n\xE3o paga imposto, mas rende uma sopa de primeira.",
      "O Bento diz que a colheita \xE9 uma coroa\xE7\xE3o. Eu digo que \xE9 segunda-feira.",
      "Se sobrar ra\xE7\xE3o, deixe no cocho. Galinha agradecida bota o dobro."
    ],
    kit: [[Item.TRIGO, 12], [Item.CENOURA, 4], [Item.BATATA, 4], [Item.SEMENTE_TRIGO, 8]],
    // estoque da casa calibrado por simulação (ADR 0160, v0.251.0): leva vacas, galinhas e ovelhas a 6 sem esperar o trigo do Bento (~2 dias)
    chatter: ["Bento, rei de ab\xF3bora n\xE3o paga imposto, mas rende uma sopa e tanto.", "As galinhas j\xE1 comeram duas vezes e ainda pedem mais.", "Se for coroar mais um legume, avisa antes: eu quero o cetro de colher."]
  },
  // ADR 0203: filho do Bento e da Amélia; 14 anos, **menor** que os adultos (modelo de 1,49 m); só fala, rota de inspeção, sem GOAP nem bolsa útil (falas provisórias do texto da ficha do Drive)
  tome: {
    id: "tome",
    name: "Tom\xE9 Barrodoce",
    role: "Aprendiz de apicultor",
    width: 0.8,
    height: 1.5,
    walk: 1.1,
    work: "inspect",
    lines: [
      "Oi! Estou fazendo a ronda das colmeias. N\xE3o tenho nenhuma ainda, mas j\xE1 cumprimento todas.",
      "Meu pai batiza ab\xF3boras, minha m\xE3e alimenta galinhas e eu converso com abelhas. Somos uma fam\xEDlia ocupada.",
      "O balde \xE9 para o mel. Por enquanto est\xE1 vazio, mas \xE9 treino.",
      "Quando eu tiver uma colmeia, ela vai se chamar Dona Zunzum.",
      "Meu tio Gaspar diz que a ronda \xE9 coisa s\xE9ria. Eu digo que as abelhas tamb\xE9m.",
      "Sardas? Herdei da mam\xE3e. O nariz \xE9 do papai e o topete \xE9 todo meu."
    ],
    chatter: ["Pai, a Dona Zunzum ainda n\xE3o existe, mas j\xE1 tem endere\xE7o: aquele canto ali.", "M\xE3e, hoje conversei com sete abelhas. Seis n\xE3o responderam.", "Tio Gaspar, posso segurar a espada? S\xF3 um pouquinho. Pouquinho mesmo."],
    kit: [[Item.PICARETA_MADEIRA, 1], [Item.MACHADO_MADEIRA, 1], [Item.PA_MADEIRA, 1], [Item.BALDE_MADEIRA, 1], [Item.TABUA_CARVALHO, 8], [Item.HASTE, 8], [Item.STONE, 8]]
    // ADR 0210: as ferramentas para desfazer obra de jogador e o material para repor pelas receitas
  },
  // ADR 0203: irmão do Bento, guardião da aldeia; 44 anos, atarracado (modelo de 1,66 m), Espada de Pedra na mão; só fala, não luta (invulnerável como os outros)
  gaspar: {
    id: "gaspar",
    name: "Gaspar Barrodoce",
    role: "Guardi\xE3o",
    width: 0.8,
    height: 1.7,
    walk: 0.9,
    work: "guard",
    lines: [
      "Ronda tranquila. Os grunhos ficam do lado de fora enquanto eu estiver de p\xE9.",
      "Dois toques no port\xE3o e as crian\xE7as sabem que a ronda acabou.",
      "Bom dia. Se ouvir um grunho, volte para dentro do muro e me chame.",
      "Sou irm\xE3o do Bento, mas a coroa\xE7\xE3o de ab\xF3bora eu deixo para ele.",
      "Calma e aten\xE7\xE3o: \xE9 o que a espada pede. O resto \xE9 paci\xEAncia.",
      "Meu sobrinho Tom\xE9 acha que toda ronda \xE9 uma visita. Talvez ele tenha raz\xE3o."
    ],
    chatter: ["Bento, a ronda est\xE1 limpa. Sua ab\xF3bora est\xE1 a salvo da realeza rival.", "Am\xE9lia, o Tom\xE9 me seguiu a manh\xE3 inteira. Disse que era \u201Cinspe\xE7\xE3o\u201D.", "Tom\xE9, espada n\xE3o \xE9 brinquedo. Mas pode olhar de perto."],
    kit: [[Item.ESPADA_PEDRA, 1], [Item.TABUA_CARVALHO, 2], [Item.HASTE, 4], [Item.STONE, 6]]
    // ADR 0210: a espada da ronda e o material para repô-la
  }
};
var WALK_REF6 = 4.3;
var STUCK_S = 6;
var ARRIVE = 0.25;
var HOE_CYCLE_S = 1.6;
var FEED_CYCLE_S = 2.2;
var NPC_SCHEDULE = { wake: 500, meet: 8e3, afternoon: 1e4, home: 12e3, day: 24e3 };
var TALK_NEAR = 3.5;
var TALK_FAR = 5;
function npcBlock(frac) {
  const t = (frac % 1 + 1) % 1 * NPC_SCHEDULE.day;
  return t < NPC_SCHEDULE.wake ? "sleep" : t < NPC_SCHEDULE.meet ? "work" : t < NPC_SCHEDULE.afternoon ? "meet" : t < NPC_SCHEDULE.home ? "work" : "sleep";
}
function newNpc(sp, seed, frac) {
  const def = NPCS[sp.def];
  if (!def) throw new Error(`NPC desconhecido: ${sp.def}`);
  const first = sp.route[0];
  const n = { id: sp.id, def, body: newBody(sp.x, sp.y, sp.z), yaw: first ? faunaYaw6(first.faceX - sp.x, first.faceZ - sp.z) : 0, phase: "walk", t: 0, route: sp.route, stop: 0, stuck: 0, clock: 0, seed: Math.floor(hash2(seed, sp.id.length * 131 + sp.id.charCodeAt(0), 61) * 4294967296), mode: "work", at: sp.workVia ?? "", path: [], workVia: sp.workVia, graph: sp.graph, meet: sp.meet, home: sp.home, prevPhase: "walk", doorOpen: false, bag: kitBag(def), farm: sp.farm, feed: sp.feed };
  if (frac !== void 0 && sp.home && npcBlock(frac) === "sleep") lieDown(n);
  return n;
}
function kitBag(def) {
  const bag = Inventory.starting();
  for (const [item, count] of def.kit) bag.add(item, count);
  return bag;
}
var npcBagsToData = (list) => Object.fromEntries(list.map((n) => [n.id, n.bag.toData()]));
function npcBagsFromData(list, data) {
  if (!data || typeof data !== "object") return;
  const rec = data;
  for (const n of list) if (Object.prototype.hasOwnProperty.call(rec, n.id)) n.bag = Inventory.fromData(rec[n.id]);
}
var newNpcsFromSpecs = (specs, seed, frac) => specs.map((sp) => newNpc(sp, seed, frac));
var npcSpecs = (g) => [...g.npcs ?? []];
function graphPath(g, from, to) {
  if (from === to) return [from];
  const next = /* @__PURE__ */ new Map();
  for (const [a, b] of g.edges) {
    (next.get(a) ?? next.set(a, []).get(a)).push(b);
    (next.get(b) ?? next.set(b, []).get(b)).push(a);
  }
  const prev = /* @__PURE__ */ new Map([[from, ""]]), queue = [from];
  while (queue.length) {
    const cur = queue.shift();
    for (const nb of next.get(cur) ?? []) if (!prev.has(nb)) {
      prev.set(nb, cur);
      if (nb === to) {
        const out = [to];
        let c = cur;
        while (c) {
          out.unshift(c);
          c = prev.get(c) ?? "";
        }
        return out;
      }
      queue.push(nb);
    }
  }
  return [];
}
function lieDown(n) {
  const bed = n.home.bed;
  n.phase = "sleep";
  n.mode = "sleep";
  n.path = [];
  n.t = 0;
  n.at = n.home.via;
  n.body.x = bed.x;
  n.body.y = bed.y;
  n.body.z = bed.z;
  n.body.vx = n.body.vz = n.body.vy = 0;
  n.yaw = bed.yaw;
}
function startMode(n, want) {
  if (n.phase === "sleep" && n.home) {
    const ap = n.home.bed.approach;
    n.body.x = ap.x;
    n.body.z = ap.z;
    n.body.y = n.home.bed.floorY;
    n.body.vx = n.body.vz = n.body.vy = 0;
  }
  n.mode = want;
  n.stuck = 0;
  n.t = 0;
  n.stop = 0;
  n.phase = "walk";
  n.path = [];
  n.fm = void 0;
  if (!n.graph) return;
  const via = want === "work" ? n.workVia : want === "meet" ? n.meet?.via : n.home?.via;
  if (!via) return;
  n.path = graphPath(n.graph, n.at, via).map((id) => ({ x: n.graph.nodes[id].x, z: n.graph.nodes[id].z, node: id }));
  if (want === "meet" && n.meet) n.path.push({ x: n.meet.x, z: n.meet.z });
  if (want === "sleep" && n.home) n.path.push({ x: n.home.bed.approach.x, z: n.home.bed.approach.z });
}
var angleDiff = (a, b) => {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
var turnToward = (n, target, dt) => {
  const d = angleDiff(n.yaw, target), step = 5 * dt;
  n.yaw += Math.abs(d) <= step ? d : Math.sign(d) * step;
};
function stepNpc(n, vol, dt, ctx = {}) {
  n.clock += dt;
  n.t += dt;
  const b = n.body, want = ctx.frac === void 0 ? "work" : ((m) => m === "sleep" ? n.home ? "sleep" : "work" : m === "meet" ? n.meet ? "meet" : "work" : "work")(npcBlock(ctx.frac));
  if (want !== n.mode) startMode(n, want);
  if (n.phase === "sleep") return { moving: false };
  if (ctx.door && n.graph) for (const d of n.graph.doors) {
    const dist3 = Math.hypot(b.x - (d.x + 0.5), b.z - (d.z + 0.5)), involved = n.at === d.a || n.at === d.b || n.path.some((p) => p.node === d.a || p.node === d.b);
    const held = (ctx.npcs ?? []).some((o) => o !== n && o.phase !== "sleep" && Math.hypot(o.body.x - (d.x + 0.5), o.body.z - (d.z + 0.5)) < 2.2);
    const key2 = `${d.x},${d.y},${d.z}`;
    if (involved && dist3 < 1.9) {
      ctx.door(d.x, d.y, d.z, true);
      n.doorOpen = true;
      n.doorKey = key2;
    } else if (n.doorOpen && n.doorKey === key2 && dist3 > 2.6 && !held) {
      ctx.door(d.x, d.y, d.z, false);
      n.doorOpen = false;
    }
  }
  if (n.errand) return stepErrand(n, vol, dt, ctx);
  let near = null, nearD = Infinity;
  for (const p of ctx.players ?? []) {
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    if (d < nearD && Math.abs(p.y - b.y) < 3) {
      near = p;
      nearD = d;
    }
  }
  if (n.phase === "talk") {
    if (!near || nearD > TALK_FAR) {
      n.phase = n.prevPhase;
      n.t = 0;
    } else {
      n.t -= dt;
      turnToward(n, faunaYaw6(near.x - b.x, near.z - b.z), dt);
      stepBody(vol, b, { dirX: 0, dirZ: 0, jump: false }, dt);
      return { moving: false };
    }
  } else if (near && nearD <= TALK_NEAR && (n.phase === "work" || n.phase === "meet")) {
    n.prevPhase = n.phase;
    n.phase = "talk";
  }
  let dirX = 0, dirZ = 0, speed = 0;
  const blocked = Math.hypot(b.vx, b.vz) < 0.05;
  const go = (tx, tz) => {
    const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
    if (d >= ARRIVE) {
      dirX = dx / d;
      dirZ = dz / d;
      speed = n.def.walk / WALK_REF6;
      n.yaw = faunaYaw6(dirX, dirZ);
    }
    return d;
  };
  if (n.path.length) {
    const p = n.path[0], d = go(p.x, p.z);
    n.stuck = blocked ? n.stuck + dt : 0;
    if (d < ARRIVE || n.stuck > STUCK_S) {
      n.path.shift();
      n.stuck = 0;
      if (p.node) n.at = p.node;
      if (!n.path.length) {
        if (n.mode === "sleep" && n.home) {
          lieDown(n);
          return { moving: false };
        }
        if (n.mode === "meet") {
          n.phase = "meet";
          n.t = 0;
        }
      }
    }
  } else if (n.mode === "meet" && n.meet) {
    n.phase = n.phase === "talk" ? "talk" : "meet";
    turnToward(n, faunaYaw6(n.meet.faceX - b.x, n.meet.faceZ - b.z), dt);
  } else {
    if (n.mode === "work" && (n.farm || n.feed) && ctx.farm) {
      const r = ctx.farm(n, dt);
      if (r) return r;
    }
    const st = n.route[n.stop];
    if (!st) {
      stepBody(vol, b, { dirX: 0, dirZ: 0, jump: false }, dt);
      return { moving: false };
    }
    if (n.phase === "work") {
      n.yaw = faunaYaw6(st.faceX - b.x, st.faceZ - b.z);
      if (n.t >= st.workS) {
        n.stop = (n.stop + 1) % n.route.length;
        n.phase = "walk";
        n.t = 0;
        n.stuck = 0;
      }
    } else if (n.phase !== "talk") {
      const d = go(st.x, st.z);
      if (d < ARRIVE || n.stuck > STUCK_S) {
        n.stuck = 0;
        n.t = 0;
        if (st.workS > 0 && d < ARRIVE + 0.5) n.phase = "work";
        else n.stop = (n.stop + 1) % n.route.length;
      } else n.stuck = blocked ? n.stuck + dt : 0;
    }
  }
  stepBody(vol, b, { dirX: dirX * speed, dirZ: dirZ * speed, jump: false }, dt);
  return { moving: speed > 0 && Math.hypot(b.vx, b.vz) > 0.05 };
}
function stepErrand(n, vol, dt, ctx) {
  const e = n.errand, b = n.body, v = ctx.village;
  if (v) {
    const c = clampToVillage(v, e.x, e.z);
    e.x = c.x;
    e.z = c.z;
  }
  e.waited += dt;
  if (!e.planned) planErrand(n, vol, e);
  if (n.path.length) {
    const p = n.path[0], dx0 = p.x - b.x, dz0 = p.z - b.z, d0 = Math.hypot(dx0, dz0), sp = n.def.walk / WALK_REF6 * (e.kind === "warn" ? VILLA.runMul : 1.4);
    n.phase = "walk";
    e.arrived = false;
    e.t = 0;
    if (d0 >= ARRIVE) {
      n.yaw = faunaYaw6(dx0 / d0, dz0 / d0);
      stepBody(vol, b, { dirX: dx0 / d0 * sp, dirZ: dz0 / d0 * sp, jump: false }, dt);
    } else stepBody(vol, b, { dirX: 0, dirZ: 0, jump: false }, dt);
    n.stuck = Math.hypot(b.vx, b.vz) < 0.05 ? n.stuck + dt : 0;
    if (d0 < ARRIVE || n.stuck > STUCK_S) {
      n.path.shift();
      n.stuck = 0;
      if (p.node) n.at = p.node;
    }
    return { moving: Math.hypot(b.vx, b.vz) > 0.05 };
  }
  const dx = e.x - b.x, dz = e.z - b.z, d = Math.hypot(dx, dz);
  if (d <= e.reach) {
    e.arrived = true;
    e.t += dt;
    n.phase = e.kind === "break" ? "work" : "talk";
    n.yaw = faunaYaw6(e.kind === "break" && e.cell ? e.cell.x + 0.5 - b.x : dx, e.kind === "break" && e.cell ? e.cell.z + 0.5 - b.z : dz);
    stepBody(vol, b, { dirX: 0, dirZ: 0, jump: false }, dt);
    return { moving: false };
  }
  n.phase = "walk";
  e.arrived = false;
  e.t = 0;
  const speed = n.def.walk / WALK_REF6 * (e.kind === "warn" ? VILLA.runMul : 1.4);
  n.yaw = faunaYaw6(dx / d, dz / d);
  stepBody(vol, b, { dirX: dx / d * speed, dirZ: dz / d * speed, jump: false }, dt);
  return { moving: Math.hypot(b.vx, b.vz) > 0.05 };
}
function straightClear(vol, b, x, z) {
  const steps = Math.ceil(Math.hypot(x - b.x, z - b.z) / 0.25);
  for (let i = 1; i < steps; i++) if (collides(vol, b.x + (x - b.x) * i / steps, b.y + 0.05, b.z + (z - b.z) * i / steps)) return false;
  return true;
}
function planErrand(n, vol, e) {
  e.planned = true;
  n.path = [];
  const g = n.graph;
  if (!g || straightClear(vol, n.body, e.x, e.z)) return;
  let goal = "", bd = Infinity;
  for (const [k3, p] of Object.entries(g.nodes)) {
    const d = Math.hypot(p.x - e.x, p.z - e.z);
    if (d < bd) {
      bd = d;
      goal = k3;
    }
  }
  const ids = graphPath(g, n.at, goal);
  if (ids.length) n.path = ids.map((id) => ({ x: g.nodes[id].x, z: g.nodes[id].z, node: id }));
}
function endErrand(n) {
  n.errand = void 0;
  n.phase = "walk";
  n.t = 0;
  n.stuck = 0;
  n.path = [];
  if (n.graph) {
    let best = n.at, bd = Infinity;
    for (const [k3, p] of Object.entries(n.graph.nodes)) {
      const d = Math.hypot(p.x - n.body.x, p.z - n.body.z);
      if (d < bd) {
        bd = d;
        best = k3;
      }
    }
    n.at = best;
  }
}
var npcInside = (n, v) => !v || inVillage(v, n.body.x, n.body.z);

// src/titan/goapFeed.ts
var FEED_SPECIES = ["galinha", "porco", "vaca", "ovelha"];
var PAIR_BONUS = 500;
var REACH_WORK = FEED_CYCLE_S;
var IDLE_S = 3;
var MAX_WALK_S = 45;
var TAKE = 6;
var inBox2 = (b, x, z, pad = 0.5) => x >= b[0] - pad && x <= b[2] + 1 + pad && z >= b[1] - pad && z <= b[3] + 1 + pad;
var foodTotal = (src, kind) => BREED_FOOD[kind].reduce((n, item) => n + src.total(item), 0);
var chestTotals = (w, feed) => {
  const c = chestAt(w, feed.chest.x, feed.chest.y, feed.chest.z);
  return { total: (item) => (c ?? []).reduce((n, st) => n + (st?.item === item ? st.count : 0), 0) };
};
var reachableFrom = (feed, f) => {
  let best = null, bd = feed.reach;
  for (const s of feed.stands) {
    const d = Math.hypot(s.x - f.body.x, s.z - f.body.z);
    if (d <= bd) {
      bd = d;
      best = s;
    }
  }
  return best;
};
function senseFeed(w, n, feed) {
  const f = {}, ready = {}, chest2 = chestTotals(w, feed);
  for (const k3 of FEED_SPECIES) {
    f[`n_${k3}`] = 0;
    f[`e_${k3}`] = 0;
    f[`l_${k3}`] = 0;
    f[`b_${k3}`] = foodTotal(n.bag, k3);
    f[`c_${k3}`] = foodTotal(chest2, k3);
    ready[k3] = [];
  }
  for (const a of w.fauna) {
    if (a.hp <= 0 || !FEED_SPECIES.includes(a.kind) || !feed.pens.some((p) => inBox2(p, a.body.x, a.body.z))) continue;
    f[`n_${a.kind}`]++;
    if (a.baby) continue;
    if (a.love > 0) f[`l_${a.kind}`]++;
    else if (a.rest <= 0 && a.phase !== "panic" && reachableFrom(feed, a)) {
      f[`e_${a.kind}`]++;
      ready[a.kind].push(a);
    }
  }
  for (const k3 of FEED_SPECIES) {
    const d = (a, b) => Math.hypot(a.body.x - b.body.x, a.body.z - b.body.z), near = MATE_RANGE - 1;
    const lover = w.fauna.find((a) => a.kind === k3 && !a.baby && a.love > 0 && a.hp > 0 && feed.pens.some((p) => inBox2(p, a.body.x, a.body.z)));
    ready[k3] = lover ? ready[k3].filter((a) => d(a, lover) <= near) : ready[k3].filter((a) => ready[k3].some((b) => b !== a && d(a, b) <= near));
    f[`e_${k3}`] = ready[k3].length;
  }
  return { facts: f, ready };
}
var AMELIA_HANDS = /* @__PURE__ */ new Set([78, 79, 80, 81, 100, 101, 102, 103]);
function feedHeld(n) {
  const a = n.fm?.act;
  if (!a || a.kind === "pegar" && a.phase !== "voltar") return void 0;
  const slot = spend(n, a.sp), item = slot === null ? void 0 : n.bag.get(slot)?.item;
  return item !== void 0 && AMELIA_HANDS.has(item) ? item : void 0;
}
var FEED_ACTIONS = FEED_SPECIES.flatMap((k3) => [
  { id: `alimentar:${k3}`, cost: 3, pre: [{ key: `b_${k3}`, op: ">=", value: 1 }, { key: `e_${k3}`, op: ">=", value: 1 }], effects: [{ key: `b_${k3}`, op: "add", value: -1 }, { key: `e_${k3}`, op: "add", value: -1 }, { key: `l_${k3}`, op: "add", value: 1 }], data: { kind: "alimentar", sp: k3 } },
  { id: `pegar:${k3}`, cost: 6, pre: [{ key: `c_${k3}`, op: ">=", value: 1 }], effects: [{ key: `b_${k3}`, op: "add", value: TAKE }, { key: `c_${k3}`, op: "add", value: -TAKE }], data: { kind: "pegar", sp: k3 } }
]);
function feedGoals(f, target) {
  const goals = [];
  for (const k3 of FEED_SPECIES) {
    const n = f[`n_${k3}`] ?? 0, l = f[`l_${k3}`] ?? 0;
    if (n < target && n >= 2 && l < 2) goals.push({ id: `alimentar:${k3}`, priority: 100 + (target - n) * 10 + (l === 1 ? PAIR_BONUS : 0), want: [{ key: `l_${k3}`, op: ">=", value: l + 1 }] });
  }
  return goals;
}
var idle = (w, n, dt) => {
  stepBody(w.volume, n.body, { dirX: 0, dirZ: 0, jump: false }, dt);
  return { moving: false };
};
var pathTo = (n, node) => {
  if (!n.graph || !n.graph.nodes[node] || n.at === node) return false;
  const ids = graphPath(n.graph, n.at, node);
  if (ids.length < 2) return false;
  n.path = ids.map((id) => ({ x: n.graph.nodes[id].x, z: n.graph.nodes[id].z, node: id }));
  return true;
};
function takeFood(w, n, feed, kind) {
  const c = chestAt(w, feed.chest.x, feed.chest.y, feed.chest.z);
  if (!c) return 0;
  let got = 0;
  for (let i = 0; i < c.length && got < TAKE; i++) {
    const st = c[i];
    if (!st || !BREED_FOOD[kind].includes(st.item)) continue;
    const t = Math.min(st.count, TAKE - got);
    if (!n.bag.canAdd(st.item, t)) continue;
    n.bag.add(st.item, t);
    st.count -= t;
    got += t;
    if (st.count <= 0) c[i] = null;
  }
  if (got) w.metaRev++;
  return got;
}
var spend = (n, kind) => {
  for (const item of BREED_FOOD[kind]) for (let i = 0; i < SLOTS; i++) if (n.bag.get(i)?.item === item) return i;
  return null;
};
function pairOrder(w, n, ready, sp, feed) {
  const items = ready.map((a) => ({ a, s: reachableFrom(feed, a) }));
  const toMe = (p) => Math.hypot(p.s.x - n.body.x, p.s.z - n.body.z);
  const gap = (a, b) => Math.hypot(a.body.x - b.body.x, a.body.z - b.body.z);
  const lover = w.fauna.find((f) => f.kind === sp && !f.baby && f.love > 0 && f.hp > 0);
  const byId = (p, q) => p.a.id < q.a.id ? -1 : 1;
  if (lover) return items.sort((p, q) => Math.floor(gap(p.a, lover) / 4) - Math.floor(gap(q.a, lover) / 4) || toMe(p) - toMe(q) || byId(p, q));
  const mate = (p) => {
    let best = Infinity;
    for (const q of items) if (q !== p && gap(p.a, q.a) <= MATE_RANGE - 1) best = Math.min(best, Math.hypot(q.s.x - p.s.x, q.s.z - p.s.z));
    return best;
  };
  return items.sort((p, q) => Math.floor(mate(p) / 3) - Math.floor(mate(q) / 3) || toMe(p) - toMe(q) || byId(p, q));
}
function stepFeed(w, n, dt, touch) {
  const feed = n.feed;
  if (!feed) return null;
  const run = n.fm ??= { mind: null, act: null, idle: 0 };
  if (!run.act) {
    run.idle -= dt;
    if (run.idle > 0) return null;
    const view = senseFeed(w, n, feed), choice = chooseGoal(view.facts, feedGoals(view.facts, feed.target), FEED_ACTIONS, n.seed);
    if (!choice) {
      run.idle = IDLE_S;
      run.mind = null;
      return null;
    }
    run.mind = newMind(choice);
    const kind = choice.plan[0].data.kind, sp = String(choice.plan[0].data.sp);
    if (kind === "pegar") run.act = { kind, sp, tx: feed.chest.x + 0.5, tz: feed.chest.z + 0.5, t: 0, phase: "ir" };
    else {
      const list = pairOrder(w, n, view.ready[sp], sp, feed);
      if (!list.length) {
        run.idle = IDLE_S;
        return null;
      }
      run.act = { kind, sp, tx: list[0].s.x, tz: list[0].s.z, t: 0, phase: "ir", via: list[0].s.via, fi: w.fauna.indexOf(list[0].a) };
    }
  }
  const a = run.act, b = n.body;
  if (a.kind === "pegar") {
    if (a.phase === "ir") {
      if (n.at !== feed.chest.node) {
        if (!pathTo(n, feed.chest.node)) {
          run.act = null;
          run.idle = IDLE_S;
          return null;
        }
        return idle(w, n, dt);
      }
      a.phase = "fazer";
      a.t = 0;
      n.t = 0;
    }
    if (a.phase === "fazer") {
      n.phase = "work";
      a.t += dt;
      if (a.t < REACH_WORK) return idle(w, n, dt);
      if (takeFood(w, n, feed, a.sp)) touch();
      a.phase = "voltar";
    }
    if (pathTo(n, "P2")) return idle(w, n, dt);
    run.act = null;
    run.idle = 0;
    n.phase = "walk";
    return idle(w, n, dt);
  }
  if (a.phase === "ir" && a.via && n.at !== a.via && pathTo(n, a.via)) return idle(w, n, dt);
  const dx = a.tx - b.x, dz = a.tz - b.z, d = Math.hypot(dx, dz);
  if (a.phase === "ir") {
    a.t += dt;
    if (d <= 0.4) {
      a.phase = "fazer";
      a.t = 0;
      n.t = 0;
    } else if (a.t > MAX_WALK_S) {
      run.act = null;
      run.idle = IDLE_S;
      return null;
    } else {
      n.phase = "walk";
      n.yaw = faunaYaw6(dx / d, dz / d);
      const sp = n.def.walk / WALK_REF6;
      stepBody(w.volume, b, { dirX: dx / d * sp, dirZ: dz / d * sp, jump: false }, dt);
      return { moving: Math.hypot(b.vx, b.vz) > 0.05 };
    }
  }
  const f = a.fi !== void 0 ? w.fauna[a.fi] : void 0;
  n.phase = "work";
  a.t += dt;
  if (f) n.yaw = faunaYaw6(f.body.x - b.x, f.body.z - b.z);
  if (a.t < REACH_WORK) return idle(w, n, dt);
  let ok = false;
  if (f && f.kind === a.sp && Math.hypot(f.body.x - b.x, f.body.z - b.z) <= feed.reach + 1) {
    const slot = spend(n, f.kind), item = slot === null ? void 0 : n.bag.get(slot)?.item;
    if (slot !== null && item !== void 0 && feedFauna(f, item).ok) {
      n.bag.consume(slot);
      ok = true;
    }
  }
  if (ok) {
    touch();
    w.metaRev++;
  }
  run.act = null;
  run.idle = ok ? 0 : IDLE_S;
  n.phase = "walk";
  return idle(w, n, dt);
}

// src/titan/goapFarm.ts
var FARM_SPECIES = ["trigo", "cenoura", "batata", "beterraba"];
var SEED_ITEM = { trigo: GARDEN_SEED.trigo, cenoura: GARDEN_SEED.cenoura, batata: GARDEN_SEED.batata, beterraba: GARDEN_SEED.beterraba };
var PRODUCT_ITEM = { trigo: Item.TRIGO, cenoura: Item.CENOURA, batata: Item.BATATA, beterraba: Item.BETERRABA };
var FARM_RESERVE = /* @__PURE__ */ new Map([[Item.SEMENTE_TRIGO, 6], [Item.SEMENTE_BETERRABA, 6], [Item.CENOURA, 6], [Item.BATATA, 6], [Item.TRIGO, 0], [Item.BETERRABA, 0]]);
var speciesOfItem = (item) => FARM_SPECIES.find((sp) => SEED_ITEM[sp] === item || PRODUCT_ITEM[sp] === item) ?? null;
var FARM_SURPLUS_TRIP = 6;
var SEED_TAKE = 6;
var REACH = 1.5;
var WORK_S = HOE_CYCLE_S;
var IDLE_S2 = 3;
var MAX_WALK_S2 = 45;
var FREE_CAP = 10;
var inPlots = (farm, x, z, pad = 0) => farm.plots.some(([x0, z0, x1, z1]) => x >= x0 - pad && x <= x1 + pad && z >= z0 - pad && z <= z1 + pad);
function senseFarm(w, n, farm) {
  const f = { f: 0, x: 0 }, ripe = {}, ground = {}, free2 = [];
  const chest2 = chestAt(w, farm.chest.x, farm.chest.y, farm.chest.z);
  const inChest = (item) => (chest2 ?? []).reduce((n2, st) => n2 + (st?.item === item ? st.count : 0), 0);
  for (const sp of FARM_SPECIES) {
    f[`c_${sp}`] = inChest(SEED_ITEM[sp]);
    f[`p_${sp}`] = 0;
    f[`m_${sp}`] = 0;
    f[`g_${sp}`] = 0;
    f[`s_${sp}`] = n.bag.total(SEED_ITEM[sp]);
    ripe[sp] = [];
    ground[sp] = [];
  }
  for (const c of w.crops.values()) {
    if (!FARM_SPECIES.includes(c.species) || !inPlots(farm, c.x, c.z)) continue;
    f[`p_${c.species}`]++;
    const kind = soilKindFor(c.species, w.volume.get(c.x, c.y - 1, c.z));
    if (kind && isRipe(c.species, kind, c.age)) {
      f[`m_${c.species}`]++;
      ripe[c.species].push(c);
    }
  }
  for (const d of w.drops.values()) {
    const sp = speciesOfItem(d.item);
    if (sp && inPlots(farm, d.x, d.z, 2)) {
      f[`g_${sp}`] += d.count ?? 1;
      ground[sp].push(d);
    }
  }
  const hasDrop = (x, z) => [...w.drops.values()].some((d) => d.x === x && d.z === z);
  for (const [x0, z0, x1, z1] of farm.plots) for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    if (free2.length >= FREE_CAP) break;
    if (isFarmland(w.volume.get(x, farm.y - 1, z)) && w.volume.get(x, farm.y, z) === T.AIR && !w.crops.has(cropKey(x, farm.y, z)) && !hasDrop(x, z)) free2.push({ x, z });
  }
  f.f = free2.length;
  for (const [item, reserve] of FARM_RESERVE) f.x += Math.max(0, n.bag.total(item) - reserve);
  return { facts: f, ripe, ground, free: free2 };
}
var BENTO_HANDS = /* @__PURE__ */ new Set([Item.ENXADA_PEDRA, Item.SEMENTE_TRIGO, Item.TRIGO, Item.CENOURA, Item.BATATA, Item.BETERRABA, Item.SEMENTE_BETERRABA]);
function farmHeld(n) {
  const a = n.fm?.act;
  if (!a) return void 0;
  const sp = a.sp, pick = (item) => item !== void 0 && BENTO_HANDS.has(item) ? item : void 0;
  if (a.kind === "plantar") return pick(SEED_ITEM[sp]);
  if (a.kind === "recolher") return a.phase === "fazer" ? pick(PRODUCT_ITEM[sp]) : void 0;
  if (a.kind === "pegar") return a.phase === "voltar" ? pick(SEED_ITEM[sp]) : void 0;
  if (a.kind === "guardar") {
    let best, most = 0;
    for (const [item, reserve] of FARM_RESERVE) {
      const extra = n.bag.total(item) - reserve;
      if (extra > most && BENTO_HANDS.has(item)) {
        most = extra;
        best = item;
      }
    }
    return best;
  }
  return void 0;
}
var FARM_ACTIONS = [
  ...FARM_SPECIES.flatMap((sp) => [
    { id: `plantar:${sp}`, cost: 3, pre: [{ key: `s_${sp}`, op: ">=", value: 1 }, { key: "f", op: ">=", value: 1 }], effects: [{ key: `s_${sp}`, op: "add", value: -1 }, { key: `p_${sp}`, op: "add", value: 1 }, { key: "f", op: "add", value: -1 }], data: { kind: "plantar", sp } },
    { id: `colher:${sp}`, cost: 3, pre: [{ key: `m_${sp}`, op: ">=", value: 1 }], effects: [{ key: `m_${sp}`, op: "add", value: -1 }, { key: `p_${sp}`, op: "add", value: -1 }, { key: `g_${sp}`, op: "add", value: 1 }, { key: "f", op: "add", value: 1 }], data: { kind: "colher", sp } },
    { id: `recolher:${sp}`, cost: 2, pre: [{ key: `g_${sp}`, op: ">=", value: 1 }], effects: [{ key: `g_${sp}`, op: "add", value: -1 }, { key: `s_${sp}`, op: "add", value: 1 }], data: { kind: "recolher", sp } }
  ]),
  ...FARM_SPECIES.map((sp) => ({ id: `pegar:${sp}`, cost: 8, pre: [{ key: `c_${sp}`, op: ">=", value: 1 }], effects: [{ key: `s_${sp}`, op: "add", value: SEED_TAKE }, { key: `c_${sp}`, op: "add", value: -SEED_TAKE }], data: { kind: "pegar", sp } })),
  { id: "guardar", cost: 10, pre: [{ key: "x", op: ">=", value: 1 }], effects: [{ key: "x", op: "set", value: 0 }], data: { kind: "guardar", sp: "" } }
];
function farmGoals(f, target, canStore) {
  const goals = [];
  for (const sp of FARM_SPECIES) {
    const g = f[`g_${sp}`] ?? 0, p = f[`p_${sp}`] ?? 0, m = f[`m_${sp}`] ?? 0;
    if (g > 0) goals.push({ id: `recolher:${sp}`, priority: 200, want: [{ key: `g_${sp}`, op: "<=", value: g - 1 }] });
    if (p < target && (f[`s_${sp}`] ?? 0) < 1 && (f[`c_${sp}`] ?? 0) > 0 && canStore) goals.push({ id: `pegar:${sp}`, priority: 90 + (target - p) * 10, want: [{ key: `s_${sp}`, op: ">=", value: 1 }] });
    if (p < target) goals.push({ id: `plantar:${sp}`, priority: 100 + (target - p) * 10, want: [{ key: `p_${sp}`, op: ">=", value: p + 1 }] });
    if (m > 0) goals.push({ id: `colher:${sp}`, priority: 50, want: [{ key: `m_${sp}`, op: "<=", value: m - 1 }] });
  }
  if (canStore && (f.x ?? 0) >= FARM_SURPLUS_TRIP) goals.push({ id: "guardar", priority: 30, want: [{ key: "x", op: "<=", value: 0 }] });
  return goals;
}
var dist22 = (n, x, z) => (x + 0.5 - n.body.x) ** 2 + (z + 0.5 - n.body.z) ** 2;
var nearest = (n, list) => list.reduce((best, c) => !best || dist22(n, c.x, c.z) < dist22(n, best.x, best.z) || dist22(n, c.x, c.z) === dist22(n, best.x, best.z) && (c.x < best.x || c.x === best.x && c.z < best.z) ? c : best, null);
function takeFromBag(n, item, count) {
  let left = count;
  for (let i = 0; i < SLOTS && left > 0; i++) {
    const st = n.bag.get(i);
    if (!st || st.item !== item) continue;
    const t = Math.min(left, st.count);
    n.bag.take(i);
    if (st.count > t) n.bag.add(item, st.count - t);
    left -= t;
  }
  return count - left;
}
function takeSeeds(w, n, farm, sp) {
  const c = chestAt(w, farm.chest.x, farm.chest.y, farm.chest.z), item = SEED_ITEM[sp];
  if (!c || item === void 0) return 0;
  let got = 0;
  for (let i = 0; i < c.length && got < SEED_TAKE; i++) {
    const st = c[i];
    if (!st || st.item !== item) continue;
    const t = Math.min(st.count, SEED_TAKE - got);
    if (!n.bag.canAdd(item, t)) continue;
    n.bag.add(item, t);
    st.count -= t;
    got += t;
    if (st.count <= 0) c[i] = null;
  }
  if (got) w.metaRev++;
  return got;
}
function depositSurplus(w, n, farm) {
  const c = chestAt(w, farm.chest.x, farm.chest.y, farm.chest.z);
  if (!c) return 0;
  let moved = 0;
  for (const [item, reserve] of FARM_RESERVE) {
    const extra = n.bag.total(item) - reserve;
    if (extra <= 0) continue;
    const got = takeFromBag(n, item, extra);
    if (got > 0 && !chestPut(c, { item, count: got })) n.bag.add(item, got);
    else moved += got;
  }
  if (moved) w.metaRev++;
  return moved;
}
function pickupNear(w, n) {
  let got = 0;
  for (const d of [...w.drops.values()]) {
    if (!speciesOfItem(d.item) || Math.hypot(d.x + 0.5 - n.body.x, d.z + 0.5 - n.body.z) > REACH + 0.6 || !n.bag.canAdd(d.item, d.count ?? 1)) continue;
    n.bag.add(d.item, d.count ?? 1);
    w.drops.delete(d.id);
    w.dropFx.delete(d.id);
    w.dropsRev++;
    got++;
  }
  return got;
}
var idle2 = (w, n, dt) => {
  stepBody(w.volume, n.body, { dirX: 0, dirZ: 0, jump: false }, dt);
  return { moving: false };
};
var pathTo2 = (n, node) => {
  if (!n.graph || !n.graph.nodes[node]) return false;
  const ids = graphPath(n.graph, n.at, node);
  if (ids.length < 2) return false;
  n.path = ids.map((id) => ({ x: n.graph.nodes[id].x, z: n.graph.nodes[id].z, node: id }));
  return true;
};
function stepFarm(w, n, dt, touch) {
  const farm = n.farm;
  if (!farm) return null;
  const run = n.fm ??= { mind: null, act: null, idle: 0 };
  if (!run.act) {
    run.idle -= dt;
    if (run.idle > 0) return null;
    const view = senseFarm(w, n, farm), choice = chooseGoal(view.facts, farmGoals(view.facts, farm.target, !!n.graph?.nodes[farm.chest.node]), FARM_ACTIONS, n.seed);
    if (!choice) {
      run.idle = IDLE_S2;
      run.mind = null;
      return null;
    }
    run.mind = newMind(choice);
    const kind = choice.plan[0].data.kind, sp = String(choice.plan[0].data.sp);
    const target = kind === "plantar" ? nearest(n, view.free) : kind === "colher" ? nearest(n, view.ripe[sp]) : kind === "recolher" ? nearest(n, view.ground[sp]) : { x: farm.chest.x, z: farm.chest.z };
    if (!target) {
      run.idle = IDLE_S2;
      return null;
    }
    run.act = { kind, sp, tx: target.x + 0.5, tz: target.z + 0.5, t: 0, phase: "ir" };
  }
  const a = run.act, b = n.body;
  if (a.kind === "guardar" || a.kind === "pegar") {
    if (a.phase === "ir") {
      if (n.at !== farm.chest.node) {
        if (!pathTo2(n, farm.chest.node)) {
          run.act = null;
          run.idle = IDLE_S2;
          return null;
        }
        return idle2(w, n, dt);
      }
      a.phase = "fazer";
      a.t = 0;
      n.t = 0;
    }
    if (a.phase === "fazer") {
      n.phase = "work";
      a.t += dt;
      if (a.t < WORK_S) return idle2(w, n, dt);
      if (a.kind === "guardar" ? depositSurplus(w, n, farm) : takeSeeds(w, n, farm, a.sp)) touch();
      a.phase = "voltar";
    }
    if (n.at !== farm.via && pathTo2(n, farm.via)) return idle2(w, n, dt);
    run.act = null;
    run.idle = 0;
    n.phase = "walk";
    return idle2(w, n, dt);
  }
  if (n.at !== farm.via && a.phase === "ir" && pathTo2(n, farm.via)) return idle2(w, n, dt);
  const dx = a.tx - b.x, dz = a.tz - b.z, d = Math.hypot(dx, dz);
  if (a.phase === "ir") {
    a.t += dt;
    if (d <= REACH) {
      a.phase = "fazer";
      a.t = 0;
      n.t = 0;
    } else if (a.t > MAX_WALK_S2) {
      run.act = null;
      run.idle = IDLE_S2;
      return null;
    } else {
      n.phase = "walk";
      n.yaw = faunaYaw6(dx / d, dz / d);
      const sp = n.def.walk / WALK_REF6;
      stepBody(w.volume, b, { dirX: dx / d * sp, dirZ: dz / d * sp, jump: false }, dt);
      return { moving: Math.hypot(b.vx, b.vz) > 0.05 };
    }
  }
  n.phase = "work";
  n.yaw = faunaYaw6(dx, dz);
  a.t += dt;
  if (a.t < WORK_S) return idle2(w, n, dt);
  const x = Math.floor(a.tx), z = Math.floor(a.tz);
  let ok = false;
  if (a.kind === "plantar") ok = plantGardenAt(w, n.bag, x, farm.y, z, a.sp);
  else if (a.kind === "colher") ok = collectItem(w, cropId(x, farm.y, z)).ok;
  else ok = pickupNear(w, n) > 0;
  if (ok) touch();
  run.act = null;
  run.idle = ok ? 0 : IDLE_S2;
  n.phase = "walk";
  return idle2(w, n, dt);
}

// src/titan/faunaFeed.ts
function feedFaunaFromSlot(s, index, owner = "eu", roll2 = Math.random) {
  const f = s.fauna[index], stack = s.inventory.get(s.selected);
  if (!f || !stack) return { ok: false, consumed: false };
  if (canTame(f, stack.item)) {
    s.inventory.consume(s.selected);
    s.metaRev++;
    return tryTame(f, owner, roll2()) ? { ok: true, consumed: true, msg: "O gato agora \xE9 seu" } : { ok: true, consumed: true, msg: "O gato come o peixe e desconfia" };
  }
  if (f.kind === "gato" && !canPet(f, owner)) return { ok: false, consumed: false, msg: f.owner === void 0 ? void 0 : "Esse gato tem dono" };
  const r = feedFauna(f, stack.item);
  const name = FAUNA_KINDS[f.kind].name;
  if (!r.ok) return { ok: false, consumed: false, msg: r.reason === "love" ? `${name} j\xE1 est\xE1 em amor` : r.reason === "rest" ? `${name} ainda descansa` : void 0 };
  s.inventory.consume(s.selected);
  s.metaRev++;
  return { ok: true, consumed: true, msg: r.effect === "love" ? `${name} com vontade de cruzar` : `${name} (filhote) cresce mais r\xE1pido` };
}
function milkFaunaFromSlot(s, index) {
  const f = s.fauna[index], stack = s.inventory.get(s.selected);
  if (!f || !stack || stack.item !== Item.BALDE_MADEIRA || f.kind !== "vaca") return { ok: false, consumed: false };
  if (f.baby) return { ok: false, consumed: false, msg: "O bezerro n\xE3o d\xE1 leite" };
  s.inventory.replace(s.selected, Item.BALDE_MADEIRA_LEITE);
  s.metaRev++;
  if (maxDurability(stack.item) !== null && s.inventory.damage(s.selected, 1)?.broken) return { ok: true, consumed: true, msg: "Balde de Madeira quebrou" };
  return { ok: true, consumed: true, msg: "Balde com leite" };
}
function petCat(s, index, owner = "eu") {
  const f = s.fauna[index];
  if (!f || !canPet(f, owner)) return { ok: false, consumed: false };
  f.sit = !f.sit;
  s.metaRev++;
  return { ok: true, consumed: false, msg: f.sit ? "O gato sentou" : "O gato levantou" };
}

// src/world/noise.ts
var Noise = class {
  perm;
  grad1;
  constructor(seed) {
    const rand = mulberry32(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    this.perm = new Uint8Array(512);
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
    this.grad1 = new Float32Array(256);
    for (let i = 0; i < 256; i++) this.grad1[i] = rand() * 2 - 1;
  }
  /** Perlin 1D em ~[-0.5, 0.5]. */
  noise1(x) {
    const xi = Math.floor(x);
    const xf = x - xi;
    const g0 = this.grad1[this.perm[xi & 255]];
    const g1 = this.grad1[this.perm[xi + 1 & 255]];
    const u = fade(xf);
    return lerp(g0 * xf, g1 * (xf - 1), u);
  }
  /** Perlin 2D em ~[-1, 1]. */
  noise2(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const p = this.perm;
    const aa = p[p[X] + Y];
    const ab = p[p[X] + Y + 1];
    const ba = p[p[X + 1] + Y];
    const bb = p[p[X + 1] + Y + 1];
    const u = fade(xf);
    const v = fade(yf);
    const x1 = lerp(grad2(aa, xf, yf), grad2(ba, xf - 1, yf), u);
    const x2 = lerp(grad2(ab, xf, yf - 1), grad2(bb, xf - 1, yf - 1), u);
    return lerp(x1, x2, v);
  }
  /** Ruído fractal (fBm) 1D normalizado para ~[-1, 1]. */
  fbm1(x, octaves = 4, lacunarity = 2, gain = 0.5) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += this.noise1(x * freq) * 2 * amp;
      norm += amp;
      amp *= gain;
      freq *= lacunarity;
    }
    return sum / norm;
  }
  /** Ruído fractal (fBm) 2D normalizado para ~[-1, 1]. */
  fbm2(x, y, octaves = 4, lacunarity = 2, gain = 0.5) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += this.noise2(x * freq, y * freq) * amp;
      norm += amp;
      amp *= gain;
      freq *= lacunarity;
    }
    return sum / norm;
  }
};
function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function grad2(hash, x, y) {
  switch (hash & 7) {
    case 0:
      return x + y;
    case 1:
      return -x + y;
    case 2:
      return x - y;
    case 3:
      return -x - y;
    case 4:
      return x;
    case 5:
      return -x;
    case 6:
      return y;
    default:
      return -y;
  }
}

// src/titan/ores.ts
function sampleTriangleY(rng, minY, maxY, peakY) {
  const u = rng(), c = (peakY - minY) / (maxY - minY);
  const v = u < c ? minY + Math.sqrt(u * (maxY - minY) * (peakY - minY)) : maxY - Math.sqrt((1 - u) * (maxY - minY) * (maxY - peakY));
  return Math.round(v);
}
function sampleOreY(rng, rule) {
  return rule.peakY === void 0 ? rule.minY + Math.floor(rng() * (rule.maxY - rule.minY + 1)) : sampleTriangleY(rng, rule.minY, rule.maxY, rule.peakY);
}
function veinCells(rng, x, y, z, rule, replaceable, exposed) {
  const out = [];
  const size = rule.veinSizeMax !== void 0 ? rule.veinSize + Math.floor(rng() * (rule.veinSizeMax - rule.veinSize + 1)) : rule.veinSize;
  for (let i = 0; i < size; i++) {
    if (replaceable(x, y, z) && !(exposed(x, y, z) && rng() < rule.airDiscardChance)) out.push([x, y, z]);
    const axis = Math.floor(rng() * 3), dir = rng() < 0.5 ? -1 : 1;
    if (axis === 0) x += dir;
    else if (axis === 1) y += dir;
    else z += dir;
  }
  return out;
}
var attemptsFor = (rng, perChunk) => Math.floor(perChunk) + (rng() < perChunk - Math.floor(perChunk) ? 1 : 0);

// src/titan/generator.ts
var GENERATOR_VERSION = 13;
function derive(seed, purpose) {
  return (Math.imul(hash2(seed >>> 0, purpose, 40503) * 4294967296 >>> 0, 1) ^ purpose * 2246822507) >>> 0;
}
var PURPOSE = { relevo: 1, dunas: 2, lago: 3, rocha: 4, gelo: 5, chegada: 6, formacao: 7, veios: 8, seixos: 9, veioSuperficie: 10, brasa: 11, junco: 12, noz: 13, cobre: 14, haste: 15, abrigo: 16, mina: 17, fragmentos: 18, ambar: 19 };
var ORE_RULES = [
  { blockId: T.VEIN_COPPER, veinsPerChunk: 3, veinSize: 6, minY: -48, maxY: 48, peakY: 8, airDiscardChance: 0.5 },
  { blockId: T.VEIN_ROCK, veinsPerChunk: 5, veinSize: 5, minY: -60, maxY: 56, airDiscardChance: 0.5 },
  { blockId: T.VEIN_FROST, veinsPerChunk: 3, veinSize: 5, minY: -44, maxY: 8, peakY: -24, airDiscardChance: 0 },
  // v11 (ADR 0073): veio de âmbar de 3 a 8 blocos, mais fundo que a rocha e o cobre (pico em Y −10)
  { blockId: T.EMBER_VEIN, veinsPerChunk: 2, veinSize: 3, veinSizeMax: 8, minY: -48, maxY: 30, peakY: -10, airDiscardChance: 0.3 }
];
var oreRulesFor = (version) => version >= 11 ? ORE_RULES : ORE_RULES.slice(0, 3);
var CLEARING = 6;
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var TitanGenerator = class {
  constructor(seed, version = GENERATOR_VERSION) {
    this.seed = seed;
    this.version = version;
    this.region = regionFor(version);
    this.nDunas = new Noise(derive(seed, PURPOSE.dunas));
    this.nLago = new Noise(derive(seed, PURPOSE.lago));
    this.nRocha = new Noise(derive(seed, PURPOSE.rocha));
    this.nGelo = new Noise(derive(seed, PURPOSE.gelo));
    const theta = hash2(derive(seed, PURPOSE.lago), 1, 1) * Math.PI * 2;
    this.lake = { x: Math.round(Math.cos(theta) * 21), z: Math.round(Math.sin(theta) * 21), r: 17 };
    this.arrival = this.findArrival();
    const reach = version >= 3 ? this.walkableFromArrival() : null;
    this.formations = this.placeFormations(reach);
    this.surfaceItems = version >= 3 ? [] : this.placeSurfaceItems();
    if (version >= 7) this.placeCopper();
    if (version >= 8) this.placeShelters();
    if (version >= 3) this.placeVeins();
    if (version >= 4) {
      const site = this.planEmber()[0] ?? this.planEmber(false)[0] ?? null;
      this.emberSite = site ? { x: site.x, y: this.column(site.x, site.z).top, z: site.z } : null;
      this.emberSites = version >= 11 ? this.emberSitesFor(site) : this.emberSite ? [this.emberSite] : [];
      if (version >= 11) this.emberSite = this.emberSites[0] ?? null;
      for (const e of this.emberSites) this.emberKeys.add((e.x + 4096) * 8192 + (e.z + 4096));
      this.reeds = version >= 11 ? this.reedsForSites() : site ? this.reedsFor(site.x, site.z) : [];
    }
    if (version >= 5) {
      const n = this.nutsFor();
      this.nutPlants = n.plants;
      this.den = n.den;
    }
    if (version >= 7) this.dryReeds = this.dryReedsFor();
    if (version >= 11) this.placeAmberGuaranteed();
  }
  seed;
  world = "titan";
  version;
  nDunas;
  nLago;
  nRocha;
  nGelo;
  cols = /* @__PURE__ */ new Map();
  /** Veios subterrâneos (v9): célula → minério e prioridade (menor vence: o resultado não depende da ordem de carga). */
  ores = /* @__PURE__ */ new Map();
  oreReady = /* @__PURE__ */ new Set();
  oreDone = /* @__PURE__ */ new Set();
  /** Centro do lago (derivado da seed): a bacia fica de um lado da região. */
  lake;
  arrival;
  /** Formações de superfície reservadas (rocha e gelo recolhíveis na entrega 2), em área seca e alcançável. */
  formations;
  /** Fragmentos de superfície (lascas) sobre as formações: 3 de cada, com **id determinístico** (`rock:0`…), recolhidos à mão. Item 5 = rocha, 6 = gelo (`titan/items.ts`). */
  surfaceItems;
  /** v3: veios naturais (3 de rocha e 3 de gelo), por coluna (x, z); o voxel é o topo da coluna. Vazio na v1 e na v2. */
  veins = /* @__PURE__ */ new Map();
  /** v7: colunas (chave x/z) cujo topo é veio de cobre. */
  copper = /* @__PURE__ */ new Set();
  /** v4: o depósito de brasa (célula do topo da coluna, `blockAt` devolve `T.EMBER` ali) e os juncos de vidro (decoração sem colisão, célula de ar sobre areia úmida). Nulo/vazio antes da v4. */
  emberSite = null;
  /** v11 (ADR 0073): os 4 depósitos de brasa acessíveis a pé (o primeiro é `emberSite`). Antes da v11 só há o primeiro; antes da v4, nenhum. */
  emberSites = [];
  /** v11: células do veio de âmbar garantido perto da chegada (a menos de 20 blocos, sob a superfície; alcançável cavando). */
  amberGuaranteed = [];
  amberKeys = /* @__PURE__ */ new Map();
  emberKeys = /* @__PURE__ */ new Set();
  reeds = [];
  /** v5: plantas de Noz de Duna (célula de ar sobre areia, seca ou úmida — hoje ~86 % em seca —, sem colisão como o junco). Vazio antes da v5. */
  nutPlants = [];
  /** v7: afloramentos de rocha com veios de cobre (ADR 0063): montes como as formações, longe da toca; os veios (3 por afloramento) ficam no topo. */
  /** Só `placeCopper` (no construtor) escreve; nunca mude depois. */
  copperSites = [];
  copperCells = [];
  /** v8: abrigos (ADR 0066): centro do vão, os dois pilares de rocha (montes estreitos) e a placa de carapaça no chão entre eles. */
  shelterSites = [];
  plates = [];
  pillars = [];
  /** v7: hastes secas de junco, no chão perto dos juncos (id `dry:x,y,z`, item 19), recolhidas à mão (ADR 0063). */
  dryReeds = [];
  /** v5: a toca do Farejador de Duna (ADR 0061), no centro da enseada de plantas; null se a região não teve enseada. */
  den = null;
  reachMemo = null;
  /** A coluna (x, z) está dentro da região jogável desta versão? */
  inRegion(x, z) {
    return inRegion(x, z, this.region);
  }
  /** v3: a busca natural não achou as duas formações e o afloramento de reserva entrou (diagnóstico e testes). */
  outcropFallback = false;
  /** Região jogável desta versão (v1–v5: 64 × 64; v6: 128 × 128). */
  region;
  // ---- v4: brasa de âmbar e junco de vidro ----
  /** Colunas alcançáveis a pé (memoizado; o mesmo cálculo da v3, para qualquer versão). */
  walkable() {
    return this.reachMemo ??= this.walkableFromArrival();
  }
  /**
   * Candidatos ao depósito de brasa, em ordem fixa por seed: coluna de **areia úmida** alcançável a pé, perto da chegada, fora da clareira e das formações, com os 4 vizinhos também
   * alcançáveis (a brasa fica acessível por qualquer lado). Serve a v4 (usa o primeiro) e a migração de partidas antigas (usa o primeiro que ainda estiver intacto).
   */
  planEmber(strict = true) {
    const a = this.arrival, base = derive(this.seed, PURPOSE.brasa), reach = this.walkable();
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    const out = [];
    for (const k3 of reach) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      if (x < this.region.min + 4 || x >= this.region.max - 4 || z < this.region.min + 4 || z >= this.region.max - 4) continue;
      if (Math.hypot(x - a.x, z - a.z) > 30 || this.inClearing(x, z, 3)) continue;
      const c = this.column(x, z);
      if (strict && (c.surface !== T.DAMP_SAND || c.top < 63 || c.top > 65)) continue;
      if (c.surface !== T.DAMP_SAND && c.surface !== T.SAND) continue;
      if (this.formations.some((f) => Math.hypot(f.x - x, f.z - z) < 5)) continue;
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dz]) => reach.has(key2(x + dx, z + dz)))) continue;
      out.push({ x, z, h: hash2(base, x * 131 + z, 3) });
    }
    out.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    return out.map(({ x, z }) => ({ x, z }));
  }
  /**
   * v11 (ADR 0073): até 4 depósitos acessíveis a pé nos 4 × 4 chunks iniciais (|x|, |z| ≤ 30), afastados ≥ 12 entre si. O primeiro é o da v4 (`first`); os outros, na ordem fixa de `planEmber`
   * (areia úmida rasa primeiro, depois qualquer coluna livre), sem repetir a região da planta de noz (que sai depois e já se afasta dos depósitos).
   */
  emberSitesFor(first) {
    const out = [];
    const take = (c, apart) => {
      if (out.length >= 4 || out.some((o) => Math.hypot(o.x - c.x, o.z - c.z) < apart)) return;
      out.push({ x: c.x, y: this.column(c.x, c.z).top, z: c.z });
    };
    const inStart = (c) => Math.abs(c.x) <= 30 && Math.abs(c.z) <= 30;
    if (first && inStart(first)) take(first, 0);
    for (const apart of [12, 8, 5]) for (const c of [...this.planEmber(), ...this.planEmber(false)]) if (inStart(c)) take(c, apart);
    return out;
  }
  /** Juncos de todos os depósitos (v11): a união dos grupos, sem repetir célula e sem tocar nos 8 vizinhos de nenhum depósito. */
  reedsForSites() {
    const seen = /* @__PURE__ */ new Set(), out = [];
    for (const e of this.emberSites) for (const r of this.reedsFor(e.x, e.z)) {
      const k3 = (r.x + 4096) * 8192 + (r.z + 4096);
      if (seen.has(k3) || this.emberSites.some((o) => Math.abs(r.x - o.x) <= 1 && Math.abs(r.z - o.z) <= 1)) continue;
      seen.add(k3);
      out.push(r);
    }
    const reach = this.walkable(), base = derive(this.seed, PURPOSE.junco);
    for (const e of this.emberSites) {
      if (out.some((r) => Math.hypot(r.x - e.x, r.z - e.z) <= 5)) continue;
      const ring = [];
      for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
        const x = e.x + dx, z = e.z + dz, k3 = (x + 4096) * 8192 + (z + 4096), c = Math.max(Math.abs(dx), Math.abs(dz));
        if (c < 2 || seen.has(k3) || !reach.has(k3) || !this.inRegion(x, z)) continue;
        const col = this.column(x, z);
        if (col.surface !== T.SAND && col.surface !== T.DAMP_SAND || this.emberKeys.has(k3) || this.copper.has(k3)) continue;
        ring.push({ x, z, h: hash2(base, x * 131 + z, 9) });
      }
      ring.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
      for (const c of ring.slice(0, 3)) {
        seen.add((c.x + 4096) * 8192 + (c.z + 4096));
        out.push({ x: c.x, y: this.column(c.x, c.z).top + 1, z: c.z });
      }
    }
    return out;
  }
  /**
   * Veio de âmbar garantido (v11, ADR 0073): o Titã ainda não tem cavernas, então a "primeira caverna acessível" é um veio de 5 a 8 blocos entre 6 e 20 blocos da chegada, 6 a 9 blocos sob a superfície
   * (alcançável cavando). Escolhe, em ordem fixa por seed, a primeira coluna que dá pelo menos 4 células de rocha profunda.
   */
  placeAmberGuaranteed() {
    const a = this.arrival, base = derive(this.seed, PURPOSE.ambar), cands = [];
    for (let dz = -20; dz <= 20; dz++) for (let dx = -20; dx <= 20; dx++) {
      const x = Math.floor(a.x) + dx, z = Math.floor(a.z) + dz, d = Math.hypot(dx, dz);
      if (d < 6 || d > 20 || !this.inRegion(x, z) || this.inClearing(x, z, 2)) continue;
      cands.push({ x, z, h: hash2(base, x * 131 + z, 1) });
    }
    cands.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    const replaceable = (x, y, z) => y > Y_MIN && this.inRegion(x, z) && y < this.column(x, z).top - 3;
    for (const c of cands) {
      const top = this.column(c.x, c.z).top, rng = mulberry32((base ^ Math.imul(c.x * 131 + c.z + 1, 2654435761)) >>> 0);
      const cells = veinCells(rng, c.x, top - 6 - Math.floor(rng() * 4), c.z, { blockId: T.EMBER_VEIN, veinsPerChunk: 1, veinSize: 8, minY: 0, maxY: 0, airDiscardChance: 0 }, replaceable, () => false);
      const uniq = [...new Map(cells.map(([x, y, z]) => [`${x},${y},${z}`, { x, y, z }])).values()];
      if (uniq.length < 4) continue;
      this.amberGuaranteed = uniq;
      for (const u of uniq) this.amberKeys.set(((u.x + 4096) * 8192 + (u.z + 4096)) * 512 + (u.y + 64), true);
      return;
    }
  }
  /** Grupos de junco de vidro: um em volta do depósito (sem os 8 vizinhos, para a passagem e a brasa ficarem livres) e outro afastado, só em areia úmida alcançável. Puro por seed e posição. */
  reedsFor(ex, ez) {
    const reach = this.walkable(), base = derive(this.seed, PURPOSE.junco);
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    const centers = [{ x: ex, z: ez }];
    const far = this.planEmber().find((c) => Math.hypot(c.x - ex, c.z - ez) >= 9);
    if (far) centers.push(far);
    const seen = /* @__PURE__ */ new Set(), out = [];
    for (const c of centers) {
      for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
        const x = c.x + dx, z = c.z + dz, k3 = key2(x, z);
        if (seen.has(k3) || Math.abs(x - ex) <= 1 && Math.abs(z - ez) <= 1 || !reach.has(k3) || !this.inRegion(x, z)) continue;
        const col = this.column(x, z);
        if (col.surface !== T.DAMP_SAND || col.top < 63 || col.top > 65) continue;
        if (hash2(base, x * 131 + z, 5) > 0.5) continue;
        seen.add(k3);
        out.push({ x, y: col.top + 1, z });
      }
    }
    return out;
  }
  /**
   * Plantas de Noz de Duna (v5): candidatas = coluna de areia, **seca ou úmida** (topo 64–66, fora d'água) alcançável a pé com os 4 vizinhos também alcançáveis, fora da clareira (3), das formações (4),
   * da brasa (2) e dos juncos. Em ordem de hash por seed: até 2 plantas "seguras" entre 7 e 16 blocos da chegada (afastadas entre si ≥ 3) e uma enseada de até 4 plantas (afastadas ≥ 2, no raio
   * de 4 do centro) a 26 blocos ou mais da chegada (18 se a região não tiver lugar mais longe). Puro por seed.
   */
  nutsFor() {
    const a = this.arrival, reach = this.walkable(), base = derive(this.seed, PURPOSE.noz);
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    const reeds = new Set(this.reeds.map((r) => key2(r.x, r.z)));
    const cands = [];
    for (const k3 of reach) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      if (x < this.region.min + 4 || x >= this.region.max - 4 || z < this.region.min + 4 || z >= this.region.max - 4) continue;
      if (this.inClearing(x, z, 3) || reeds.has(key2(x, z))) continue;
      const c = this.column(x, z);
      if (c.surface !== T.SAND && c.surface !== T.DAMP_SAND || c.top < 64 || c.top > 66) continue;
      if (this.version >= 12 && c.surface !== T.SAND) continue;
      if (this.formations.some((f) => Math.hypot(f.x - x, f.z - z) < 4)) continue;
      if (this.emberSites.some((e) => Math.hypot(e.x - x, e.z - z) < 3)) continue;
      if (this.copperSites.some((s) => Math.hypot(s.x - x, s.z - z) < 6) || this.shelterSites.some((s) => Math.hypot(s.x - x, s.z - z) < 6)) continue;
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dz]) => reach.has(key2(x + dx, z + dz)))) continue;
      cands.push({ x, z, top: c.top, h: hash2(base, x * 131 + z, 7), d: Math.hypot(x - a.x, z - a.z) });
    }
    cands.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    const out = [];
    const take = (c, spacing) => {
      if (out.some((o) => Math.hypot(o.x - c.x, o.z - c.z) < spacing)) return false;
      out.push({ x: c.x, y: c.top + 1, z: c.z });
      return true;
    };
    let near = 0;
    for (const c of cands) {
      if (near >= 2) break;
      if (c.d >= 7 && c.d <= 16 && take(c, 3)) near++;
    }
    const apart = (c) => this.copperSites.every((s) => Math.hypot(s.x - c.x, s.z - c.z) >= 28) && this.shelterSites.every((s) => Math.hypot(s.x - c.x, s.z - c.z) >= 24);
    const far = cands.find((c) => c.d >= 26 && apart(c)) ?? cands.find((c) => c.d >= 18 && apart(c)) ?? cands.find((c) => c.d >= 26) ?? cands.find((c) => c.d >= 18);
    let den = null;
    if (far) {
      den = { x: far.x, y: far.top + 1, z: far.z };
      let n = 0;
      for (const c of cands) {
        if (n >= 4) break;
        if (Math.hypot(c.x - far.x, c.z - far.z) <= 4 && take(c, 2)) n++;
      }
    }
    if (this.version >= 12) {
      const b = biomeAt(a.x, a.z), target = Math.round(b.nutRate * cands.length);
      for (const c of cands) {
        if (out.length >= target) break;
        if (c.d < 18 || this.copperSites.some((s) => Math.hypot(s.x - c.x, s.z - c.z) < 22) || this.shelterSites.some((s) => Math.hypot(s.x - c.x, s.z - c.z) < 18)) continue;
        take(c, b.nutSpacing);
      }
    }
    return { plants: out, den };
  }
  // ---- v3: alcance a pé e veios ----
  /** Topo da coluna sem formações (relevo bruto com a clareira nivelada). Usado só para o alcance a pé. */
  baseTop(x, z) {
    const raw = this.rawTop(x, z);
    if (this.inClearing(x, z)) return 64;
    if (this.inClearing(x, z, 2)) return clamp(raw, 63, 65);
    return raw;
  }
  /** Colunas alcançáveis a pé desde a chegada: vizinhas por degraus de até 1 bloco, fora d'água funda (topo ≥ 63) e dentro da região. */
  walkableFromArrival() {
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    const seen = /* @__PURE__ */ new Set();
    const a = this.arrival;
    const queue = [[Math.floor(a.x), Math.floor(a.z)]];
    seen.add(key2(queue[0][0], queue[0][1]));
    for (let i = 0; i < queue.length; i++) {
      const [x, z] = queue[i];
      const t = this.baseTop(x, z);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, nz = z + dz;
        if (nx < this.region.min + 1 || nx >= this.region.max - 1 || nz < this.region.min + 1 || nz >= this.region.max - 1) continue;
        const k3 = key2(nx, nz);
        if (seen.has(k3)) continue;
        const nt = this.baseTop(nx, nz);
        if (nt < 63 || Math.abs(nt - t) > 1) continue;
        seen.add(k3);
        queue.push([nx, nz]);
      }
    }
    return seen;
  }
  /** Afloramento de reserva: a célula alcançável mais perto da chegada, seca, baixa e livre de outras formações (varredura em ordem fixa). */
  outcropSpot(reach, others, strict) {
    const a = this.arrival;
    const cells = [];
    for (const k3 of reach) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      cells.push({ x, z, d: Math.hypot(x - a.x, z - a.z) });
    }
    cells.sort((p, q) => p.d - q.d || p.x - q.x || p.z - q.z);
    for (const c of cells) {
      if (this.inClearing(c.x, c.z, strict ? 4 : 3)) continue;
      if (c.x < this.region.min + 4 || c.x >= this.region.max - 4 || c.z < this.region.min + 4 || c.z >= this.region.max - 4) continue;
      if (strict && (this.lakeField(c.x, c.z) > -3 || this.rawTop(c.x, c.z) > 68)) continue;
      if (others.some((o) => Math.hypot(o.x - c.x, o.z - c.z) < (strict ? 8 : 6))) continue;
      return { x: c.x, z: c.z };
    }
    return null;
  }
  /** 3 veios por formação: o centro e os dois vizinhos de menor sorteio, no topo da coluna (superfície de rocha escura ou gelo fosco). */
  placeVeins() {
    const base = derive(this.seed, PURPOSE.veioSuperficie);
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    for (const f of this.formations) {
      const want = f.kind === "rock" ? T.DARK_ROCK : T.FROST;
      const ring = [];
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const x = f.x + dx, z = f.z + dz;
        if (this.column(x, z).surface === want) ring.push({ x, z, h: hash2(base, x * 131 + z, f.kind === "rock" ? 1 : 2) });
      }
      ring.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
      this.veins.set(key2(f.x, f.z), f.kind);
      for (const c of ring.slice(0, 2)) this.veins.set(key2(c.x, c.z), f.kind);
    }
  }
  /** Posições (x, y, z) dos veios naturais (v3), com o tipo. Vazio nas versões anteriores. */
  veinCells() {
    const out = [];
    for (const [k3, kind] of this.veins) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      out.push({ kind, x, y: this.column(x, z).top, z });
    }
    return out;
  }
  /**
   * Afloramentos de cobre (v7, ADR 0063): 2 montes de rocha escura em terra seca alcançável a pé (18–55 blocos da chegada, ≥ 10 da costa, relevo plano em volta, longe das formações),
   * afastados ≥ 20 entre si; cada um com 3 veios de cobre no topo (centro + 2 vizinhas). Ordem de hash por seed; usa só o relevo bruto (as colunas ainda não foram memoizadas).
   */
  placeCopper() {
    const a = this.arrival, base = derive(this.seed, PURPOSE.cobre), reach = this.walkable();
    const cands = [];
    for (const k3 of reach) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      if (x < this.region.min + 8 || x >= this.region.max - 8 || z < this.region.min + 8 || z >= this.region.max - 8) continue;
      const d = Math.hypot(x - a.x, z - a.z), t = this.rawTop(x, z);
      if (d < 18 || d > 55 || this.lakeField(x, z) > -10 || t < 64 || t > 72) continue;
      if (this.formations.some((f) => Math.hypot(f.x - x, f.z - z) < 8) || !this.flatAround(x, z)) continue;
      cands.push({ x, z, h: hash2(base, x * 131 + z, 3) });
    }
    cands.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    const sites = [];
    for (const c of cands) {
      if (sites.length >= 2) break;
      if (sites.every((s) => Math.hypot(s.x - c.x, s.z - c.z) >= 20)) sites.push({ x: c.x, z: c.z });
    }
    this.copperSites = sites;
    this.cols.clear();
    const cells = [];
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    for (const s of sites) {
      const ring = [];
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (dx || dz) ring.push({ x: s.x + dx, z: s.z + dz, h: hash2(base, (s.x + dx) * 131 + s.z + dz, 9) });
      ring.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
      for (const c of [{ x: s.x, z: s.z }, ...ring.slice(0, 2)]) {
        this.copper.add(key2(c.x, c.z));
        cells.push({ x: c.x, y: this.column(c.x, c.z).top, z: c.z });
      }
    }
    this.copperCells = cells;
  }
  /**
   * Abrigos (v8, ADR 0066): 2 vãos estreitos entre dois pilares de rocha escura (a ±2 blocos do centro, ao longo de X), em terra seca alcançável a pé, 16–55 blocos da chegada, ≥ 10 da costa, em relevo plano,
   * afastados ≥ 14 dos afloramentos de cobre e ≥ 20 entre si; uma **placa de carapaça** no chão do vão. Usa só o relevo bruto (as colunas ainda não foram memoizadas) e roda logo depois do cobre.
   */
  placeShelters() {
    const a = this.arrival, base = derive(this.seed, PURPOSE.abrigo), reach = this.walkable();
    const cands = [];
    for (const k3 of reach) {
      const x = Math.floor(k3 / 8192) - 4096, z = k3 % 8192 - 4096;
      if (x < this.region.min + 8 || x >= this.region.max - 8 || z < this.region.min + 8 || z >= this.region.max - 8) continue;
      const d = Math.hypot(x - a.x, z - a.z), t = this.rawTop(x, z);
      if (d < 16 || d > 55 || this.lakeField(x, z) > -10 || t < 64 || t > 70) continue;
      if (this.formations.some((f) => Math.hypot(f.x - x, f.z - z) < 8) || this.copperSites.some((c) => Math.hypot(c.x - x, c.z - z) < 14) || !this.flatAround(x, z)) continue;
      cands.push({ x, z, h: hash2(base, x * 131 + z, 3) });
    }
    cands.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    const sites = [];
    for (const c of cands) {
      if (sites.length >= 2) break;
      if (sites.every((s) => Math.hypot(s.x - c.x, s.z - c.z) >= 20)) sites.push({ x: c.x, z: c.z });
    }
    this.shelterSites = sites;
    this.pillars = sites.flatMap((s) => [{ x: s.x - 2, z: s.z }, { x: s.x + 2, z: s.z }]);
    this.cols.clear();
    this.plates = sites.map((s) => ({ id: `plate:${s.x},${this.column(s.x, s.z).top + 1},${s.z}`, item: 25, x: s.x, y: this.column(s.x, s.z).top + 1, z: s.z }));
  }
  /** Hastes secas (v7): até 8 em colunas de areia perto dos grupos de junco (≤ 7 blocos de um junco), fora das células de junco e de planta, alcançáveis a pé, afastadas ≥ 2 entre si. */
  dryReedsFor() {
    const reach = this.walkable(), base = derive(this.seed, PURPOSE.haste);
    const key2 = (x, z) => (x + 4096) * 8192 + (z + 4096);
    const taken = new Set([...this.reeds, ...this.nutPlants].map((r) => key2(r.x, r.z)));
    const cands = [];
    const seen = /* @__PURE__ */ new Set();
    for (const r of this.reeds) for (let dz = -7; dz <= 7; dz++) for (let dx = -7; dx <= 7; dx++) {
      const x = r.x + dx, z = r.z + dz, k3 = key2(x, z);
      if (seen.has(k3) || taken.has(k3) || !reach.has(k3) || !this.inRegion(x, z)) continue;
      seen.add(k3);
      const c = this.column(x, z);
      if (c.surface !== T.SAND && c.surface !== T.DAMP_SAND || c.top < 63 || c.top > 66) continue;
      if (this.copper.has(k3) || this.emberKeys.has(k3)) continue;
      cands.push({ x, z, top: c.top, h: hash2(base, x * 131 + z, 5) });
    }
    cands.sort((p, q) => p.h - q.h || p.x - q.x || p.z - q.z);
    const out = [];
    for (const c of cands) {
      if (out.length >= 8) break;
      if (out.some((o) => Math.hypot(o.x - c.x, o.z - c.z) < 2)) continue;
      out.push({ id: `dry:${c.x},${c.top + 1},${c.z}`, item: 19, x: c.x, y: c.top + 1, z: c.z });
    }
    if (this.version < 13) return out;
    const a = this.arrival;
    return out.sort((p, q) => Math.hypot(p.x - a.x, p.z - a.z) - Math.hypot(q.x - a.x, q.z - a.z) || p.x - q.x || p.z - q.z).slice(0, 2);
  }
  // ---- Campos 2D (relevo bruto; ignoram clareira e formações) ----
  /** Campo do lago: > 0 dentro da bacia; ≈ distância (em blocos) da margem. */
  lakeField(x, z) {
    const warp = 1 + 0.28 * this.nLago.noise2(x / 13 + 7.3, z / 13 + 1.9) + 0.1 * this.nLago.noise2(x / 5 + 3.1, z / 5 + 8.7);
    const dx = x - this.lake.x;
    const dz = z - this.lake.z;
    return this.lake.r - Math.hypot(dx, dz) * warp;
  }
  /** Altura do voxel sólido mais alto no relevo bruto (sem clareira nem formações). */
  rawTop(x, z) {
    const s = -this.lakeField(x, z);
    if (s < 0) {
      const d = -s;
      if (d < 1) return LAKE_LAST_Y - 0;
      return LAKE_LAST_Y - 1 - Math.min(9, Math.floor((d - 1) * 0.9));
    }
    const dunes = Math.max(0, this.nDunas.noise2(x / 9 + 2.2, z / 9 + 5.4)) * 2.6;
    if (this.version >= 6) {
      const gentle = Math.min(6, Math.max(0, s - 3) * 0.16), slope = s > 24 ? Math.min(14, Math.floor((s - 24) * 0.22)) : 0;
      return 64 + Math.floor(gentle + dunes) + slope;
    }
    const rise = Math.max(0, s - 3) * 0.16;
    const scarp = s > 24 ? 5 + Math.floor((s - 24) * 0.45) : 0;
    return 64 + Math.floor(rise + dunes) + scarp;
  }
  // ---- Chegada ----
  /** Raspa de rugosidade da caixa da clareira no relevo bruto; Infinity = não serve (lago, fora da região ou desnivelada demais). */
  clearingScore(x0, z0) {
    if (x0 - 2 < this.region.min + 2 || z0 - 2 < this.region.min + 2 || x0 + CLEARING + 2 > this.region.max - 2 || z0 + CLEARING + 2 > this.region.max - 2) return Infinity;
    let rough = 0;
    for (let dx = -2; dx < CLEARING + 2; dx++) for (let dz = -2; dz < CLEARING + 2; dz++) {
      const x = x0 + dx, z = z0 + dz;
      if (this.lakeField(x, z) > -2) return Infinity;
      const t = this.rawTop(x, z);
      if (t < 63 || t > 66) return Infinity;
      rough += Math.abs(t - 64);
    }
    const cx = x0 + CLEARING / 2, cz = z0 + CLEARING / 2;
    const shore = -this.lakeField(cx, cz);
    if (shore < 3 || shore > 14) return Infinity;
    return rough;
  }
  findArrival() {
    const base = derive(this.seed, PURPOSE.chegada);
    let best = null;
    for (let k3 = 0; k3 < 600 && !best; k3++) {
      const x0 = Math.floor(hash2(base, k3, 11) * (this.region.max - this.region.min - 16)) + this.region.min + 8;
      const z0 = Math.floor(hash2(base, k3, 23) * (this.region.max - this.region.min - 16)) + this.region.min + 8;
      if (this.clearingScore(x0, z0) <= 14) best = { x0, z0 };
    }
    if (!best) {
      let bestScore = Infinity;
      for (let z0 = this.region.min; z0 < this.region.max; z0++) for (let x0 = this.region.min; x0 < this.region.max; x0++) {
        const sc = this.clearingScore(x0, z0);
        if (sc < bestScore) {
          bestScore = sc;
          best = { x0, z0 };
        }
      }
    }
    if (!best) best = { x0: -3, z0: -3 };
    const cx = best.x0 + CLEARING / 2, cz = best.z0 + CLEARING / 2;
    const yaw = Math.atan2(-(this.lake.x - cx), -(this.lake.z - cz));
    return { x: cx, y: 65, z: cz, yaw, clearing: { x0: best.x0, z0: best.z0, size: CLEARING } };
  }
  inClearing(x, z, pad = 0) {
    const c = this.arrival.clearing;
    return x >= c.x0 - pad && x < c.x0 + c.size + pad && z >= c.z0 - pad && z < c.z0 + c.size + pad;
  }
  placeFormations(reach) {
    const out = [];
    const base = derive(this.seed, PURPOSE.formacao);
    const v1 = this.version < 2;
    const a = this.arrival;
    for (const [i, kind] of ["rock", "ice"].entries()) {
      const phi0 = hash2(base, i, 5) * Math.PI * 2;
      let found = false;
      for (let k3 = 0; k3 < (v1 ? 48 : 240); k3++) {
        const phi = phi0 + k3 * 2.399963;
        const dist3 = v1 ? 9 + k3 % 4 * 2 : 8 + k3 % 6 * 2;
        const x = Math.round(a.x + Math.cos(phi) * dist3);
        const z = Math.round(a.z + Math.sin(phi) * dist3);
        const m = v1 ? 6 : 5;
        if (x < this.region.min + m || x >= this.region.max - m || z < this.region.min + m || z >= this.region.max - m) continue;
        if (this.lakeField(x, z) > -4) continue;
        if (this.rawTop(x, z) > 68) continue;
        if (!v1 && !this.flatAround(x, z)) continue;
        if (reach && !reach.has((x + 4096) * 8192 + (z + 4096))) continue;
        if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 8)) continue;
        out.push({ kind, x, z });
        found = true;
        break;
      }
      if (!found && reach) {
        const spot = this.outcropSpot(reach, out, true) ?? this.outcropSpot(reach, out, false);
        if (spot) {
          out.push({ kind, x: spot.x, z: spot.z });
          this.outcropFallback = true;
        }
      }
    }
    return out;
  }
  /** Raio 3 seco e com diferença de altura ≤ 1 bloco em relação ao centro. */
  flatAround(x, z) {
    const t = this.rawTop(x, z);
    for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
      if (this.lakeField(x + dx, z + dz) > -3 || Math.abs(this.rawTop(x + dx, z + dz) - t) > 1) return false;
    }
    return true;
  }
  placeSurfaceItems() {
    const out = [];
    const base = derive(this.seed, PURPOSE.seixos);
    for (const f of this.formations) {
      const want = f.kind === "rock" ? T.DARK_ROCK : T.FROST;
      const cells = [];
      for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) {
        const x = f.x + dx, z = f.z + dz;
        if (this.column(x, z).surface === want) cells.push({ x, z, h: hash2(base, x * 131 + z, f.kind === "rock" ? 1 : 2) });
      }
      cells.sort((a, b) => a.h - b.h || a.x - b.x || a.z - b.z);
      cells.slice(0, 3).forEach((c, i) => out.push({ id: `${f.kind}:${i}`, item: f.kind === "rock" ? 5 : 6, x: c.x, y: this.column(c.x, c.z).top + 1, z: c.z }));
    }
    return out;
  }
  // ---- Colunas e voxels ----
  /** Coluna em (x, z): memoizada (as consultas de voxel e de malha repetem muito a mesma coluna). */
  column(x, z) {
    const key2 = (x + 4096) * 8192 + (z + 4096);
    const hit = this.cols.get(key2);
    if (hit) return hit;
    const col = this.computeColumn(x, z);
    this.cols.set(key2, col);
    return col;
  }
  computeColumn(x, z) {
    const raw = this.rawTop(x, z);
    const s = -this.lakeField(x, z);
    let top = raw;
    if (this.inClearing(x, z)) top = 64;
    else if (this.inClearing(x, z, 2)) top = clamp(raw, 63, 65);
    let formation = null;
    for (const f of this.formations) {
      const d = Math.hypot(x - f.x, z - f.z);
      if (d < 3.2) {
        const bump = Math.max(0, 3 - Math.floor(d));
        if (bump > 0) {
          top = Math.max(top, raw + bump);
          formation = f.kind;
        }
      }
    }
    for (const f of this.pillars) {
      const d = Math.hypot(x - f.x, z - f.z);
      if (d < 1.6) {
        top = Math.max(top, raw + 3 - Math.floor(d));
        formation = "rock";
      }
    }
    for (const f of this.copperSites) {
      const d = Math.hypot(x - f.x, z - f.z);
      if (d < 3.2) {
        const bump = Math.max(0, 3 - Math.floor(d));
        if (bump > 0) {
          top = Math.max(top, raw + bump);
          formation = "rock";
        }
      }
    }
    let surface = T.SAND;
    if (formation === "rock") surface = T.DARK_ROCK;
    else if (formation === "ice") surface = T.FROST;
    else if (s < 4 && top <= 65) surface = T.DAMP_SAND;
    else if (top >= 84 || s > 6 && this.nRocha.noise2(x / 6 + 0.5, z / 6 + 9.5) > 0.38) surface = T.DARK_ROCK;
    else if (s > 10 && this.nGelo.noise2(x / 5 + 4.5, z / 5 + 1.5) > 0.42) surface = T.FROST;
    if (this.inClearing(x, z)) surface = T.SAND;
    const sub = surface === T.DARK_ROCK || surface === T.FROST ? T.DARK_ROCK : surface === T.DAMP_SAND ? T.DAMP_SAND : T.SAND;
    return { top, surface, sub };
  }
  /** Voxel da base (sem edições) em coordenadas globais. */
  blockAt(x, y, z) {
    if (y <= Y_MIN) return T.BEDROCK;
    const c = this.column(x, z);
    if (y > c.top) return y <= LAKE_LAST_Y ? T.LAKE : T.AIR;
    if (y === c.top) {
      if (this.emberKeys.has((x + 4096) * 8192 + (z + 4096))) return T.EMBER;
      if (this.copper.size && this.copper.has((x + 4096) * 8192 + (z + 4096))) return T.VEIN_COPPER;
      if (this.veins.size) {
        const v = this.veins.get((x + 4096) * 8192 + (z + 4096));
        if (v) return v === "rock" ? T.VEIN_ROCK : T.VEIN_FROST;
      }
      if (this.version >= 10) {
        const f = this.fragmentAt(x, z, c);
        if (f) return f;
      }
      return c.surface;
    }
    if (y >= c.top - 3) return c.sub;
    if (this.version >= 9) {
      const o = this.oreAt(x, y, z);
      return o ?? T.DARK_ROCK;
    }
    if (y >= -32 && y < 0 && hash2(derive(this.seed, PURPOSE.veios), x * 31 + z, y) < 0.012) return T.FROST;
    return T.DARK_ROCK;
  }
  /** Veio de fragmento solto na superfície (v10): rocha na rocha escura (12 % nas camadas altas, Y ≥ 72; 6 % abaixo) e gelo nas manchas de gelo (6 %); nunca perto das formações, abrigos e afloramentos de cobre, que têm o seu desenho. */
  fragmentAt(x, z, c) {
    if (c.surface !== T.DARK_ROCK && c.surface !== T.FROST) return null;
    const near = (l) => l.some((f) => Math.hypot(f.x - x, f.z - z) < 5);
    if (near(this.formations) || near(this.copperSites) || near(this.shelterSites) || near(this.pillars)) return null;
    const rock = c.surface === T.DARK_ROCK, chance = rock ? c.top >= 72 ? 0.12 : 0.06 : 0.06;
    return hash2(derive(this.seed, PURPOSE.fragmentos), x, z) < chance ? rock ? T.VEIN_ROCK : T.VEIN_FROST : null;
  }
  /** Minério da célula (v9), ou `null`. Garante que os 3 × 3 chunks em volta já foram gerados, porque um veio passa de um chunk para o vizinho. */
  oreAt(x, y, z) {
    const cx = x >> 4, cz = z >> 4, rk = (cx + 512) * 1024 + (cz + 512);
    if (!this.oreReady.has(rk)) {
      for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) this.genOreChunk(cx + dx, cz + dz);
      this.oreReady.add(rk);
    }
    const k3 = ((x + 4096) * 8192 + (z + 4096)) * 512 + (y + 64);
    if (this.amberKeys.has(k3)) return T.EMBER_VEIN;
    return this.ores.get(k3)?.id ?? null;
  }
  genOreChunk(cx, cz) {
    const ck = (cx + 512) * 1024 + (cz + 512);
    if (this.oreDone.has(ck)) return;
    this.oreDone.add(ck);
    if (!inRegion(cx * 16 + 8, cz * 16 + 8, this.region) && !inRegion(cx * 16, cz * 16, this.region) && !inRegion(cx * 16 + 15, cz * 16 + 15, this.region)) return;
    const replaceable = (x, y, z) => y > Y_MIN && inRegion(x, z, this.region) && y < this.column(x, z).top - 3;
    const exposed = (x, y, z) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([dx, dy, dz]) => y + dy > this.column(x + dx, z + dz).top && y + dy > LAKE_LAST_Y);
    oreRulesFor(this.version).forEach((rule, ri) => {
      const rng = mulberry32((derive(this.seed, PURPOSE.mina) ^ Math.imul(ck + 1, 2654435761) ^ Math.imul(ri + 1, 2246822507)) >>> 0);
      const n = attemptsFor(rng, rule.veinsPerChunk);
      for (let k3 = 0; k3 < n; k3++) {
        const x = cx * 16 + Math.floor(rng() * 16), z = cz * 16 + Math.floor(rng() * 16), y = sampleOreY(rng, rule);
        const pri = ri * 1e10 + ck * 1e3 + k3;
        for (const [vx, vy, vz] of veinCells(rng, x, y, z, rule, replaceable, exposed)) {
          const key2 = ((vx + 4096) * 8192 + (vz + 4096)) * 512 + (vy + 64), old = this.ores.get(key2);
          if (!old || pri < old.pri) this.ores.set(key2, { id: rule.blockId, pri });
        }
      }
    });
  }
};

// src/titan/orvalis/trees.ts
var LOG = { oak: T.LOG_OAK, birch: T.LOG_BIRCH, cherry: T.LOG_CHERRY };
var LEAVES = { oak: T.LEAVES_OAK, birch: T.LEAVES_BIRCH, cherry: T.LEAVES_CHERRY };
var CROWN = { oak: [2, 2, 1, 1], birch: [2, 2, 1, 1], cherry: [2, 3, 2, 1] };
function treeBlockOf(t, x, y, z) {
  const dx = x - t.x, dz = z - t.z, dy = y - t.top;
  if (dx === 0 && dz === 0 && dy >= 1 && dy <= t.h) return LOG[t.sp];
  const layer = dy - (t.h - 2);
  if (layer < 0 || layer > 3) return 0;
  const r = CROWN[t.sp][layer], d2 = dx * dx + dz * dz;
  if (d2 > r * r + 0.5 || dx === 0 && dz === 0 && layer < 3) return 0;
  if (d2 >= r * r - 0.5 && r >= 2 && hash2(t.seed, x * 31 + dy, z) < 0.14) return 0;
  return LEAVES[t.sp];
}

// src/titan/orvalis/casas.ts
var SIDE_TURN = { S: 0, L: 1, N: 2, O: 3 };
var FLOOR_Y = 70;
var COSTA_BUILDINGS = [
  { nome: "Casa 1", door: "N", doors: 1, wall: 3, ridge: "x", windows: ["N", "S", "L", "O"] },
  { nome: "Casa 2", door: "L", doors: 1, wall: 3, ridge: "z", windows: ["N", "S", "L", "O"] },
  { nome: "Casa 3", door: "O", doors: 1, wall: 3, ridge: "z", windows: ["N", "S", "L", "O"] },
  { nome: "Celeiro", door: "S", doors: 2, wall: 4, ridge: "z", windows: ["L", "O"] }
];
function windowOffsets(len) {
  if (len >= 9) return [2, len - 3];
  if (len >= 7) return [1, len - 2];
  if (len >= 5) return [Math.floor(len / 2)];
  return [];
}
function buildingBlockAt(b, x, y, z, doorFamily2 = 1) {
  const [x0, z0, x1, z1] = b.caixa;
  const dy = y - FLOOR_Y;
  if (dy < 1 || x < x0 || x > x1 || z < z0 || z > z1) return 0;
  const lx = x - x0, lz = z - z0, w = x1 - x0 + 1, d = z1 - z0 + 1;
  const onN = z === z0, onS = z === z1, onO = x === x0, onL = x === x1;
  if (dy <= b.wall) {
    if (!(onN || onS || onO || onL)) return 0;
    if ((onN || onS) && (onO || onL)) return T.LOG_OAK;
    const side = onN ? "N" : onS ? "S" : onO ? "O" : "L";
    const along = side === "N" || side === "S" ? lx : lz, len = side === "N" || side === "S" ? w : d;
    if (side === b.door) {
      const mid = Math.floor(len / 2), cells = b.doors === 2 ? [mid - 1, mid] : [mid];
      const k4 = cells.indexOf(along);
      if (k4 >= 0 && dy <= 2) {
        const turn = SIDE_TURN[side], [rx, rz] = doorRight(turn), towardRight = (side === "N" || side === "S" ? rx : rz) > 0;
        const hingeRight = b.doors === 2 && k4 === 1 === towardRight;
        return doorId(turn, hingeRight, false, dy === 2, doorFamily2);
      }
    } else if (b.windows.includes(side) && dy === 2 && windowOffsets(len).includes(along)) {
      return trapdoorId(0, (SIDE_TURN[side] + 2) % 4, true, false);
    }
    return T.PLANKS_OAK;
  }
  const across = b.ridge === "x" ? lz : lx, span2 = b.ridge === "x" ? d : w;
  const alongR = b.ridge === "x" ? lx : lz, lenR = b.ridge === "x" ? w : d;
  const k3 = dy - b.wall - 1;
  const kmax = Math.floor((span2 - 1) / 2);
  if (k3 > kmax) return 0;
  const lowSide = across <= span2 - 1 - across ? b.ridge === "x" ? "N" : "O" : b.ridge === "x" ? "S" : "L";
  const dist3 = Math.min(across, span2 - 1 - across);
  const gable = alongR === 0 || alongR === lenR - 1;
  if (dist3 === k3 && !(span2 % 2 === 1 && k3 === kmax)) return woodStairId(0, SIDE_TURN[lowSide]);
  if (span2 % 2 === 1 && k3 === kmax && dist3 === kmax) return T.PLANKS_OAK;
  if (gable && dist3 > k3) return T.PLANKS_OAK;
  return 0;
}
function furnishingBlockAt(b, x, y, z) {
  if (b.nome !== "Casa 2" || y !== FLOOR_Y + 1 || x !== b.caixa[0] + 1) return 0;
  const lz = z - b.caixa[1];
  if (lz === 7) return bedFootId(2, 0);
  if (lz === 6) return bedHeadId(2, 0);
  if (lz === 1) return bedFootId(0, 1);
  if (lz === 2) return bedHeadId(0, 1);
  return 0;
}
var table = (x, z) => [[x, 71, z, fenceId(0, 0)], [x, 72, z, T.SLAB_OAK]];
var chair = (x, z, turn) => [x, 71, z, woodStairId(0, turn)];
var FURNISH = {
  "Casa 1": [
    [-11, 71, 23, furnaceId(0, false)],
    [-11, 71, 28, bedFootId(0, 0)],
    [-11, 71, 29, bedHeadId(0, 0)],
    [-9, 71, 28, bedFootId(0, 1)],
    [-9, 71, 29, bedHeadId(0, 1)],
    ...table(-6, 26),
    chair(-7, 26, 1),
    chair(-5, 26, 3),
    chair(-6, 25, 0)
  ],
  "Casa 2": [...table(0, 26), chair(0, 25, 0), chair(0, 27, 2)],
  "Casa 3": [
    [13, 71, 7, bedFootId(2, 0)],
    [13, 71, 6, bedHeadId(2, 0)],
    [17, 71, 10, T.CARPENTRY + 3],
    ...table(16, 8),
    chair(15, 8, 1),
    chair(16, 7, 0),
    chair(17, 8, 3)
  ]
};
var FURNISH_MAP = new Map(Object.entries(FURNISH).flatMap(([nome, list]) => list.map(([x, y, z, id]) => [`${nome}|${x}|${y}|${z}`, id])));
function furnishingExtraAt(b, x, y, z) {
  return FURNISH_MAP.get(`${b.nome}|${x}|${y}|${z}`) ?? 0;
}
var torch = (x, z, turn) => [x, 72, z, wallTorchId(turn)];
var chest = (x, z, turn) => [x, 71, z, orvalisChestId(turn)];
var HOUSE_TORCHES = {
  "Casa 1": [torch(-9, 23, 0), torch(-8, 29, 2)],
  "Casa 2": [torch(0, 25, 1), torch(0, 27, 1)],
  "Casa 3": [torch(15, 6, 0), torch(15, 10, 2)],
  "Celeiro": [torch(23, 6, 0), torch(25, 6, 0)]
};
var HOUSE_CHESTS = {
  "Casa 1": [chest(-5, 29, 3)],
  "Casa 2": [chest(2, 29, 2)],
  "Casa 3": [chest(13, 10, 1)]
};
var ADDED_MAP = new Map(Object.entries({ ...HOUSE_TORCHES, ...Object.fromEntries(Object.entries(HOUSE_CHESTS).map(([n, l]) => [n, [...HOUSE_TORCHES[n] ?? [], ...l]])) }).flatMap(([nome, list]) => list.map(([x, y, z, id]) => [`${nome}|${x}|${y}|${z}`, id])));
var HOUSE_LIGHTS = Object.values(HOUSE_TORCHES).flatMap((l) => l.map(([x, y, z, id]) => ({ x, y, z, id })));
function furnishingV105At(b, x, y, z) {
  return ADDED_MAP.get(`${b.nome}|${x}|${y}|${z}`) ?? 0;
}

// src/titan/orvalis/costaData.ts
var COSTA_HEIGHT_B64 = "IiIiIiIiIiIiIiIiIiMkJSYnKSoqKysrKyssLC0uMDEyMjM0NDQ0NDQ1NTU1NTU0NDQ0NDQ0NDMzNDQ0NTU1NDQ0NDQ0NDQ0MzIyMTAwMDAwMC8vLy8vLy8uLSwqKSkoKCcmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCUmJygqKyssLCwsLC0uLzAxMjM0NDU1NTY2NjY2NzY2NjU1NTU1NTU1NTU1NTU2NjY2NjU1NTY2NTU0MzMyMjExMTExMDAwMDAwMC8uLCsqKikpKCcmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyQlJicoKSorLC0tLS0uLy8wMTIzNDU2Njc3Nzc3Nzg4ODc3NjY2NjY2NjY2NjY2Nzc3Nzc3Nzc3Nzc3NzY1NDMzMjIyMjIxMTExMTExMC4tLCsqKikoKCcmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJSYnKCkqKywtLi4uLy8wMTIzNDU2Njc3ODg4ODk5OTk5ODg4Nzc3Nzc3Nzc3Nzc4ODg4ODg4ODg4ODg4NzY2NTQ0MzMzMjIyMjIyMTEwLy4tLCsqKikoJyYmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCUmJygpKissLS4uLzAwMTEyMzQ1NjY3ODg5OTk6Ojo6Ojo5OTk4ODg4OTk4ODg5OTk5OTk5OTk5OTo6Ojk5ODc2NjU1NDQzMzMzMjIyMTEwLy4tLCsqKSgoJyYmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyQlJicoKSoqKywtLi8wMTEyMzM0NTY2Nzg5OTo6Ojs7Ozs7Ozo6Ojk5OTo6Ojo6Ojo6Ojo6Ojo6Ojo7Ozs7Ojo5ODg3NzY2NTU0NDMzMzIyMTAvLi0sKysqKSkoJyYmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJSYmJygpKissLS4vMDEyMjM0NDU2Nzc4OTk6Ozs7Ozw8PDw8Ozs7Ojo6Ozs8PDw8PDw8PDs7Ozs7PDw8PDw7Ozo6OTk4Nzc2NTU1NDQ0MzMyMTAvLi0sLCsqKSkoJycmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyUmJicoKSorLC0uLzAxMjMzNDQ1Njc4ODk5Ojs7PDw8PT09PT08PDw7Ozw8PT0+Pj4+Pj09PTw8PD09PT09PTw8Ozs6Ojk4ODc2NjU1NTQ0MzMyMTAvLi0tLCsqKikoJycmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJSYnKCkqKywtLzAwMTIzNDQ1NTY3ODk5Ojo7PDw9PT09Pj4+Pj09PT09PT0+PkBAQEBAPj4+Pj0+Pj4+Pj4+PT08PDw7Ojo5ODc3NjY2NTU0NDMyMTAvLy4tLCwrKikoKCcmJSQiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyUmJygpKSosLS4wMTEyMzQ1NjY2Nzg5Ojo7Ozw8PT0+Pj4+Pj4+Pj4+Pj4+PkBBQUFBQUFBQEA+Pj5AQEBAPj4+Pj49PTw8Ozo5ODg3NzY2NjY1NTQzMTEwLy4tLSwrKikoKCcmJSMiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJScoKSoqLC0uMDEyMzM0NTY3Nzc4OTo7Ozw8PT0+Pj4+QEBAQEBAQEBAQEFBQUJCQkJCQkJBQUFBQUFBQUFBQUBAPj4+PT08Ozo5OTg4Nzc3Nzc2NTQzMjEwLy4tLSwrKikoJyYlJCMiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyUmJykqKywtLi8xMjM0NDU2Nzg4ODk6Ozs8PT0+Pj4+QEFBQUFBQUFBQUFBQkJDQ0NEQ0NDQkJCQkJCQkJCQkJBQUFBQEA+Pj08PDs6Ojk5ODg4ODc2NTQzMjEwLy4tLCsrKikoJyYkIyIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJSYoKSssLS4vMDIzNDU1Njc4ODk5Ojs8PD0+Pj5AQEFBQUFCQkJCQkJCQkNDRERFRUVERERDQ0NDQ0NDQ0NDQ0JCQkFBQUBAPj49PTw7Ozo6OTk5ODc2NTQzMjEwLy4tLCsqKSgnJiUkIyIiIiIiIiIiIiIiIiIiIiIiIiIiIyQlJygqKy0uLzAxMjM0NTY3ODg5Ojo7PD09Pj5AQUFBQkJCQkNDQ0NDQ0NDRERFRUZGRkVFRUVERERERERERERERENDQkJCQUFBQD4+Pj09PDs7Ojo5ODc2NTQzMjIxLy4tLCsqKSgnJiUjIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCYnKCosLS4vMDIzNDU2Nzg4OTo6Ozw9Pj5AQUFCQkNDQ0NERERERERERUVFRkZHR0dHRkZGRkZGRUVFRUVFRUVFRUREQ0NDQkJCQUFAPj4+PTw7Ozo5ODc2NTQzMzIxLy4tLCsqKSgmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIyQlJicpKiwtLzAxMjM0NTY3ODk6Ojs8PT4+QUFCQ0NERERFRUVFRUZGRkZGR0dHR0dISEdHR0dHR0dHRkZGRkdHR0dHRkVFRERERENDQ0JBQUA+PT08Ozo5ODc2NTQ0MzIxLy4tLCsqKCcmJSQjIiIiIiIiIiIiIiIiIiIiIiIjJCUmKCkqLC0vMDEyMzQ1Njc4OTo7PD0+QEFCQ0NERUVGRkZGR0dHSEhISEhISEhISEhISEhISUlJSUlISEhISElJSUlIR0dGRkVFRUVERENCQUE+Pj08Ozo5ODc2NTU0MzIwLy4tLCopKCcmJSQjIiIiIiIiIiIiIiIiIiIiIiMkJicoKSssLi8wMTIzNDY3ODk6Ozw9PkBBQkNERUZGR0dISEhJSkpKSkpKSkpJSUlJSUlJSUlJSkpKSkpJSUlKSkpLSkpKSUhHR0dHR0ZFRENCQkE+Pj08Ojk4Nzc2NTU0MjEwLy4sKyooJyYlJCMjIiIiIiIiIiIiIiIiIiIiIyUmKCkqKywuLzAxMjM1Njc4OTo7PT4+QUJDREVGR0hJSUlKS0xMTExMTExLS0pKSkpKSklJSkpLS0tLS0tLS0tMTExMTEtKSklJSUlJSUdGRURCQUA+PTw7Ojk4Nzc2NTQzMjAvLi0sKikoJyYlJCMjIiIiIiIiIiIiIiIiIiIkJScoKSssLS4vMDEyNDU2ODk6Ozw9PkFCREVGR0hJSktLTE1NTk9PT05OTU1MTEtLS0pKSkpLS0xMTE1NTU1NTU1NTk1NTEtLSkpLTExLSkhGRUNCQUA+PTw7Ojk4NzY2NDMyMTAvLiwrKSgnJiUlJCMiIiIiIiIiIiIiIiIiIyQmJygqKywtLi8wMTI0NTc4Ojs8PT5AQkNFRkhJSktMTU1OT1BRUlJRUFBPT05NTUxMS0tLS0xMTU1OTk5OT09PT09PT09OTUxMTExNTU1MSkhGRENCQUA+Pj08Ojk4NzY1NDMxMC8uLSsqKSgnJiUlJCMiIiIiIiIiIiIiIiIjJSYnKSosLS4uLzAyMzQ2Nzk6Ozw9PkFDRUdISktNTk5PT1BRU1RVVFRTUlFQUE9OTk1NTExMTU1OTk9PUFBQUFBQUFBQUE9OTk1OTk9PT05MSkdGRENCQUE+Pj08Ojk4NjU0MzIxMC8uLCspKCgnJiUkIyIiIiIiIiIiIiIiIiQlJygpKywtLi8wMTIzNTY4OTs8PT5AQkRGSEpMTk9QUFFSU1RWV1dXVlVUU1NSUVBPT05OTk1OTk9PUFFRUVJSUVFRUVFRUVBQUFBQUVFQT05LSUdGRENDQkFAPj07Ojk3NjU0MzIxMC4tLCsqKSgnJiUkIyIiIiIiIiIiIiIjJCYnKSorLC0uLzAyMzQ2Nzg6Ozw9PkFDRUdJTE5QUVJTU1RWWFlaWllYV1dWVVRTUlJRUFBPT09QUFFSUlNTU1NTU1NSUlJSUlJTU1NTUlJQT01LSUdGRURDQkE+Pjw7OTg3NjU0MzIxLy4tLCsqKSgnJSQjIiIiIiIiIiIiIiMlJigpKistLi8wMTI0NTY4OTo8PT5AQkRGSEtOUFJTVFVWV1lbXF1dXFtaWVlYV1ZVVFNTUlJSUVJSU1NUVFRUVFRUVFNTU1RUVVVVVVVUU1FQTk1LSUhGRUVDQkE+PTw6OTg3NjU0MzIxLy4tLCsqKScmJSQjIiIiIiIiIiIiIyUnKCorLC0uLzEyMzQ2Nzk6Ozw9PkFDRUhKTVBSVFVWV1laXF5fYF9fXl1cXFxbWlhXVlZVVVVUVFRVVVVWVVVVVVVVVFRUVVZXV1hXV1ZUU1FPTk1LSkhHRkVDQkA+PDs6OTg3NjU0MzIwLy4tLCspKCcmJSMiIiIiIiIiIiIkJScoKissLS4wMTI0NTc4OTs8PT5AQkRHSk1QUlRWV1haW11fYWJjYmJhYF9fX15dXFtaWVlYWFhXV1dXV1dXV1dWVlZVVVZWV1hZWVlYV1VUUlFQT01MSklHRkRDQT49PDs6OTg3NjU0MzEwLy4tKyopKCclJCMiIiIiIiIiIiQlJygqKywtLjAxMzQ2Nzk6Ozw+PkFDRkhMT1JUVlhZW1xeYGJkZWZmZWRjYmJiYWBfXl1dXFxbWlpZWVlZWFhYWFdXV1dXWFhZWlpaWllYVlVTUlFRUE5NS0lIRkRCQT49PDs6OTg3NjU0MjEwLy0sKyopJyYlIyIiIiIiIiIjJCUnKSorLC0vMDIzNTY4OTo8PT5AQkRHSk5RU1VXWVtdX2FjZmhpamppZ2ZlZWVkY2FgYF9eXVxcW1taWlpZWVhYWFhYWVpaW1tbW1tbWllYVlVUU1NSUE9NTEpIRUNCQD49PDs6OTg3NjQzMjEvLiwrKikoJyUkIyIiIiIiIiMkJicpKissLi8wMjM1Nzg6Ozw+PkFDRUhMT1JVV1lbXV9hY2Zpa21ubm1ramloZ2VkY2JhYGBfXl1cXFtbWlpZWVhYWVpbXF1dXVxcXFxcWllXVlVVVFNSUVBOTEpHRUNBQD49PDs6OTg2NTQyMTAuLSwrKiknJiUkIyIiIiIiIyQmJykqKy0uLzEyNDU3OTo7PT5AQkNGSU1RU1ZYWlxeYGNmaWxvcXFwb21samloZ2VkY2NiYWBfXl1dXFxbWlpZWVlaW1xdXl9fXl5dXV1cWllYV1ZWVVNSUVBOTElGREJBPj49PDs5ODc2NDMyMC8tLCsqKSgnJiUjIiIiIiIjJSYnKSosLS4wMTM0Njc5Ojw9PkFCREdKTlJUV1lbXmBiZWhsb3JzcnJwb25sa2poZ2ZlZGNiYWBfXl1dXFtbWlpaWlpcXV5fYGBgYF9fX15cW1lYWFdWVVRTUlBOSkdFQ0JBPj08Ozo5ODY1NDIxMC4tLCsqKSgnJiQjIiIiIiMlJigpKywtLzAyMzU2ODk6PD0+QUNFSEtPUlVYWl1fYWRna25ydHR0c3Jxb25tbGppZ2ZlY2JhYF9eXl1cXFtaWlpbW1xdX2BhYWFhYWFhX15dW1pZWFdWVVRSUU9LSEZEQkE+Pj08Ozo4NzY1MzIwLy4tLCsqKSgmJSQjIiIiJCUnKCkrLC4vMDIzNTY4OTo8PT5BQ0ZJTFBTVllbXmBjZmltcXR1dXV1dHJxcG5tbGppZ2ZkY2JgX15eXVxcW1tbW1tcXV5fYGFhYWJiYmJhYF5dXFpZWFdVVFNRT0xJRkRDQkA+Pj08Ojk4NzU0MzEwLy4tLCsqKCcmJSQjIiIkJicpKiwtLjAxMjM1Njg5Ojs9PkFERklMUFNWWVxfYmRna25ydHV2dnZ1dHJxcG9tbGpoZmVjYmBfXl5dXFxbW1tcXF1dXl9gYWFiYmJjY2NiYF9dXFpZV1ZUUlFOTElHRUNCQT4+PTw7Ojg3NjU0MzEwLi0sKyopKCclJCMiIiUnKCorLC4vMDEyNDU2Nzk6Oz0+QURGSUxQU1ZZXWBiZWhsb3R1dnZ2dnV0c3Jxb25sa2lnZWRiYF9eXl1dXFxbW1xcXV1eX2BhYWJiYmNjY2NiYV9dXFpYVlRSUE5MSUdFQ0JBPj49PDs6OTg3NjU0MjEvLi0sKyooJyYlJCMiJigpKywtLjAxMjM0NTY3ODo7PD5BREZJTE9SVVlcYGNmaWxwdHV2dnd2dnV0cnFwbm1raWdlZGJhX19eXV1cXFtbXFxdXV5fX2BgYWFiY2NjY2NjYV9dWlhVU1FPTktJR0VEQkE+Pj08Ozo6OTg3NjUzMjAvLi0rKikoJyYlJCMnKSosLS4vMDEyMzQ1Njc4Ojs8PkFDRkhLTlFUV1tfYmZpbHBzdXZ2dnZ2dXNycG9ubGpoZ2VkYmFgX15eXVxbW1tbW1xdXV5fX2BgYWJiY2NkZGNjYF1aWFVTUU9OS0lHRkRCQT4+PTw7Ozo5ODg3NjQzMTAvLSwrKSgnJiUkIygpKywuLzAwMTIzNDU2Nzk6Ozw9QEJFR0lMT1JWWl5iZWhrb3N0dXZ2dnV0c3Fwbm1raWdmZGNiYWBgX15dXFtaWlpbW1xdXl5eX19gYWJiY2NkY2NhXlpXVVNRT05LSUdGREJBPj49PDw7Ojo5ODc2NTQyMS8uLSsqKSgnJiUkKSosLS4vMDExMjM0NTY4OTo7PD0+QUNFSEpNUVRYXGBkZ2pucnN0dXV1dHNycW9ubGpoZmVjY2JiYWBfXl1cW1pZWVpbXFxdXV1eXl9gYWFiY2NjYmFeWldVU1FQTktJR0ZEQ0E+Pj08PDs7Ojk4ODc1NDMxMC8tLCspKCcmJSQpKiwtLi8wMTEyMzQ1Nzg5Ojs7PT5AQkRGSUxPUlZbX2NmaW1wcnN0dHRzcnFwbm1raWdlZGNiYmJhYF9eXVxbWVlZWVpbW1xcXF1dXl9fYGFiY2JiYF1aV1VTUVBOTElHRkRDQUA+PT08PDs6OTk4NzY1MzIxLy4tKyopKCcmJSkrLC0vLzAxMjM0NTY3ODk6Ojs8PT5BQ0ZIS05RVVldYWVobG9wcnNzc3JxcG9ubGppZ2VjYmJiYWFgX15cW1pZWVhZWVpaWltbXFxdXV5fYGFiYmFgXVpXVFNRUE5MSUhGRUNCQD4+PT08Ozs6OTg3NjU0MjEwLy0sKyooJyYlKissLi8wMDEyMzQ1Njc4OTo7Ozw9PkFDRUhLTlFUV1tfY2dqbm9wcXJxcXBvbm1ramhnZWNiYWFhYF9fXVxbWllYWFhYWVlZWVpaW1tcXV5fYGBhYF9dWVZUUlFPTUxKSEZFREJBQD4+Pj08Ozs6OTg3NTQzMjAvLi0sKikoJyYqKy0uLzAwMTIzNDU2Nzg5Ojs8PD0+QUNFSEtNUFNWWl5iZmlsbW9vcHBvb25tbGtpaGdlY2JhYGBgX15cW1pZWFhYWFhYV1dXWFlZWltcXV1eX19fXlxZVlNRUE9NTEpJR0VEQ0JBQEA+Pj08PDs6ODc2NTMyMTAvLiwrKikoJyosLS4vMDEyMzQ1Njc4OTo6Ozw9Pj5BQ0VIS05QU1ZZXWFkaGpsbW1ubm1tbGtqaWhnZmVjYWBgX19eXVtaWVhYWFdXV1dWVlZWV1hZWlpbXF1eXl1cW1hVUlFPTk1MSklIRkVEQ0JBQUA+Pj08PDo5ODc1NDMyMC8uLSsqKSgnKywtLi8wMTIzNDU2Nzg5Ojs7PD0+QEJERkhLTlBSVVhcX2NmaWpqa2xsa2tqaWhnZ2ZlZGJgX19eXV1bWllYV1dXV1dXVlVVVVVWV1hYWVpaW1xcW1taWFRSUE9OTUtKSUhHRkVEQ0JBQUA+Pj08Ozo5NzY1MzIxMC4tLCopKScrLC0vMDAxMjM0NTY3ODk6Ozw8PT5BQkRGSEtOUFJVWFteYWRnaGhpampqaWhnZmVlZGNiYV9eXV1cW1pZV1dXV1dXVlZVVVRTVFVWV1dYWFhZWVpaWVhWU1FQTk1MS0pJSUhHRkVDQ0JBQUA+Pj08Ozo4NzU0MzEwLy0sKyopKCssLS8wMTEyMzQ1Njc4OTo7PD0+PkFDRUZIS05QUlVXWl1gY2VmZmdoaGhnZmVkZGNjYmFfXl1cW1pZWFdWVlZWVlZWVVRTU1JTVFVWVlZWVldXV1dWVVRSUU9OTUxLSklJSEhGRURDQ0JBQUA+Pj08Ozk4NjUzMjEvLi0rKyopKywtLzAxMTIzNDU2Nzg5Ojs8PT5AQkNFR0lLTlBSVVdaXF9iZGRlZWZmZmVkY2NiYmFgX15cW1pZWFdWVlVVVVVVVVRUU1JSUVJTVFRVVVRUVFRUVFRTUlFQT05NTEtKSUlISEdGRUREQ0JBQUA+Pj08Ojk3NTQzMTAuLSwsKyoqLC0uMDEyMjM0Njc4ODk6Ozw9PkFCREVHSUtOUFJUV1lbXmBiY2NkZGRkZGNiYmFhYF5dXFtaWVhXVlVUVFRUVFNTU1JRUVFRUVJSU1NTU1NSUlJSUVFQT05OTUxLS0pJSUhISEdGRUREQ0JBQUA+Pj07Ojg2NTMyMC8uLSwsKyorLS4vMTIzNDU2Nzg4OTo7PD4+QUNERkdJS01PUVRWWFpcX2FhYWJiY2NiYWFhYF9eXVxbWllYVlVUU1NSUlJSUlJRUVBQUFBQUVFRUlJRUVFRUFBPT05OTU1MTEtKSklJSEhIR0dHRkRDQ0JCQUA+Pjw7OTc2NDIxMC8uLS0sKissLi8wMjM0NTY3ODk6Ojw9PkBCQ0RGSElLTU9RU1VXWVtdX2BgYGFhYWBgX19fXl1cW1pZWFZVVFNSUlFRUVFRUFBQT09PT09PUFBQUFBQUE9PTk5NTUxMTEtLSkpJSUlISEhISEhHRkREQ0JCQUA+PTw6ODY1MzIxMC8uLi0qKywuLzEyNDU2Nzg4OTo7PD0+QUJDRUZISkxNT1BTVVZYWlxeXl5fX19fX15eXV1cW1paWVhWVVRTUlFQUFBQUE9PT09PT05OTk5PT09PT09PTk5NTUxLS0tKSkpKSUlJSUhISEhISEhHRkREQ0JCQUA+PTs5NzY0MzIxMDAvLiorLS4vMTM0NTY3ODk6Ozw9PkBBQkNFRkhKTE1OUFJUVlhZW1xdXV1dXl5dXVxcXFtaWllYVlVUU1JRUE9PTk5OTk5OTk5OTk1NTk5PT09OTk5NTUxMS0pKSklJSUlJSUlJSUlJSUlJSEhHRUREQ0NCQT49PDo4NzY0MzMyMTAvKywtLjAyMzU2Nzg5Ojs8PT4+QUFCQ0VGSEpLTU5QUlNVV1laW1tbW1tbW1taWlpZWVlYV1ZVU1JRUE9OTU1NTExMTE1NTU1NTExNTU5OTU1NTExMS0tKSUlJSEhISEhJSUlJSUlJSUlJSEdGRUREQ0NCQT48Ozk4NzY1NDMyMTAsLS4vMTI0NTc4OTo7PD0+QEFBQkNERUdISktMTk9RU1VWWFpaWlpaWVdXV1dWVlZWVlVUU1JRUE9OTUxLS0tKSkpLS0tMTEtLS0tMTExMS0tLSkpJSUlISEhHR0dHSElJSUlISEhJSUlIR0dGRUVEQ0JBPj08Ojk4NzY1NDMyMS0uLzAyMzU2ODk6Ozw9PkBBQUJCQ0RFR0lKS0xNT1FTVFZXWFlZWVlYVlNTU1JSUlJSUVFQT05NTEtLSklJSUlJSUlJSkpKSkpKSkpKSkpKSUlISEhHR0dHR0dHR0dISElISEhISElJSEhHR0ZGRUVEQ0JAPj07Ojk4NzY1NDMyLi8wMTM0Njc5Ojs8PT5AQUJCQ0NERUZHSUpLTE1PUFJUVVdYWFhYWVhWU09PTk5OTk5OTUxMS0tKSklISEhHR0dISEhISEhISEhJSUhISEhIR0dHR0ZGRkZGRkZHR0dHSEhHR0hISEhISEdHR0ZGRURDQkE+PTw7Ojk3NjU1MzIuMDEyNDU3ODk7PD0+QEFCQ0NDREVGR0hJSktMTU5QUlRVVldXWFhYWFZST0tLS0tLS0pKSklJSUhISEdHR0dHR0dHR0dHR0dHR0dHR0dHR0ZGRkZGRkZGRkZGRkZGR0dHR0dHR0hISEhIR0dHRkZFRENCQUA+PTw7OTg3NjU0My8wMjM1Njc5Ojs9Pj5BQkJDRERFRkdISUpKS0xNTlBSU1VWVldXWFhYVlJPS0hISEhISEhIR0dHR0dHR0ZGRkZGRkZGRkZGR0dHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSEhISEhHR0ZGRkVEQ0JBQT4+PTs6OTg3NjQzLzEyNDU3ODk6PD0+QEFCQ0RERUZHSElJSkpLTE1OUFJTVFVVVldXWFhWUk9LSEdHR0dGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dISEhISEhHRkZFRURDQkJBQD49PDs5ODc2NTMwMTI0NTc4Ojs8PT5AQUJDREVGR0hJSkpKS0tMTU9QUVNTVFVVVldYV1ZST0tJR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0hISEhISEdHRkVFRENDQkFAPj08Ozo5NzY1NDAxMzQ2Nzk6Ozw9PkFCQ0NERUZISUpKSktLTE1OT1BRUlNTVFVWV1dXVVJPS0lHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSEhISUhIR0dGRkVEQ0NCQUE+Pj07Ojk4NzU0MDIzNDY3OTo7PD4+QUJDREVGR0hJSkpLS0xNTU5OT1BRUlJTVFZWV1dVUk9LSUdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dISEhJSUhHR0ZGRURDQ0JCQUA+PTw7OTg3NjQwMjM0Njg5Ozw9PkBBQ0RFRUZHSEpKS0tMTE1OTk5PUFFRUlNUVVZXVlRSTktIR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0hISElISEdHRkZFRERDQkJBQD49PDs6OTc2NTEyMzU2ODo7PD0+QUJDREVGR0hJSkpLS0xNTU5OTk9QUVFSU1RVVlZWVFFOS0hHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSEhISEhIR0dGRkVERENDQkFBPj08Ozo5ODY1MTIzNTY4Ojs9Pj5BQkRFRkdISUpKSktMTU1OTk5OT1BQUVJTVFVWVlVTUU5LSEdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSEhISEdHRkZGRUREQ0NCQkE+Pjw7Ojk4NzYxMjQ1Nzg6PD0+QEFDREVGR0hJSkpLS0xNTU5OTk9PUFBRUlNVVVZWVVNQTUpIR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dHR0dHR0dGRkVFRERDQ0JCQT4+PDs6OTg3NjEyNDU3OTo8PT5AQUNERUdISUpKSktLTE1NTk5OT09PUFFSVFVWVlZVU1BNSkhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dHR0dHRkZGRUVERENDQkJBPj49Ozo5ODc2MTI0NTc5Ojw9PkFCQ0RGR0hJSkpKS0tMTE1NTk9PT09QUVNUVVZWVlVTUE1KSEZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUREQ0NCQUE+Pj08Ozk4NzYxMzQ2Nzk7PD0+QUJDREZHSElJSkpLS0xMTU1OTk9PUFFSU1RWVlZWVVNQTUpIRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUVGRkZGRkZFRERDQkJBQT4+PTw7Ojk3NjIzNDY4OTs8PT5BQkNERkdISElJSktLTExNTU5PT09QUVJTVVZWVlZVUk9MSkhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRUVGRkZGRkZFRENCQkFAPj49PDs6OTc2MjM1Njg5Ozw9PkFCQ0RFRkdISUlKS0tMTExNTk9PUFFSU1RVVlZWVVRST0xKSEZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRUZGRkZGRkVEQ0JBQUA+Pj08Ozo4NzUyNDU2ODk6PD0+QUJDREVGR0hJSUpLS0xMTU1OT1BRUlJTVFVVVlVVU1FPTEpIRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHRkZGRkZGRkZGRURDQkFBQD4+PTw6OTg2NTM0NTY4OTo7PT5BQkNERUZHSUlKSktMTE1NTk9QUVJSU1NUVFVVVVRTUU5MSkhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHSEhHR0ZGRkZGRkZFRENCQUFAPj48Ozo4NzU0MzQ1Njc5Ojs9PkFCQ0RFRkhJSkpLTExNTU5OT1FSUlNTU1NTVFRUU1NRTkxKSEZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0hISEhHR0dHR0dGRkVEQ0JBQD4+PTw7OTg2NTMzNDU2Nzg6Oz0+QUJDREVHSElKS0tMTU1NTk9QUVJSU1JSUlNTU1NTUlFPTEpIRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHSEhJSUhHR0dHR0dGRkRDQkFAPj49PDo5NzY0MzIzNTY3ODk7PT5BQkNERkdISUpLTExNTU1OT1BRUlJSUlJSUlJSUlJSUU5MSkhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdISElJSEhIR0dHR0dGRUNCQUA+Pj07Ojg2NTQyMjM0NTc4OTs9PkFCQ0VGSElKSktMTE1NTU5OUFFRUVFRUVFSUlJSUlJRTkxKSEZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dISUlJSEhIR0dHR0ZFQ0JBQD4+PDs5ODY1MzIxMzQ1Njg5Ozw+QUJDRUZISUpKS0xMTE1NTU5PUFFRUVFRUVFSUlJSUlFOTEpIRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0hISUlISEdHR0dHR0VEQkFAPj48Ozk3NjQzMTEyMzU2ODk7PD5BQkNFR0hJSkpLS0xMTExNTk9QUFBQUFBRUVFSUlJSUU5MSkhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSEhISEhIR0dHR0dGRURCQUE+Pjw6OTc1MzIxMDIzNDY3OTs8PkBCQ0VGSElKSkpLS0tMTExNTk9QUFBQUFBQUVFRUlFQTkxKSEZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dISEhISEdHR0dHR0ZFREJBQT49PDo4NjUzMjAwMTM0Njc5Ozw+QEJDREZHSElKSktLS0tMTE1OTk9PT09PT1BQUFBRUVBOTElIRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0hISEhIR0dGRkZGRURDQkFBPj08Ojg2NDMxMDAxMzQ2Nzk7PD5AQUJERUZISUlKSktLS0xMTU1OTk5OTk5OT09PUFBQT01LSUhGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHSElJSEhHR0ZGRkZFRENCQUA+PTs5NzU0MjEvMDEzNDY3OTo8PT5BQkNERkdISUpLS0tLTExMTU1NTU1NTU1OTk5PT09OTUtJR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0hISUlISEdGRkZGRURDQ0JBQD48Ozk3NTMyMS8wMjM0Njc5Ojw9PkFCQ0RFRkhJSktLTExMTExMTExMTExMTE1NTk5PT05MS0lHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHSEhJSUhHR0ZGRkVFRENCQUE+PTw6ODY1MzEwLzEyMzQ2Nzg6Oz0+QEFCQ0VGR0lKS0xMTExMTExMTExMS0tLTExNTk9PTkxLSUdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHSEhISEdGRkZGRURDQkJBQD49Ozk4NjQyMTAuMTIzNDU3ODo7PD0+QUJDREVHSUpLS0tLS0tLS0xMTEtLS0tLTE1OT09OTUtJR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dISEhHR0ZGRkVERENCQUA+PTw6OTc1MzIwLy4xMjM0NTY4OTo8PT4+QUJDREZISUpLS0tLS0tLS0tLS0pKSktLTE1PT05NS0lHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dISEdHRkZFRERDQkJBQD48Ozo4NjQyMS8uLTAxMjM0Njc5Ojs8PT5AQUJDRUdISUpKS0tLS0pKS0pKSkpKSktMTU9PTkxLSUdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0dHR0dGRUREQ0JCQUA+PTw6OTc1MzEwLi0sMDEyMzQ1Nzg5Ojs8PT5AQUNERkdJSUpKSkpKSkpKSkpKSkpKS0xNTk9OTEtJR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHR0dHR0ZFRENCQkFBQD49Ozo4NjQyMC8tLCsvMDEyMzQ2Nzg5Ojs8Pj5BQkRFRkdJSUpKSkpKSkpKSkpKSkpLS0xNTk1MSklHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dHR0dHRkVEQ0JCQUA+PTw6OTc1MzEvLiwrKi4vMDIzNDU2ODk6Ozw9PkFCQ0RFRkdISUpKSkpKSkpKSkpKSktLTE1NTEtKSUdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0dHR0dGRENCQkFAPj08Ozk4NjQyMC4tKyopLS4wMTIzNDY3ODk6Ozw+QEFDREVFRkdISUlJSUlJSkpKSkpKS0tLTExLSklIR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dHR0dHRkVEQ0JBQT4+PDs6ODc1MzEvLSwqKSgsLi8wMTI0NTY3ODk6PD0+QUJDRERFRkdISElJSUlKSkpKSkpLS0tLS0pJSUhHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHR0dHR0dGRENCQkFAPj07Ojk3NjQyMC4tKyooJystLi8xMjM0NTY3ODk7PD5AQUJDQ0RFRkdHSEhJSUlKSkpKSkpKSkpKSklIR0dGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0dHRkVEQ0JBQD49Ozo5NzY0MzEvLiwrKScmKywtLzAxMjMzNDY3ODo7PT5AQUJCQ0RFRUZHR0hJSUlJSkpKSkpKSkpJSUhHR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkdHR0ZFRENCQUE+PTw6OTc2NTMyMC8tLCooJyYqKywuLzAxMjM0NTY3OTo7PT4+QUFCQ0NERUZGR0dISUlJSUlJSUlJSUlISEdGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGR0dGRURDQkFBPj08Ojk3NjUzMjEvLiwrKSgmJSkqKy0uLzAxMjM0NTY4OTo7PD0+QEFCQkNERUVGRkZHR0hISEhISEhISEhIR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZHRkZFRENCQT49PDo5NzY1MzIxMC4tLCopJyYkKSorLC0uLzAxMjM0NTc4OTo7PD0+PkBBQkNERERFRUVGRkdHR0hISEhISEdHRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRURDQkFAPjw7OTc2NTMyMTAvLSwrKignJSQoKSorLS4vMDAxMjM0NTY3OTo7PD09PkBBQkJDQ0NERERFRUZGRkdHSEhIR0dGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVEQ0JBQD49Ozo4NjU0MjEwLy4sKyopKCYlIygpKissLS4vMDAxMjM0NTY3OTo6Ozw9Pj5BQUJCQkJDQ0RERUVFRUZHR0dHR0ZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVFRUVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFRENCQUA+PTw6OTc1NDIxMC8uLSsqKSgnJiQjKCkqKywtLi4vMDAxMjM0NTY3ODk6Ozw8PT4+QEFBQUJCQ0NDRERERUZGR0dGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRUVFRUVGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRURDQkE+Pj08Ojk3NjQzMTAvLi0sKikoJyYlJCMnKCkqKywtLi4vMDEyMjM0NTY3ODk6Ojs8PT0+Pj5AQUFBQkJDQ0RERUVGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRERERUZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVEQ0JBPj49Ozo5ODY0MzEwLy4tLCspKCgnJSQjIicoKSoqKywtLi4vMDEyMzM0NTY3ODk5Ojs7PDw9Pj4+QEBBQUJCQ0NEREVFRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkVERERFRkZGRkZGRkZGRkZGRkVFRUVFRUVFRUVFRURDQT4+PDs6OTg2NTMxMC8uLSwrKSgnJiYkIyIiJicoKSorLCwtLi8vMDEyMzM0NTY3ODg5Ojo6Ozw8PT0+Pj5AQUFCQkNEREVFRUVGRkZGRkZGRkZGRkZGRkZGRkZGRkZFRENDQ0RGRkdGRkZGRkZGRkVFRUVFRERERERERERDQz4+Pjw7Ojk4NjUzMjAvLi0sKyooJyYlJCMiIiIlJigpKSorLC0tLi8wMDEyMzM0NTY3Nzg4OTk6Ojs8PDw8PT4+QEFCQkNERERERUVFRUVGRkZGRkZGRkZGRkZGRkZGRkVEQ0NDREVGRkZGRkZGRkZFRUREREREQ0NDQ0JCPj4+Pj48Ozo5ODY1MzIxLy4tLCsqKCcmJSQjIiIiIiUmJygpKissLC0tLi8wMDEyMzM0NTY2Nzc4ODk5Ojo7Ozs7PD0+QEBBQkJCQ0NERERERUVFRUZGRkZGRkVFRUZGRkZGRUNCQkJDREVFRUVFRUVFRUREQ0NDQkJCQkE+Pj4+Pj49PTs5ODc2NTQyMS8uLSwrKiknJiUkIyIiIiIiJCUmKCkqKissLC0tLi8vMDEyMzM0NDU2Njc3Nzg4OTk5Ojo7PD09Pj5AQUFBQkJDQ0NDRERERUVFRUVFRERERUVFRkZFQ0JCQkNEREREREREREREQ0NCQkFBQUA+Pj09PDw7Ozo6OTg3NjUzMjEwLi0sKyopKCYlJCMiIiIiIiIjJSYnKCkqKyssLCwtLi4vMDEyMjMzNDQ1NTY2Njc3ODg5OTo6Ozw8PT0+PkBBQUJCQkNDQ0RERERERERDQ0NDRERFRURCQUFBQkJDQ0NDQ0NDQ0JCQUFAQD4+PTw8Ozo6OTk4ODc3NjU0MzIxMC8tLCsrKiknJiQjIiIiIiIiIiMkJSYnKCkqKisrKywtLi8vMDExMjIzMzQ0NTU1NjY3Nzc4ODk6Ojs7PD09Pj5AQUFBQkJCQ0NDQ0NDQ0JCQkJDQ0REQ0JBQUFBQkJCQkJCQkJBQUFAPj49PTw7Ojo5ODg4Nzc2NjU0MzIxMTAvLSwrKiopKCYlIyIiIiIiIiIiIiIkJSYnKCkpKiorKywtLi8vMDAxMTIyMzM0NDQ1NTY2Njc3ODg5OTo6Ozw9Pj4+QEFBQUJCQkJCQkJCQUFBQUFCQkJCQUBAQEBBQUFAQEBAQEA+Pj49PDs7Ojk4ODc3NjY1NTQ0MzIyMTAvLi0sKyopKSgnJiQjIiIiIiIiIiIiIiIjJSYnKCgpKSoqKywtLi4vLzAwMTEyMjMzNDQ1NTU1NjY2Nzc4ODk5Ojs8PT4+PkBAQUFBQUFBQUBAQEBAQEFBQUFAQEBAQEA+Pj4+Pj4+Pj08PDs6Ojk4Nzc2NjU0NDMzMjIxMDAvLi0tLCsqKSgoJyYlIyIiIiIiIiIiIiIiIiIjJSYnJygoKSoqKywtLS4uLy8wMDExMjMzNDQ0NDU1NTU2NjY3Nzg5Ojs8PD09Pj4+Pj4+Pj4+Pj09Pj4+Pj5AQEBAQD4+Pj09PTw8PDw8Ozo6OTg4NzY2NTQ0MzMyMTEwMC8vLi0tLCsrKikoJyYmJSMiIiIiIiIiIiIiIiIiIiMkJSYmJygoKSkqKywsLS4uLi8vMDAxMjIzMzQ0NDQ0NDU1NTY2Nzg4OTo7PDw8PT09PT09PDw8PDw8PD09PT4+Pj4+Pj09PDw7Ozs7Ojo5ODg3NjY1NTQzMzIyMTAvLy8uLi0sLCsqKikoJyYmJSQjIiIiIiIiIiIiIiIiIiIiIiMkJSUmJycoKSkqKissLS0uLi4vLzAxMTIyMzMzNDQ0NDQ0NTU2Njc4OTo6Ozs7Ozs7Ozs7Ozs7Ozs7PDw8PDw9PT09PDs7Ojo6OTk5ODc3NjU0NDMzMjIxMTAvLi4tLSwsKysqKSkoJycmJSQjIyIiIiIiIiIiIiIiIiIiIiIiIiMkJCUmJicoKCkpKissLC0tLS4vLzAwMTEyMjMzMzMzMzM0NDU1Njc4ODk5OTo6Ojo6Ojo6Ojo6Ojo6Ozs7Ozs7Ozs7Ojo5OTg4ODc3NjU0MzMyMjExMDAvLi4tLCwrKyoqKSgoJyYlJSQjIyIiIiIiIiIiIiIiIiIiIiIiIiIiIiMjJCUlJicnKCgpKisrLCwtLS4uLy8wMDEyMjIyMjIyMjMzNDQ1NTY3Nzg4ODg5OTk5OTk5OTk5OTk5OTk6Ojo6Ojk5ODg3Nzc2NjU1NDMyMTEwLy8vLi4tLCsrKiopKSgnJiYlJCMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCQlJiYnJygpKiorKywsLS0uLi8vMDExMjIyMjIyMjIzMzQ0NTY2Njc3Nzc4ODg4ODg4ODg4ODg4ODg4ODg4ODc3NzY2NTU1NDMzMjEwLy4uLS0tLCsrKikpKCcnJiUkIyMiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjIyQlJSYmJygpKSoqKyssLC0tLi8vMDExMTExMTExMTIyMzM0NDU1NTY2Njc3Nzc3NjY2Njc3NzY2NjY2NjY2NjU1NTQ0MzMzMjEwMC8uLSwsKysrKikpKCcmJiUkIyIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyQkJSUmJycoKSkpKiorLCwtLi4vMDAxMTAwMDAxMTIyMzMzNDQ0NTU1NTY2NjU1NTU1NTU1NTU0NTU0NDQ0NDQzMzIyMTExMC8uLSwsKyoqKiopKCcnJiUkIyIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMkJCUlJicnKCgpKSorKywtLS4vMDAwMDAvMDAwMTEyMjMzMzM0NDQ0NDQ0NDQ0NDQ0NDQzMzMzMzMyMjIyMjIxMTAwLy8uLi0sKyoqKSkpKSgnJiUkJCIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMjJCQlJSYmJygoKSoqKywsLS4vLy8vLy8vLzAwMTExMjIyMjMzMzMzMzMzMzIyMjIyMjExMTExMTEwMDAwMC8vLi4uLS0sKyoqKSkoKCgoJyYlJCMiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyQkJSUmJygoKSoqKywsLS4uLi4uLi4vLy8wMDExMTExMTIyMjIyMjExMTExMDAwMC8vLy8vLy8uLi4uLi0tLCwsKyoqKSkoKCcnJycmJSQjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiMjJCUmJygoKSkqKyssLS0tLS0tLS4uLi8vMDAwMDAwMDExMTEwMDAvLy8vLi4uLS0tLS0tLS0tLCwsLCsrKioqKSgoJycnJycmJiUkIyIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCUmJicoKCkqKissLCwsLCwsLC0tLS4uLy8vLy8vLzAwLy8vLi4tLS0tLCwsLCwsKysrKysrKysqKiopKSgoJycmJiYmJiUlJCMiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjJCQlJiYnKCkpKisrKysrKysrKywsLS0uLi4uLi4uLi4uLi0tLCsrKysrKioqKioqKSkpKSkpKSkpKCgnJyYmJSUlJCQkJCMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyQlJSYnJygpKioqKioqKioqKisrLCwtLS0tLS0tLS0tLCsrKioqKikpKSkpKCgoKCgoKCgoKCgnJiYlJSQkJCMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg==";
var COSTA_MASK_B64 = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEAAAABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgIDAwMDAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgMDAwMDAwIDAwMDAwMDAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwIBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwIDAwMCAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQMCAgICAwMDAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQMDAwMDAwMDAwMDAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQIDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAwMDAwMDAwQEBAQEBAICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwICAwMDAwMDAwMDAwMDAgICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMDAwMEBAQEBAQEBAQEBAQCAgICAgICAgICAwMDAwMDAwMDAwICAgICAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAwMDAwMEBAQEBAQEBAQEBAQEBAQEBAICAgICAgMDAwMDAwMDAwICAgICAgIDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQMDAwMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEAgIDAwMDAwMDAwICAgICAgICAgIDAwMDAwMDAgIDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwMDAwMCAgICAgICAgICAgICAgMDAwMCAgMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwMDAgICAgICAgICBAQEBAQCAgMDAgICAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwMCAgICAgICAgQEBAQEBAQEBAQDAgMDAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEDAwMDAwMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwICAgICAgICBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMCAgICAgICAgQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAwMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDAwICAgICAgICBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAgICAgICAgIEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMCAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAgICAgICAgQEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQMDAwMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMCAgICAgICAgQEBAQEBAQEBAQEBAQEBAMDAwMDAwMDAwEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgIDAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDAwMCAgICAgICBAQEBAQEBAQEBAQEBAQEBAMDAwMDAwMCAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwICAgICAgMDAwMEBAQEBAQEBAQEBAQEAwMDAwMDAgIBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwICAgICAwMDAwMDBAQEBAQEBAQEBAMDAwMDAwMCAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQICAgICBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDAwMDAwICAwMDAgIDAwMDAwQEBAQEBAQEAwMDAwMDAwICAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAgICAgIEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwICAgIDAwMDAwQEBAQEBAQDAwMDAwMCAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQECAgICAgQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwICAgMDAwMDAwMEBAQEBAMDAwMDAgICAgICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQICAgICAgQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAgICAwMDAwMDAwMEBAMDAwMDAwMCAgICAgICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAgIDAwMDAwMDAwMDAwMDAwMDAwICAgICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgIEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgICAgIEBAQEBAQEBAQEBAQEBAQEBAQEBAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgICAgQEBAQEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgICAgICBAQEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAwICAgICAgICAgICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAgICBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQECAgICAgICAgICBAQEBAQEBAQEBAQEBAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAgIDAwMDAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAgICAgMEBAQEBAQEBAQEAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgICAgIDAwMDAwMDAwMDAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQECAgICAgICAgICAwMDAwMDBAQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwIBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgIDAwMDAwMCAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQECAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMCAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAgICAgICAgICAgICAgICAgICAgIFBQUFBQICAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgUFBQUFAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMCAgIBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAgICAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAgICBgYGBgYGAgYGBgYGBgICAgIFBQUFBQICAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMCAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMCAgIGBgYGBgYCBgYGBgYGAgICAgUFBQUFAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAgICAgIBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwICAgYGBgYGBgIGBgYGBgYCAgICBQUFBQUCAggICAgICAgCAggICAgICAgCAgMDAwMDAwMDAgICAgICAgICAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAgICBgYGBgYGAgYGBgYGBgICAgIFBQUFBQICCAgICAgICAICCAgICAgICAICAwICAgICAgICAgICAgICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMCAgIGBgYGBgYCBgYGBgYGAgICAgUFBQUFAgIICAgICAgIAgIICAgICAgIAgICAgICAgICAgICAgICAgICAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwICAgYGBgYGBgIGBgYGBgYCAgICBQUFBQUCAggICAgICAgCAggICAgICAgCAgICAgICAgMDAwICAgICAgICAgIBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAgICBgYGBgYGAgYGBgYGBgICAgIFBQUFBQICCAgICAgICAICCAgICAgICAICAgICAgIDAwMDAwMCAgMCAgICAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMCAgIGBgYGBgYCBgYGBgYGAgICAgUFBQUFAgIICAgICAgIAgIICAgICAgIAgICAgICAwMDAwMDAwMDAwMCAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwICAgYGBgYGBgIGBgYGBgYCAgICBQUFBQUCAggICAgICAgCAggICAgICAgCAgICAgIDAwMDAwMDAwMDAwMDAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAgICBgYGBgYGAgYGBgYGBgICAgIFBQUFBQICAgICAgICAgICAgICAgICAgICAwMCAwMDAwMDAwMDAwMDAwMDAgEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgUFBQUFAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAgICAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMDAwMBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEDAwMCAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAgUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUCAwMDAwMDAwMDAwMDAwMDAwMDAwEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQMDAwICAgICAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMCBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQIDAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAwMDAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwIFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAgMDAwMDAwMDAwMDAwMDAwMDAwMBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAwICAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAgICAgICAgICAgICAgICAgICAgIFBQUFBQICBgYGBgYGAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgUFBQUFAgIGBgYGBgYCAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAwMDAwICAgICAgICAgICAgICAgICAgMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgYGBgYGBgICAgcHBwcHBwcCAgMDAwMDAwMDAwMDAwMDAwMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQMDAwMDAwICAgICAgICAgICAgICAgICAwMDAwMDAwMDAgICAgICAgICAgICAgICAgICAgIFBQUFBQICBgYGBgYGAgICBwcHBwcHBwICAwMDAwMDAwMDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAwMDAwMDAwICAgICAgICAgICAgICAgIDAwMDAwMDAwMCAgIICAgICAgICAgCAggICAgIAgUFBQUFAgIGBgYGBgYCAgIHBwcHBwcHAgIDAwMDAwMDAwMDAwMDAwIDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAwMDAwMDAwICAgICAgICAgICAgICAgMDAwMDAwMDAwICAggICAgICAgICAICCAgICAgCBQUFBQUCAgYGBgYGBgICAgcHBwcHBwcCAgMDAwMDAwMDAwMDAwMCAgIBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEDAwMDAwMDAgICAgICAgICAgICAgIDAwMDAwMDAwMDAgICCAgICAgICAgIAgIICAgICAIFBQUFBQICAgICAgICAgICBwcHBwcHBwICAwMDAwMDAwMDAwMDAwICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMDAgICAgICAgICAgICAgMDAwMDAwMDAwMCAgIICAgICAgICAgCAggICAgIAgUFBQUFAgIHBwcHBwcHAgIHBwcHBwcHAgIDAwMDAwMDAwMDAwMDAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEDAwMDAwMDAgICAgICAgICAgICAwMDAwMDAwMDAwICAggICAgICAgICAICCAgICAgCBQUFBQUCAgcHBwcHBwcCAgcHBwcHBwcCAgMDAwMDAwMDAwMDAwMCAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQIDAwMDAwMCAgICAgICAgICAgIDAwMDAwMDAwMDAgICCAgICAgICAgIAgIICAgICAIFBQUFBQICBwcHBwcHBwICBwcHBwcHBwICAwMDAwMDAwMDAwMDAwEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQMDAwMDAwMCAgICAgICAgICAwMDAwMDAwMDAwMCAgIICAgICAgICAgCAggICAgIAgUFBQUFAgIHBwcHBwcHAgIHBwcHBwcHAgIDAwMDAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQIDAwMDAwMCAgICAgICAgMDAwMDAwMDAwMDAwICAggICAgICAgICAICCAgICAgCBQUFBQUCAgcHBwcHBwcCAgcHBwcHBwcCAgMDAwMDAwMDAwMDAwEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgICCAgICAgICAgIAgIICAgICAIFBQUFBQICBwcHBwcHBwICBwcHBwcHBwICAwMDAwMDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgUFBQUFAgIHBwcHBwcHAgIHBwcHBwcHAgIDAwMDAwMDAwMDAwEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgcHBwcHBwcCAgcHBwcHBwcCAgMDAwMDAwMDAwMBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQMDAwMDAwMDAwMDAwMDAwMDAwMDAgICAgICAgICAgICAgICAgICAgIFBQUFBQICAgICAgICAgICAgICAgICAgICAgIDAwMDAwMDAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQECAwMDAwMDAwMDAwMDAwMDAwMCAgICAgICAgICAgICAgICAgICAgUFBQUFAgICAgICAgICAgICAgICAgICAgICAgICAwMDAwEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQMDAgICAgMDAwMDAwMDAwICAgICAgICAgICAgICAgICAgICBQUFBQUCAgICAgICAgICAgICAgICAgICAgICAgIDAwMBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAwMDAwMDAwMDAwMDAwICAgICAgIDAwMDAwMDAwMDBQUFAwMDAwMDAgICAgICAgICAgICAgICAgICAgIBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQECAwMDAwMDAwMDAwMDAwICAgICAgMDAwMDAwMDAwMFBQUDAwMDAwMDAgICAgICAgICAgICAgICAgEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQECAwMDAwMDAwMDAwMDAgICAgICAwMDAwICAwMDAwUFBQMDAwMDAwMDAgICAgICAgICAgICAgEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQMDAwMDAwMDAwMDAgICAgIDAwMCAgIDAwMDBQUFAwMDAwMDAwMDAgICAgICAgEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAwMDAwMDAwMDAgICAgICAgICAgIDAwMFBQUDAwMDAwMDAwMDAwICAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQIDAwMDAwMDAwMCAgICAgICAwMDAwUFBQMDAwMDAwMDAwMDAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQMDAwMDAwMDAwMDAwMDAwMDBQUFAwMDAwMDAwMCAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAgMDAgICAgMDAwMDAwMFBQUBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUFBQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBQUFAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEFBQUBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQUFBQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";
var COSTA_PLAN = { "muro": { "y": [71, 74], "celulas": [[-15, -1], [-14, -1], [-13, -1], [-12, -1], [-11, -1], [-10, -1], [-9, -1], [-8, -1], [-7, -1], [-6, -1], [-5, -1], [-4, -1], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [10, -1], [11, -1], [12, -1], [13, -1], [14, -1], [15, -1], [16, -1], [17, -1], [18, -1], [19, -1], [20, -1], [21, -1], [22, -1], [23, -1], [24, -1], [25, -1], [26, -1], [27, -1], [28, -1], [29, -1], [-15, 0], [29, 0], [-15, 1], [29, 1], [-15, 2], [29, 2], [-15, 3], [29, 3], [-15, 4], [29, 4], [-15, 5], [29, 5], [-15, 6], [29, 6], [-15, 7], [29, 7], [-15, 8], [29, 8], [-15, 9], [29, 9], [-15, 10], [29, 10], [-15, 11], [29, 11], [-15, 12], [29, 12], [-15, 13], [29, 13], [-15, 14], [29, 14], [-15, 15], [29, 15], [-15, 16], [29, 16], [-15, 17], [29, 17], [-15, 18], [29, 18], [-15, 19], [29, 19], [-15, 20], [29, 20], [-15, 21], [29, 21], [-15, 22], [29, 22], [-15, 23], [29, 23], [-15, 24], [29, 24], [-15, 25], [29, 25], [-15, 26], [29, 26], [-15, 27], [29, 27], [-15, 28], [29, 28], [-15, 29], [29, 29], [-15, 30], [29, 30], [-15, 31], [29, 31], [-15, 32], [29, 32], [-15, 33], [29, 33], [-15, 34], [29, 34], [-15, 35], [-14, 35], [-13, 35], [-12, 35], [-11, 35], [-10, 35], [-9, 35], [-8, 35], [-7, 35], [-6, 35], [-5, 35], [-4, 35], [-3, 35], [-2, 35], [-1, 35], [0, 35], [1, 35], [2, 35], [3, 35], [4, 35], [10, 35], [11, 35], [12, 35], [13, 35], [14, 35], [15, 35], [16, 35], [17, 35], [18, 35], [19, 35], [20, 35], [21, 35], [22, 35], [23, 35], [24, 35], [25, 35], [26, 35], [27, 35], [28, 35], [29, 35]] }, "portoes": [{ "nome": "Port\xE3o norte", "x": [5, 9], "z": -1 }, { "nome": "Port\xE3o da praia", "x": [5, 9], "z": 35 }], "cercas": { "yBase": 71, "celulas": [[12, 25], [13, 25], [14, 25], [16, 25], [17, 25], [18, 25], [12, 26], [18, 26], [12, 27], [18, 27], [12, 28], [18, 28], [12, 29], [18, 29], [12, 30], [18, 30], [12, 31], [18, 31], [12, 32], [13, 32], [14, 32], [15, 32], [16, 32], [17, 32], [18, 32], [21, 20], [22, 20], [23, 20], [25, 20], [26, 20], [27, 20], [21, 21], [27, 21], [21, 22], [27, 22], [21, 23], [27, 23], [21, 24], [27, 24], [21, 25], [27, 25], [21, 26], [27, 26], [21, 27], [27, 27], [21, 28], [27, 28], [21, 29], [27, 29], [21, 30], [27, 30], [21, 31], [27, 31], [21, 32], [22, 32], [23, 32], [24, 32], [25, 32], [26, 32], [27, 32]] }, "cercados": [{ "nome": "Cercado A", "caixa": [12, 25, 18, 32], "porteira": [15, 25] }, { "nome": "Cercado B", "caixa": [21, 20, 27, 32], "porteira": [24, 20] }], "talhoes": [{ "nome": "Talh\xE3o 1", "caixa": [-12, 3, -7, 12] }, { "nome": "Talh\xE3o 2", "caixa": [-5, 3, 0, 12] }, { "nome": "Talh\xE3o 3", "caixa": [12, 18, 17, 23] }], "bases": [{ "nome": "Casa 1", "caixa": [-12, 22, -4, 30] }, { "nome": "Casa 2", "caixa": [-1, 22, 3, 30] }, { "nome": "Casa 3", "caixa": [12, 5, 18, 11] }, { "nome": "Celeiro", "caixa": [21, 5, 27, 11] }], "arvores": [[35, 13], [39, 22], [-22, -43], [-24, 2], [-20, 37], [6, -42], [-36, -29], [6, -9], [32, -4], [1, -41], [4, 37], [-17, 1], [13, -14], [31, 29], [-2, -8], [-11, -4], [24, -18], [-30, -44], [-24, 16], [30, 5], [46, 11], [14, -22], [12, -7], [16, 39], [41, -1], [23, -25], [-28, 5], [-2, 42], [-3, -22], [-13, -8], [5, -22], [36, -2], [34, 3], [24, -35], [-24, 31], [3, -48], [-2, -14], [17, -37], [12, -42], [-42, 26], [37, -10], [42, -10], [33, 22], [-16, 23], [40, 28], [-18, -7], [-4, -43], [28, -26], [-36, -34], [36, 31], [-5, -34], [-11, 40], [-15, -13], [40, 11], [18, -32], [-30, -39], [-36, 29], [29, -32], [-27, -11], [-34, -42], [-18, 14], [0, -36], [9, 42], [9, -25], [-48, 16], [-19, 27], [24, -30], [19, -14], [-26, -2], [-23, -6], [17, -42], [-23, 9], [9, -47], [32, -9], [31, 15], [4, -16], [-28, 34], [-32, 31], [-3, -49], [-6, -5], [-9, -11], [-4, 36], [-45, 20], [44, 15], [-18, 33], [-25, 26], [-21, 22], [-3, -29], [-15, 38], [17, -18], [43, 20], [-9, -18], [12, -37], [-20, -11], [17, -9], [12, 37], [3, 43], [36, 8], [38, 17], [14, -46], [39, 3], [10, -20], [34, 35], [-34, -25], [39, -6], [2, -6], [-28, -6], [-19, 6], [7, -4], [44, -6], [-28, 10], [1, -20], [8, -13], [48, 17], [-26, -41], [30, 0], [35, 26], [-7, 42], [-16, 10]], "soloY": 70 };

// src/titan/orvalis/mina.ts
var MINE = {
  /** Largura interna do túnel (X) e altura livre (blocos). */
  x0: 5,
  x1: 9,
  height: 4,
  /** Boca (primeiro Z do túnel, ao norte do portão) e fim da rampa; a antecâmara começa logo depois. */
  zMouth: -10,
  zRampEnd: -30,
  run: 2,
  /** O portal de pedra (dois blocos de profundidade). */
  portalZ: [-15, -14],
  /** Antecâmara: caixa e altura livre. */
  chamber: { x0: 2, x1: 12, z0: -41, z1: -31, height: 6 },
  /** Tochas de parede: de quanto em quanto Z, a partir de `torchFirst`, alternando os lados. */
  torchFirst: -16,
  torchEvery: 5,
  /** Trilha de terra batida do Portão norte (z = −1) até a boca. */
  trail: { x0: 6, x1: 8, z0: -9, z1: -2 },
  /** Folga em volta, em blocos, em que não há árvore nem gruta (ADR 0209). */
  clear: 4
};
function buildMine(groundY) {
  const { x0, x1, height, zMouth, zRampEnd, run, portalZ, chamber: ch } = MINE;
  const chamberFloor = groundY - Math.floor((zMouth - zRampEnd) / run);
  const floorAt = (z) => z <= zRampEnd ? chamberFloor : groundY - Math.floor((zMouth - z) / run);
  const inRamp = (x, z) => x >= x0 && x <= x1 && z >= zRampEnd && z <= zMouth;
  const inChamber = (x, z) => x >= ch.x0 && x <= ch.x1 && z >= ch.z0 && z <= ch.z1;
  const torches = [];
  for (let z = MINE.torchFirst, n = 0; z > zRampEnd; z -= MINE.torchEvery, n++) torches.push(n % 2 === 0 ? { x: x0, y: floorAt(z) + 2, z, id: wallTorchId(1) } : { x: x1, y: floorAt(z) + 2, z, id: wallTorchId(3) });
  for (const z of [-34, -38]) torches.push({ x: ch.x0, y: chamberFloor + 2, z, id: wallTorchId(1) }, { x: ch.x1, y: chamberFloor + 2, z, id: wallTorchId(3) });
  const torchAt = new Map(torches.map((t) => [`${t.x},${t.y},${t.z}`, t.id]));
  const carved = (x, y, z) => {
    if (inRamp(x, z)) {
      const f = floorAt(z);
      return y >= f && y < f + height;
    }
    return inChamber(x, z) && y >= chamberFloor && y < chamberFloor + ch.height;
  };
  return {
    floorAt,
    carved,
    torches,
    blockAt(x, y, z) {
      const t = torchAt.get(`${x},${y},${z}`);
      if (t) return t;
      if (carved(x, y, z)) return T.AIR;
      if (z >= portalZ[0] && z <= portalZ[1]) {
        const f = floorAt(z);
        if ((x === x0 - 1 || x === x1 + 1) && y >= f && y <= f + height) return T.STONE_BRICK;
        if (x >= x0 && x <= x1 && y === f + height) return T.STONE_BRICK;
      }
      if (y === chamberFloor - 1 && inChamber(x, z)) return T.STONE_SMOOTH;
      if (inRamp(x, z) && y === floorAt(z) - 1) return T.PATH;
      return 0;
    },
    inArea: (x, z, m = MINE.clear) => x >= Math.min(ch.x0, x0) - m && x <= Math.max(ch.x1, x1) + m && z >= ch.z0 - m && z <= zMouth + m,
    onTrail: (x, z) => x >= MINE.trail.x0 && x <= MINE.trail.x1 && z >= MINE.trail.z0 && z <= MINE.trail.z1
  };
}

// src/titan/orvalis/caverna.ts
var CAVE = {
  /** Elipse do salão (centro e raios) e a borda: a máscara vai de 1 (centro) a 0; só se escava acima de `edge`, e a altura chega cheia em `edge + soft`. */
  center: { x: 0, z: -22 },
  rx: 44,
  rz: 34,
  edge: 0.12,
  soft: 0.3,
  /** Piso: `floorBase ± floorAmp` (Y); altura livre: `heightBase + heightAmp × ruído`; mínimo para valer como salão. */
  floorBase: 5,
  floorAmp: 11,
  heightBase: 16,
  heightAmp: 10,
  minHeight: 4,
  /** Rocha mínima entre o teto e a superfície; só colunas com chão natural ≥ `minTop` depois de erodir `erode` blocos (nunca fura a costa). */
  roof: 8,
  minTop: 70,
  erode: 5,
  /** Nível dos lagos (a água ocupa o ar com Y ≤ `water`). */
  water: 2,
  /** Pilares: ruído de escala `scale`; onde passa de `threshold` (e a máscara de `minMask`), a coluna fica de pé. */
  pillar: { scale: 11, threshold: 0.55, minMask: 0.4 },
  /** A torre da escada: centro (célula), Y do piso da antecâmara (topo) e do salão (pé), subida por volta, raios interno e externo da rampa, parede da torre, altura livre e raio de calma em volta. */
  tower: { x: 7, z: -36, top: 67, foot: 10, pitch: 14, rIn: 3.5, rOut: 7, rWall: 9, height: 4, calm: 22 },
  /** Poças em platôs (aquífero, v120): onde o piso fica ≥ `minAbove` acima do nível dos lagos e o ruído de escala `scale` passa de `threshold`, o piso afunda `depth` blocos e a água sobe até 1 abaixo do piso de antes. */
  pool: { scale: 9, threshold: 0.72, minAbove: 3, depth: 2 },
  /** Espiral funda (v121, ADR 0250): a mesma escada segue além da porta do salão até `deepBottom` (o piso do labirinto). */
  deepBottom: -40,
  /** Fim das tochas: uma a cada 1/`torchTurn` de volta. */
  torchTurn: 5,
  /** Teias no teto do salão (v123, ADR 0253): chance por coluna e, nos cantos (coluna vizinha sem salão ou com teto mais baixo), uma maior. */
  web: { open: 0.012, corner: 0.12 }
};
var N = 128;
var MIN = -64;
var idx = (x, z) => (z - MIN) * N + (x - MIN);
var inGrid = (x, z) => x >= MIN && x < MIN + N && z >= MIN && z < MIN + N;
var smooth2 = (t) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};
var n01 = (n, x, z) => Math.min(1, Math.max(0, 0.5 + 0.5 * n.noise2(x, z) / 0.75));
function buildCave(seed, topAt, pools = false, deep = false, webs = false) {
  const { tower: t } = CAVE;
  const nF = new Noise((seed ^ 1374496523) >>> 0), nH = new Noise((seed ^ 739982445) >>> 0), nM = new Noise((seed ^ 1779033703) >>> 0), nP = new Noise((seed ^ 1013904242) >>> 0), nQ = new Noise((seed ^ 528734635) >>> 0);
  const level = new Int16Array(N * N).fill(CAVE.water), floor = new Int16Array(N * N).fill(0), ceil = new Int16Array(N * N).fill(-1), has = new Uint8Array(N * N);
  const cx = t.x + 0.5, cz = t.z + 0.5;
  const tops = new Int16Array(N * N);
  for (let z = MIN; z < MIN + N; z++) for (let x = MIN; x < MIN + N; x++) tops[idx(x, z)] = topAt(x, z);
  const eroded = (x, z) => {
    let m = 9999;
    for (let dz = -CAVE.erode; dz <= CAVE.erode; dz++) for (let dx = -CAVE.erode; dx <= CAVE.erode; dx++) {
      const xx = x + dx, zz = z + dz;
      m = Math.min(m, inGrid(xx, zz) ? tops[idx(xx, zz)] : 0);
    }
    return m;
  };
  for (let z = MIN; z < MIN + N; z++) for (let x = MIN; x < MIN + N; x++) {
    const e = ((x - CAVE.center.x) / CAVE.rx) ** 2 + ((z - CAVE.center.z) / CAVE.rz) ** 2;
    const m = 1 - e + 0.25 * (n01(nM, x / 23 + 7.3, z / 23 + 3.1) - 0.5);
    if (m <= CAVE.edge) continue;
    const r = Math.hypot(x + 0.5 - cx, z + 0.5 - cz);
    if (r <= t.rWall) continue;
    const mt = eroded(x, z);
    if (mt < CAVE.minTop) continue;
    let f = CAVE.floorBase + CAVE.floorAmp * (2 * n01(nF, x / 29 + 1.7, z / 29 + 9.2) - 1);
    let h = CAVE.heightBase + CAVE.heightAmp * n01(nH, x / 17 + 4.4, z / 17 + 2.6);
    const w = smooth2((r - (t.calm - 10)) / 10);
    f = t.foot * (1 - w) + f * w;
    h = 18 * (1 - w) + h * w;
    h *= smooth2((m - CAVE.edge) / CAVE.soft);
    let fl = Math.round(f);
    const ce = Math.min(Math.round(f + h), mt - CAVE.roof);
    if (ce - fl < CAVE.minHeight) continue;
    if (pools && r > t.calm + 2 && fl >= CAVE.water + CAVE.pool.minAbove && n01(nQ, x / CAVE.pool.scale + 2.1, z / CAVE.pool.scale + 6.7) > CAVE.pool.threshold) {
      level[idx(x, z)] = fl - 1;
      fl -= CAVE.pool.depth;
    }
    if (r > t.calm + 2 && m > CAVE.pillar.minMask && n01(nP, x / CAVE.pillar.scale + 5.5, z / CAVE.pillar.scale + 8.8) > CAVE.pillar.threshold) continue;
    floor[idx(x, z)] = fl;
    ceil[idx(x, z)] = ce;
    has[idx(x, z)] = 1;
  }
  const phi0 = Math.PI / 2;
  const turn = (x, z) => {
    const dx = x + 0.5 - cx, dz = z + 0.5 - cz;
    return { r: Math.hypot(dx, dz), s: ((Math.atan2(dz, dx) - phi0) / (2 * Math.PI) % 1 + 1) % 1 };
  };
  const bottom = deep ? CAVE.deepBottom : t.foot, total = (t.top - bottom) / t.pitch, endS = (t.top - t.foot) / t.pitch % 1;
  const ramp = (x, y, z) => {
    const { r, s } = turn(x, z);
    if (r < t.rIn || r >= t.rOut) return false;
    const k0 = Math.floor((t.top - y) / t.pitch - s);
    for (let k3 = Math.max(0, k0 - 1); k3 <= k0 + 1; k3++) {
      const f = Math.round(t.top - (s + k3) * t.pitch);
      if (f < bottom) continue;
      if (y >= f && y < f + t.height) return true;
    }
    return false;
  };
  const door = (x, y, z) => {
    const { r, s } = turn(x, z), ds = Math.min(Math.abs(s - endS), 1 - Math.abs(s - endS));
    return r >= t.rOut && r <= t.rWall + 1.5 && ds <= 0.06 && y >= t.foot && y < t.foot + t.height;
  };
  const torches = [];
  const carvedHere = (x, y, z) => ramp(x, y, z) || door(x, y, z);
  const seen = /* @__PURE__ */ new Set();
  for (let step = 1; step < total * CAVE.torchTurn; step++) {
    const sTot = step / CAVE.torchTurn, phi = phi0 + sTot * 2 * Math.PI;
    const x = Math.round(cx + (t.rOut - 1) * Math.cos(phi) - 0.5), z = Math.round(cz + (t.rOut - 1) * Math.sin(phi) - 0.5), y = Math.round(t.top - sTot * t.pitch) + 2;
    const dx = x + 0.5 - cx, dz = z + 0.5 - cz, xDom = Math.abs(dx) >= Math.abs(dz);
    const ox = xDom ? Math.sign(dx) : 0, oz = xDom ? 0 : Math.sign(dz);
    const key2 = `${x},${y},${z}`;
    if (seen.has(key2) || !ramp(x, y, z) || carvedHere(x + ox, y, z + oz) || ramp(x, y - 2, z) === false) continue;
    seen.add(key2);
    torches.push({ x, y, z, id: wallTorchId(xDom ? dx > 0 ? 3 : 1 : dz > 0 ? 2 : 0) });
  }
  const torchAt = new Map(torches.map((c) => [`${c.x},${c.y},${c.z}`, c.id]));
  const isWeb = (x, y, z) => {
    const i = idx(x, z);
    if (y !== ceil[i] || y <= level[i] || Math.abs(x - t.x) <= t.rWall + 2 && Math.abs(z - t.z) <= t.rWall + 2) return false;
    const corner = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => !inGrid(x + dx, z + dz) || !has[idx(x + dx, z + dz)] || ceil[idx(x + dx, z + dz)] < y);
    return hash2(seed ^ 32283, x, z) < (corner ? CAVE.web.corner : CAVE.web.open);
  };
  const yLo = Math.min(CAVE.floorBase - CAVE.floorAmp - 1 - CAVE.pool.depth, bottom), yHi = t.top + t.height;
  return {
    torches,
    hall: (x, z) => inGrid(x, z) && has[idx(x, z)] ? { floor: floor[idx(x, z)], ceil: ceil[idx(x, z)] } : null,
    blockAt(x, y, z) {
      if (y < yLo || y > yHi) return -1;
      const tc = torchAt.get(`${x},${y},${z}`);
      if (tc) return tc;
      if (Math.abs(x - t.x) <= t.rWall + 2 && Math.abs(z - t.z) <= t.rWall + 2 && carvedHere(x, y, z)) return T.AIR;
      if (inGrid(x, z) && has[idx(x, z)] && y >= floor[idx(x, z)] && y <= ceil[idx(x, z)]) return y <= level[idx(x, z)] ? T.LAKE : webs && isWeb(x, y, z) ? T.COBWEB : T.AIR;
      return -1;
    }
  };
}

// src/titan/orvalis/labirinto.ts
var MAZE = {
  x0: -24,
  z0: -60,
  nx: 16,
  nz: 12,
  pitch: 4,
  open: 3,
  floor: -40,
  height: 4,
  chamberHeight: 6,
  hubR: 12,
  hubInner: 3.5,
  // salão redondo em volta da torre: raio e pilar central (a rampa da torre é o anel de 3,5 a 7)
  loops: 0.09,
  rooms: 3,
  entranceChance: 0.35,
  torchChance: 0.1,
  chamberNodes: 3,
  // a câmara da Rainha ocupa 3 × 3 nós (11 × 11 blocos)
  /** Teias no teto (v123, ADR 0253): chance por coluna de corredor, e nos cantos (coluna com parede ao lado). */
  web: { open: 0.025, corner: 0.18 }
};
var K_MAZE = 0;
var K_HUB = 1;
var K_CHAMBER = 2;
function buildMaze(seed, hubX, hubZ, webs = false) {
  const M = MAZE, { nx, nz, pitch } = M, N2 = nx * nz, s0 = (seed ^ 1835104869) >>> 0;
  const rnd = (a, b = 0) => hash2(s0, a, b);
  const nid = (i, j) => j * nx + i, inG = (i, j) => i >= 0 && j >= 0 && i < nx && j < nz;
  const ox0 = (i) => M.x0 + i * pitch, oz0 = (j) => M.z0 + j * pitch;
  const kind = new Uint8Array(N2);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) for (let dz = 0; dz < M.open; dz++) for (let dx = 0; dx < M.open; dx++) if (Math.hypot(ox0(i) + dx + 0.5 - hubX, oz0(j) + dz + 0.5 - hubZ) <= M.hubR) kind[nid(i, j)] = K_HUB;
  const cn = M.chamberNodes, corners = [[0, 0], [nx - cn, 0], [0, nz - cn], [nx - cn, nz - cn]];
  let best = -1, ci = 0, cj = 0;
  corners.forEach(([i, j], k3) => {
    const d = Math.hypot(ox0(i) + 5.5 - hubX, oz0(j) + 5.5 - hubZ) + rnd(900 + k3) * 0.01;
    if (d > best) {
      best = d;
      ci = i;
      cj = j;
    }
  });
  for (let j = cj; j < cj + cn; j++) for (let i = ci; i < ci + cn; i++) kind[nid(i, j)] = K_CHAMBER;
  const east = new Uint8Array(N2), south = new Uint8Array(N2);
  const link = (a, b) => {
    if (b === a + 1) east[a] = 1;
    else if (b === a - 1) east[b] = 1;
    else if (b === a + nx) south[a] = 1;
    else south[b] = 1;
  };
  const linked = (a, b) => b === a + 1 ? !!east[a] : b === a - 1 ? !!east[b] : b === a + nx ? !!south[a] : !!south[b];
  const nbrs = (i, j) => [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].filter(([a, b]) => inG(a, b));
  const valid = (i, j) => kind[nid(i, j)] === K_MAZE;
  const adj = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (valid(i, j)) {
    for (const [a, b] of nbrs(i, j)) if (kind[nid(a, b)] === K_HUB) {
      adj.push({ i, j, h: nid(a, b) });
      break;
    }
  }
  if (!adj.length) throw new Error("labirinto sem encontro com o sal\xE3o");
  const first = adj[Math.floor(rnd(1) * adj.length)];
  const depth = new Int16Array(N2).fill(-1), order = [nid(first.i, first.j)];
  depth[order[0]] = 0;
  const active = [order[0]];
  let step = 0, nodes = 1;
  while (active.length) {
    step++;
    const k3 = rnd(10, step) < 0.75 ? active.length - 1 : Math.floor(rnd(11, step) * active.length), id = active[k3], i = id % nx, j = id / nx | 0;
    const cand = nbrs(i, j).filter(([a2, b2]) => valid(a2, b2) && depth[nid(a2, b2)] < 0);
    if (!cand.length) {
      active.splice(k3, 1);
      continue;
    }
    const [a, b] = cand[Math.floor(rnd(12, step) * cand.length)], t = nid(a, b);
    link(id, t);
    depth[t] = depth[id] + 1;
    active.push(t);
    nodes++;
  }
  const entrances = [], hubEdge = (e) => {
    link(nid(e.i, e.j), e.h);
    entrances.push({ x: ox0(e.i) + 1, z: oz0(e.j) + 1 });
  };
  hubEdge(first);
  adj.forEach((e, k3) => {
    if ((e.i !== first.i || e.j !== first.j) && depth[nid(e.i, e.j)] >= 0 && rnd(20, k3) < M.entranceChance) hubEdge(e);
  });
  let pass = null, pd = -1;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (valid(i, j) && depth[nid(i, j)] >= 0) {
    for (const [a, b] of nbrs(i, j)) if (kind[nid(a, b)] === K_CHAMBER && depth[nid(i, j)] > pd) {
      pd = depth[nid(i, j)];
      pass = { a: nid(i, j), b: nid(a, b) };
    }
  }
  if (!pass) throw new Error("c\xE2mara da Rainha sem vizinho");
  link(pass.a, pass.b);
  let loops = 0, rooms = 0;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (valid(i, j) && depth[nid(i, j)] >= 0) for (const [a, b] of [[i + 1, j], [i, j + 1]]) {
    if (!inG(a, b) || !valid(a, b) || depth[nid(a, b)] < 0 || linked(nid(i, j), nid(a, b)) || rnd(30 + (a > i ? 0 : 1), nid(i, j)) >= M.loops) continue;
    link(nid(i, j), nid(a, b));
    loops++;
  }
  for (let r = 0, tries = 0; r < M.rooms && tries < 60; tries++) {
    const i = Math.floor(rnd(40, tries) * (nx - 1)), j = Math.floor(rnd(41, tries) * (nz - 1));
    if (![[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].every(([a, b]) => valid(a, b) && depth[nid(a, b)] >= 0)) continue;
    link(nid(i, j), nid(i + 1, j));
    link(nid(i, j + 1), nid(i + 1, j + 1));
    link(nid(i, j), nid(i, j + 1));
    link(nid(i + 1, j), nid(i + 1, j + 1));
    r++;
    rooms++;
  }
  const isOpenEdge = (a, b) => kind[a] === K_HUB && kind[b] === K_HUB || kind[a] === K_CHAMBER && kind[b] === K_CHAMBER || linked(a, b);
  const nodeOpen = (id) => kind[id] !== K_MAZE || depth[id] >= 0;
  let deadEnds = 0, maxDepth = 0;
  for (let id = 0; id < N2; id++) {
    if (kind[id] !== K_MAZE || depth[id] < 0) continue;
    maxDepth = Math.max(maxDepth, depth[id]);
    const i = id % nx, j = id / nx | 0;
    if (nbrs(i, j).filter(([a, b]) => linked(id, nid(a, b))).length + (adj.some((e) => e.i === i && e.j === j && entrances.some((q) => q.x === ox0(i) + 1 && q.z === oz0(j) + 1)) ? 0 : 0) === 1) deadEnds++;
  }
  const chamber = { x0: ox0(ci), x1: ox0(ci) + cn * pitch - 2, z0: oz0(cj), z1: oz0(cj) + cn * pitch - 2, floor: M.floor, height: M.chamberHeight, cx: ox0(ci) + (cn * pitch - 1) / 2, cz: oz0(cj) + (cn * pitch - 1) / 2, passage: { x: ox0(pass.a % nx) + 1, z: oz0(pass.a / nx | 0) + 1 } };
  const rOf = (x, z) => Math.hypot(x + 0.5 - hubX, z + 0.5 - hubZ);
  const heightAt = (id, id2) => kind[id] === K_CHAMBER || kind[id2] === K_CHAMBER ? M.chamberHeight : M.height;
  const colHeight = (x, z) => {
    const dx = x - M.x0, dz = z - M.z0;
    if (dx < 0 || dz < 0 || dx >= nx * pitch || dz >= nz * pitch) return 0;
    const i = Math.floor(dx / pitch), j = Math.floor(dz / pitch), ox = dx - i * pitch, oz = dz - j * pitch, id = nid(i, j);
    let h = 0;
    const r = rOf(x, z);
    if (r <= M.hubR && r >= M.hubInner) h = M.height;
    if (ox < M.open && oz < M.open) {
      if (nodeOpen(id) && !(kind[id] === K_HUB && r < M.hubInner)) h = Math.max(h, kind[id] === K_CHAMBER ? M.chamberHeight : M.height);
    } else if (ox === M.open && oz < M.open) {
      if (i + 1 < nx && isOpenEdge(id, id + 1) && nodeOpen(id) && nodeOpen(id + 1) && !(r < M.hubInner)) h = Math.max(h, heightAt(id, id + 1));
    } else if (oz === M.open && ox < M.open) {
      if (j + 1 < nz && isOpenEdge(id, id + nx) && nodeOpen(id) && nodeOpen(id + nx) && !(r < M.hubInner)) h = Math.max(h, heightAt(id, id + nx));
    } else if (i + 1 < nx && j + 1 < nz) {
      const a = id, b = id + 1, c = id + nx, d = id + nx + 1;
      if (isOpenEdge(a, b) && isOpenEdge(a, c) && isOpenEdge(b, d) && isOpenEdge(c, d) && nodeOpen(a) && nodeOpen(b) && nodeOpen(c) && nodeOpen(d) && r >= M.hubInner) h = Math.max(h, Math.max(heightAt(a, b), heightAt(c, d)));
    }
    return h;
  };
  const carved = (x, y, z) => {
    const h = colHeight(x, z);
    return h > 0 && y >= M.floor && y < M.floor + h;
  };
  const inChamber = (x, z) => x >= chamber.x0 && x <= chamber.x1 && z >= chamber.z0 && z <= chamber.z1;
  const torches = [], ty = M.floor + 1, seen = /* @__PURE__ */ new Set();
  const tryTorch = (x, z, ox, oz) => {
    const k3 = `${x},${z}`;
    if (seen.has(k3) || !carved(x, ty, z) || carved(x + ox, ty, z + oz) || carved(x + ox, ty - 1, z + oz) || !carved(x, ty + 1, z)) return false;
    seen.add(k3);
    torches.push({ x, y: ty, z, id: wallTorchId(ox > 0 ? 3 : ox < 0 ? 1 : oz > 0 ? 2 : 0) });
    return true;
  };
  for (let a = 0; a < 8; a++) {
    const phi = a / 8 * Math.PI * 2 + 0.3;
    for (let r = M.hubR; r > M.hubInner + 1; r -= 0.5) {
      const x = Math.floor(hubX + r * Math.cos(phi)), z = Math.floor(hubZ + r * Math.sin(phi));
      if (!carved(x, ty, z)) continue;
      const xDom = Math.abs(Math.cos(phi)) >= Math.abs(Math.sin(phi));
      if (!tryTorch(x, z, xDom ? Math.sign(Math.cos(phi)) : 0, xDom ? 0 : Math.sign(Math.sin(phi)))) {
      }
      break;
    }
  }
  for (let id = 0; id < N2; id++) {
    if (kind[id] !== K_MAZE || depth[id] < 0 || rnd(50, id) >= M.torchChance) continue;
    const i = id % nx, j = id / nx | 0, side = Math.floor(rnd(51, id) * 4), x = ox0(i), z = oz0(j);
    for (let q = 0; q < 4; q++) {
      const sd = (side + q) % 4, [px, pz, wx, wz] = sd === 0 ? [x + 2, z + 1, 1, 0] : sd === 1 ? [x, z + 1, -1, 0] : sd === 2 ? [x + 1, z + 2, 0, 1] : [x + 1, z, 0, -1];
      if (!inChamber(px, pz) && tryTorch(px, pz, wx, wz)) break;
    }
  }
  const isWeb = (x, y, z) => {
    if (y !== M.floor + M.height - 1 || colHeight(x, z) !== M.height || inChamber(x, z) || rOf(x, z) <= M.hubR) return false;
    if (torches.some((t) => t.x === x && t.z === z)) return false;
    const corner = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => !carved(x + dx, y, z + dz));
    return hash2(s0 ^ 32282, x, z) < (corner ? M.web.corner : M.web.open);
  };
  return {
    torches,
    chamber,
    entrances,
    carved,
    stats: { nodes, deadEnds, loops, rooms, depth: maxDepth },
    spawnable: (x, y, z) => carved(x, y, z) && !inChamber(x, z),
    blockAt(x, y, z) {
      if (y < M.floor || y >= M.floor + M.chamberHeight) return -1;
      for (const t of torches) if (t.x === x && t.y === y && t.z === z) return t.id;
      if (!carved(x, y, z)) return -1;
      return webs && isWeb(x, y, z) ? T.COBWEB : 0;
    }
  };
}

// src/titan/orvalis/generator.ts
var ORVALIS_GENERATOR_VERSION = 11;
var GRUTA = { attempts: 80, rMin: 5, rMax: 8, hMin: 3, hMax: 4, roof: 4, minTop: 75, maxSteps: 70, run: 2, arrivalGap: 24 };
var REEF = { threshold: 0.3, scale: 16, famCell: 9, minDepth: 3, maxDepth: 10, h0: 0.35, h1: 0.75, plant: 0.35, fan: 0.6 };
var FLORA = { kelp: 0.05, seagrass: 0.2, tallShare: 0.4, kelpMinDepth: 5, kelpBase: 3, kelpSpread: 10 };
var PURPOSE2 = { recife: 11, relevo: 1, colinas: 2, mar: 3, rio: 4, montanha: 5, bioma: 6, bosque: 7, arvore: 8, chegada: 9, mina: 10 };
var ORVALIS_METAL_RULES = [
  { blockId: T.COPPER_ORE, veinsPerChunk: 16, veinSize: 3, veinSizeMax: 16, minY: -16, maxY: 112, peakY: 48, airDiscardChance: 0.5 },
  { blockId: T.IRON_ORE, veinsPerChunk: 10, veinSize: 2, veinSizeMax: 13, minY: -24, maxY: 56, peakY: 16, airDiscardChance: 0.5 },
  { blockId: T.IRON_ORE, veinsPerChunk: 10, veinSize: 1, veinSizeMax: 5, minY: -64, maxY: 72, airDiscardChance: 0.5 }
];
var ORVALIS_GOLD_RULES = [
  { blockId: T.GOLD_ORE, veinsPerChunk: 4, veinSize: 1, veinSizeMax: 13, minY: -64, maxY: 32, peakY: -16, airDiscardChance: 0.5 }
];
var ORVALIS_DIAMOND_RULES = [
  { blockId: T.DIAMOND_ORE, veinsPerChunk: 7, veinSize: 1, veinSizeMax: 5, minY: -63, maxY: 16, airDiscardChance: 0.5 },
  { blockId: T.DIAMOND_ORE, veinsPerChunk: 1 / 9, veinSize: 1, veinSizeMax: 23, minY: -63, maxY: 16, airDiscardChance: 0.7 },
  { blockId: T.DIAMOND_ORE, veinsPerChunk: 4, veinSize: 1, veinSizeMax: 10, minY: -63, maxY: 16, airDiscardChance: 1 },
  { blockId: T.DIAMOND_ORE, veinsPerChunk: 2, veinSize: 1, veinSizeMax: 10, minY: -63, maxY: -4, airDiscardChance: 0.5 }
];
var MUSHROOM_GEN = { chunkChance: 1 / 8, radius: 4, density: 0.3 };
var FLOWER_GEN = { chunkChance: 1 / 3, radius: 5, density: 0.35, minority: 0.25 };
var hasFlowers = (version) => version >= 124;
var hasMushrooms = (version) => version >= 100 ? version >= 117 : version >= 11;
var hasDiamondOre = (version) => version >= 100 ? version >= 116 : version >= 10;
var hasGoldOre = (version) => version >= 100 ? version >= 115 : version >= 9;
var hasMetalOres = (version) => version >= 100 ? version >= 114 : version >= 8;
var ORVALIS_ORE_RULES = [
  { blockId: T.COAL_ORE, veinsPerChunk: 20, veinSize: 4, veinSizeMax: 30, minY: -60, maxY: 90, peakY: 40, airDiscardChance: 0.5 }
];
var CLEARING2 = 6;
var SEA_BAND = 20;
var GRID = 5;
var sm = (k3) => {
  const c = Math.min(1, Math.max(0, k3));
  return c * c * (3 - 2 * c);
};
var NO_TREES = [];
var OrvalisGenerator = class {
  constructor(seed, version = ORVALIS_GENERATOR_VERSION) {
    this.seed = seed;
    this.version = version;
    this.nLand = new Noise(derive(seed, PURPOSE2.relevo));
    this.nHills = new Noise(derive(seed, PURPOSE2.colinas));
    this.nSea = new Noise(derive(seed, PURPOSE2.mar));
    this.nRiver = new Noise(derive(seed, PURPOSE2.rio));
    this.nMount = new Noise(derive(seed, PURPOSE2.montanha));
    this.nBiome = new Noise(derive(seed, PURPOSE2.bioma));
    this.nForest = new Noise(derive(seed, PURPOSE2.bosque));
    this.nReef = new Noise(derive(seed, PURPOSE2.recife));
    this.arrival = this.findArrival();
  }
  seed;
  version;
  world = "orvalis";
  region = REGION_V6;
  arrival;
  // Conteúdo próprio do Titã: vazio aqui (o motor lê os mesmos campos em todo mundo; ver `TerrainGen`).
  surfaceItems = [];
  plates = [];
  dryReeds = [];
  reeds = [];
  nutPlants = [];
  den = null;
  reedsFor() {
    return [];
  }
  planEmber() {
    return [];
  }
  nLand;
  nHills;
  nSea;
  nRiver;
  nMount;
  nBiome;
  nForest;
  nReef;
  cols = /* @__PURE__ */ new Map();
  treeCells = /* @__PURE__ */ new Map();
  near = /* @__PURE__ */ new Map();
  ores = /* @__PURE__ */ new Map();
  oreDone = /* @__PURE__ */ new Set();
  oreReady = /* @__PURE__ */ new Set();
  grutaList = null;
  grutaCells = null;
  inRegion(x, z) {
    return inRegion(x, z, this.region);
  }
  // ---- Grutas (v7; Costa v110) ----
  /** Este gerador escava grutas? Solo a partir da v7; a Costa a partir da v110. */
  get hasGruta() {
    return this.version >= 7 && this.version < 100 || this.version >= 110;
  }
  /** Quadrantes que podem ter gruta (a Costa só usa o do norte). */
  grutaQuadrants() {
    return [0, 1, 2, 3];
  }
  /** Quantas grutas no máximo (uma por quadrante na ilha; a Costa, uma só). */
  grutaMax() {
    return 4;
  }
  /** A coluna pode abrigar câmara ou túnel? A Costa recusa o que encosta no muro, nos acampamentos ou nas casas. */
  grutaAllowed(_x, _z) {
    return true;
  }
  get grutas() {
    if (!this.hasGruta) return [];
    if (!this.grutaList) this.buildGrutas();
    return this.grutaList;
  }
  buildGrutas() {
    const list = [], cells = /* @__PURE__ */ new Set(), seed = this.seed ^ 27259;
    const key2 = (x, y, z) => ((x + 4096) * 8192 + (z + 4096)) * 512 + (y + 64);
    const w = (this.region.max - this.region.min) / 2, cl = this.arrival.clearing, ax = cl.x0 + cl.size / 2, az = cl.z0 + cl.size / 2;
    for (const q of this.grutaQuadrants()) {
      if (list.length >= this.grutaMax()) break;
      const qx = q & 1, qz = q >> 1;
      for (let k3 = 0; k3 < GRUTA.attempts; k3++) {
        const x = this.region.min + qx * w + 8 + Math.floor(hash2(seed, q * 100 + k3, 1) * (w - 16)), z = this.region.min + qz * w + 8 + Math.floor(hash2(seed, q * 100 + k3, 2) * (w - 16));
        const top = this.column(x, z).top;
        if (top < GRUTA.minTop || Math.hypot(x - ax, z - az) < GRUTA.arrivalGap || !this.grutaAllowed(x, z)) continue;
        const r = GRUTA.rMin + Math.floor(hash2(seed, q * 100 + k3, 3) * (GRUTA.rMax - GRUTA.rMin + 1)), h = GRUTA.hMin + Math.floor(hash2(seed, q * 100 + k3, 4) * (GRUTA.hMax - GRUTA.hMin + 1));
        const gy = Math.max(65, Math.min(top - 9, 74));
        let roofOk = true;
        for (let i = 0; i < 8 && roofOk; i++) {
          const a = i / 8 * Math.PI * 2, rx = x + Math.round(Math.cos(a) * (r + 2)), rz = z + Math.round(Math.sin(a) * (r + 2));
          roofOk = this.inRegion(rx, rz) && this.column(rx, rz).top >= gy + h + GRUTA.roof && this.grutaAllowed(rx, rz);
        }
        if (!roofOk) continue;
        const a0 = Math.floor(hash2(seed, q * 100 + k3, 5) * 8);
        let path = null;
        for (let d = 0; d < 8 && !path; d++) {
          const a = (a0 + d) / 8 * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a), p = [];
          for (let t = -2; t <= GRUTA.maxSteps; t++) {
            const px = x + Math.round(dx * (r + t)), pz = z + Math.round(dz * (r + t)), py = gy + Math.max(0, Math.floor(t / GRUTA.run));
            if (!this.inRegion(px, pz) || !this.grutaAllowed(px, pz)) break;
            p.push([px, py, pz]);
            if (t > 0 && py + 2 >= this.column(px, pz).top) {
              path = p;
              break;
            }
          }
        }
        if (!path) continue;
        for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) for (let y = gy - 1; y <= gy + h; y++) {
          const dy = y < gy ? 0 : (y - gy) / h;
          if ((dx * dx + dz * dz) / (r * r) + dy * dy <= 1) cells.add(key2(x + dx, y, z + dz));
        }
        for (const [px, py, pz] of path) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) for (let y = py; y <= py + 2; y++) cells.add(key2(px + dx, y, pz + dz));
        const e = path[path.length - 1];
        list.push({ x, y: gy, z, r, h, exit: { x: e[0], y: e[1], z: e[2] } });
        break;
      }
    }
    this.grutaList = list;
    this.grutaCells = cells;
  }
  /** A célula faz parte de uma gruta (câmara ou túnel)? */
  inGruta(x, y, z) {
    if (!this.grutaCells) this.buildGrutas();
    return this.grutaCells.has(((x + 4096) * 8192 + (z + 4096)) * 512 + (y + 64));
  }
  /** Bioma da coluna: `true` = Bosque de Sakura (cerejeiras); `false` = Campos. */
  sakura(x, z) {
    return this.nBiome.fbm2(x / 60 + 3.5, z / 60 + 8.5, 2) > 0.2;
  }
  // ---- Relevo ----
  /** Altura do terreno sem a clareira da chegada (pura em x, z). */
  rawTop(x, z) {
    let h = 69 + 6 * this.nLand.fbm2(x / 70 + 0.5, z / 70 + 0.5, 3) + 3 * this.nHills.fbm2(x / 26 + 5.5, z / 26 + 1.5, 3);
    const m = this.nMount.fbm2(x / 80 + 2.5, z / 80 + 6.5, 3);
    if (m > 0.05) h += (m - 0.05) * 110;
    const s = this.nSea.fbm2(x / 110 + 7.5, z / 110 + 3.5, 2);
    if (s < -0.3) h = h + (46 - h) * sm((-0.3 - s) / 0.25) * 0.8;
    const r = Math.abs(this.nRiver.noise2(x / 48 + 1.5, z / 48 + 9.5));
    const bank = 1 - r / 0.05;
    if (bank > 0 && h >= 63) h += (61 - h) * sm(bank) * (1 - sm((h - 72) / 10));
    const edge = Math.min(x - this.region.min, this.region.max - 1 - x, z - this.region.min, this.region.max - 1 - z) + 6 * this.nLand.noise2(x / 17 + 9.5, z / 17 + 4.5);
    if (edge < SEA_BAND) h -= sm((SEA_BAND - edge) / SEA_BAND) * (h - 44);
    return Math.round(h);
  }
  column(x, z) {
    const key2 = (x + 4096) * 8192 + (z + 4096);
    const hit = this.cols.get(key2);
    if (hit) return hit;
    const col = this.computeColumn(x, z);
    this.cols.set(key2, col);
    return col;
  }
  computeColumn(x, z) {
    const c = this.arrival.clearing;
    const inClear = x >= c.x0 && x < c.x0 + c.size && z >= c.z0 && z < c.z0 + c.size;
    const top = inClear ? this.arrival.y - 1 : this.rawTop(x, z);
    if (inClear) return { top, surface: T.GRASS, sub: T.DIRT };
    const slope = Math.max(Math.abs(this.rawTop(x + 1, z) - top), Math.abs(this.rawTop(x - 1, z) - top), Math.abs(this.rawTop(x, z + 1) - top), Math.abs(this.rawTop(x, z - 1) - top));
    if (top <= 65) return { top, surface: T.BEACH, sub: T.BEACH };
    if (top >= 86 || slope >= 4) return { top, surface: T.STONE, sub: T.STONE };
    return { top, surface: T.GRASS, sub: T.DIRT };
  }
  // ---- Chegada ----
  /** Clareira plana de grama a que o jogador chega, e o olhar voltado para a água mais próxima (ou para o centro da ilha). */
  findArrival() {
    const base = derive(this.seed, PURPOSE2.chegada);
    const flat = (x0, z0) => {
      let lo = Infinity, hi = -Infinity;
      for (let z = z0 - 2; z < z0 + CLEARING2 + 2; z++) for (let x = x0 - 2; x < x0 + CLEARING2 + 2; x++) {
        const t = this.rawTop(x, z);
        if (t < 67 || t > 78) return null;
        lo = Math.min(lo, t);
        hi = Math.max(hi, t);
      }
      return hi - lo <= 2 ? Math.round((lo + hi) / 2) : null;
    };
    let pick = null;
    const span2 = this.region.max - this.region.min - 2 * (SEA_BAND + 6);
    for (let k3 = 0; k3 < 800 && !pick; k3++) {
      const x0 = Math.floor(hash2(base, k3, 11) * span2) + this.region.min + SEA_BAND + 6, z0 = Math.floor(hash2(base, k3, 23) * span2) + this.region.min + SEA_BAND + 6;
      const level = flat(x0, z0);
      if (level !== null) pick = { x0, z0, level };
    }
    if (!pick) pick = { x0: -3, z0: -3, level: 68 };
    const cx = pick.x0 + CLEARING2 / 2, cz = pick.z0 + CLEARING2 / 2;
    let best = { d: Infinity, dx: -cx, dz: -cz };
    for (let a = 0; a < 16; a++) {
      const ang = a * Math.PI / 8, dx = Math.cos(ang), dz = Math.sin(ang);
      for (let d = 4; d <= 60 && d < best.d; d += 2) if (this.rawTop(Math.round(cx + dx * d), Math.round(cz + dz * d)) <= 63) {
        best = { d, dx: dx * d, dz: dz * d };
        break;
      }
    }
    return { x: cx, y: pick.level + 1, z: cz, yaw: Math.atan2(-best.dx, -best.dz), clearing: { x0: pick.x0, z0: pick.z0, size: CLEARING2 } };
  }
  // ---- Árvores ----
  /** A árvore da célula (gx, gz) da grade de sorteio, ou null: depende só da seed e das colunas dela (nunca de outras árvores). */
  treeIn(gx, gz) {
    const ck = (gx + 1024) * 2048 + (gz + 1024);
    if (this.treeCells.has(ck)) return this.treeCells.get(ck);
    const base = derive(this.seed, PURPOSE2.arvore);
    const x = gx * GRID + Math.floor(hash2(base, ck, 1) * GRID), z = gz * GRID + Math.floor(hash2(base, ck, 2) * GRID);
    let tree = null;
    const c = this.arrival.clearing;
    const inside = x >= this.region.min + 4 && x < this.region.max - 4 && z >= this.region.min + 4 && z < this.region.max - 4;
    const nearClearing = x >= c.x0 - 4 && x < c.x0 + c.size + 4 && z >= c.z0 - 4 && z < c.z0 + c.size + 4;
    if (inside && !nearClearing) {
      const col = this.column(x, z), sak = this.sakura(x, z);
      const density = (sak ? 0.5 : 0.2) + 0.35 * Math.max(0, this.nForest.fbm2(x / 34 + 4.5, z / 34 + 2.5, 2));
      if (col.surface === T.GRASS && col.top >= 66 && hash2(base, ck, 3) < density) {
        const p = hash2(base, ck, 4);
        const sp = sak ? p < 0.8 ? "cherry" : "oak" : p < 0.55 ? "oak" : p < 0.9 ? "birch" : "cherry";
        tree = { x, z, top: col.top, h: 4 + Math.floor(hash2(base, ck, 5) * 3) + (sp === "birch" ? 1 : 0), sp, seed: Math.floor(hash2(base, ck, 6) * 4294967296) };
      }
    }
    this.treeCells.set(ck, tree);
    return tree;
  }
  /** Árvores cujo tronco ou copa pode tocar a coluna (x, z): raiz a até 3 blocos de distância. */
  treesNear(x, z) {
    const key2 = (x + 4096) * 8192 + (z + 4096), hit = this.near.get(key2);
    if (hit) return hit;
    let out = null;
    for (let gz = Math.floor((z - 3 - (GRID - 1)) / GRID); gz <= Math.floor((z + 3) / GRID); gz++) for (let gx = Math.floor((x - 3 - (GRID - 1)) / GRID); gx <= Math.floor((x + 3) / GRID); gx++) {
      const t = this.treeIn(gx, gz);
      if (t && Math.abs(t.x - x) <= 3 && Math.abs(t.z - z) <= 3) (out ??= []).push(t);
    }
    const r = out ?? NO_TREES;
    this.near.set(key2, r);
    return r;
  }
  /** Bloco (tora ou folha) que a árvore põe na célula, ou 0. */
  treeBlock(t, x, y, z) {
    return treeBlockOf(t, x, y, z);
  }
  /** O recife da coluna (v6, ADR 0136), ou null: altura do monte de coral, a planta de cima (0 = nenhuma) e a família (0–4). Só em fundo de areia, com `REEF.minDepth` a `REEF.maxDepth` de água, onde o ruído passa do limiar. */
  reefInfo(x, z, top) {
    const depth = LAKE_LAST_Y - top;
    if (depth < REEF.minDepth || depth > REEF.maxDepth || top > 60) return null;
    const cl = this.arrival.clearing;
    if (this.column(x, z).surface !== T.BEACH || x >= cl.x0 && x < cl.x0 + cl.size && z >= cl.z0 && z < cl.z0 + cl.size) return null;
    if (this.nReef.fbm2(x / REEF.scale + 3.5, z / REEF.scale + 8.5, 2) < REEF.threshold) return null;
    const r = hash2(this.seed ^ 2017, x, z), r22 = hash2(this.seed ^ 937, x, z);
    const fam = Math.floor(hash2(this.seed ^ 709, Math.floor(x / REEF.famCell), Math.floor(z / REEF.famCell)) * 5);
    const h = Math.min(depth - 2, r < REEF.h0 ? 0 : r < REEF.h1 ? 1 : 2);
    return { h, plant: r22 < REEF.plant ? T.CORAL + fam : r22 < REEF.fan ? T.CORAL_FAN + fam : 0 };
  }
  /** Bloco do recife na célula `(x, y, z)` acima do piso `top` (0 = nada): monte de coral vivo e, por cima, coral ou gorgônia. */
  reefBlock(x, y, z, top) {
    const k3 = y - top;
    if (k3 < 1 || k3 > 3) return 0;
    const r = this.reefInfo(x, z, top);
    if (!r) return 0;
    if (k3 <= r.h) return T.CORAL_BLOCK + Math.floor(hash2(this.seed ^ 709, Math.floor(x / REEF.famCell), Math.floor(z / REEF.famCell)) * 5);
    return k3 === r.h + 1 ? r.plant : 0;
  }
  /** Planta aquática da célula `(x, y, z)` acima do piso `top` (0 = só água): erva marinha, erva alta ou alga, pela regra pura `FLORA` (v5, ADR 0135). */
  floraBlock(x, y, z, top) {
    const k3 = y - top, depth = LAKE_LAST_Y - top;
    if (k3 < 1 || k3 > 13 || depth < 2 || top > 61) return 0;
    if (this.version >= 6 && this.reefInfo(x, z, top) !== null) return 0;
    const c = this.column(x, z);
    if (c.surface !== T.BEACH || this.arrival.clearing && x >= this.arrival.clearing.x0 && x < this.arrival.clearing.x0 + this.arrival.clearing.size && z >= this.arrival.clearing.z0 && z < this.arrival.clearing.z0 + this.arrival.clearing.size) return 0;
    const r = hash2(this.seed ^ 20970, x, z), r22 = hash2(this.seed ^ 2583, x, z);
    if (depth >= FLORA.kelpMinDepth && r < FLORA.kelp) {
      const h = Math.min(depth - 2, FLORA.kelpBase + Math.floor(r22 * FLORA.kelpSpread));
      return k3 < h ? T.KELP : k3 === h ? T.KELP_TOP : 0;
    }
    if (r >= FLORA.kelp && r < FLORA.kelp + FLORA.seagrass) {
      if (depth >= 3 && r22 < FLORA.tallShare) return k3 === 1 ? T.SEAGRASS_TALL : k3 === 2 ? T.SEAGRASS_TALL_TOP : 0;
      return k3 === 1 ? T.SEAGRASS : 0;
    }
    return 0;
  }
  /** Cogumelo da coluna `(x, z)` pela mancha do chunk (ADR 0237): vermelho, azul ou 0. Só a regra de mancha; quem chama confere o apoio e a sombra. */
  mushroomPatch(x, z) {
    const cx = x >> 4, cz = z >> 4;
    for (let k3 = 0; k3 < 2; k3++) {
      const salt = k3 === 0 ? 27985 : 27986;
      if (hash2(this.seed ^ salt, cx, cz) >= MUSHROOM_GEN.chunkChance) continue;
      const px = cx * 16 + Math.floor(hash2(this.seed ^ salt + 16, cx, cz) * 16), pz = cz * 16 + Math.floor(hash2(this.seed ^ salt + 32, cx, cz) * 16);
      if (Math.hypot(x - px, z - pz) > MUSHROOM_GEN.radius || hash2(this.seed ^ salt + 48, x, z) >= MUSHROOM_GEN.density) continue;
      return k3 === 0 ? T.MUSHROOM_RED : T.MUSHROOM_BLUE;
    }
    return 0;
  }
  /** Flor da coluna `(x, z)` pela mancha de algum dos 9 chunks em volta (ADR 0260): o id da flor ou 0. Só a regra de mancha; quem chama confere o piso. */
  flowerPatch(x, z) {
    const cx = x >> 4, cz = z >> 4;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const qx = cx + dx, qz = cz + dz;
      if (hash2(this.seed ^ 32528, qx, qz) >= FLOWER_GEN.chunkChance) continue;
      const px = qx * 16 + Math.floor(hash2(this.seed ^ 32544, qx, qz) * 16), pz = qz * 16 + Math.floor(hash2(this.seed ^ 32560, qx, qz) * 16);
      if (Math.hypot(x - px, z - pz) > FLOWER_GEN.radius || hash2(this.seed ^ 32576, x, z) >= FLOWER_GEN.density) continue;
      const own = hash2(this.seed ^ 32608, x, z) < FLOWER_GEN.minority;
      return T.FLOWER_DANDELION + Math.min(3, Math.floor(hash2(this.seed ^ (own ? 32624 : 32592), own ? x : qx, own ? z : qz) * 4));
    }
    return 0;
  }
  /** Coluna onde o gerador nunca põe flor (a aldeia da Costa); a base não tem nenhuma. */
  flowerBlocked(_x, _z) {
    return false;
  }
  /** Flor na célula de ar logo acima do piso de grama (v124 da Costa), fora da clareira da chegada. */
  flowerOnGround(x, z, c) {
    if (c.top <= LAKE_LAST_Y || c.surface !== T.GRASS) return 0;
    const cl = this.arrival.clearing;
    if (cl && x >= cl.x0 && x < cl.x0 + cl.size && z >= cl.z0 && z < cl.z0 + cl.size) return 0;
    if (this.flowerBlocked(x, z)) return 0;
    return this.flowerPatch(x, z);
  }
  /** Cogumelo na célula de ar `(x, y, z)` logo acima do piso `top` (v11): sob a copa de uma árvore, em grama ou terra, fora da clareira da chegada. */
  mushroomOnGround(x, y, z, c) {
    if (c.top <= LAKE_LAST_Y || c.surface !== T.GRASS && c.surface !== T.DIRT) return 0;
    const m = this.mushroomPatch(x, z);
    if (!m) return 0;
    const cl = this.arrival.clearing;
    if (cl && x >= cl.x0 && x < cl.x0 + cl.size && z >= cl.z0 && z < cl.z0 + cl.size) return 0;
    const ts = this.treesNear(x, z);
    for (let i = 0; i < ts.length; i++) for (let dy = 1; dy <= 12; dy++) if (this.treeBlock(ts[i], x, y + dy, z)) return m;
    return 0;
  }
  /** Voxel da base (sem edições) em coordenadas globais. */
  blockAt(x, y, z) {
    if (y <= Y_MIN) return T.BEDROCK;
    const c = this.column(x, z);
    if (y > c.top) {
      if (y <= LAKE_LAST_Y) {
        const f = (this.version >= 6 ? this.reefBlock(x, y, z, c.top) : 0) || (this.version >= 5 ? this.floraBlock(x, y, z, c.top) : 0);
        return f || T.LAKE;
      }
      const ts = this.treesNear(x, z);
      for (let i = 0; i < ts.length; i++) {
        const b = this.treeBlock(ts[i], x, y, z);
        if (b) return b;
      }
      if (y === c.top + 1 && hasFlowers(this.version)) {
        const f = this.flowerOnGround(x, z, c);
        if (f) return f;
      }
      if (y === c.top + 1 && hasMushrooms(this.version)) return this.mushroomOnGround(x, y, z, c);
      return T.AIR;
    }
    if (this.hasGruta && this.inGruta(x, y, z)) return hasMushrooms(this.version) && y > Y_MIN + 1 && !this.inGruta(x, y - 1, z) ? this.mushroomPatch(x, z) : T.AIR;
    if (y === c.top) return c.surface;
    if (y >= c.top - 3) return c.sub;
    if (this.version >= 2) {
      const o = this.oreAt(x, y, z);
      if (o !== null) return o;
    }
    return T.STONE;
  }
  /** Minério da célula (v2), ou `null`. Garante que os 3 × 3 chunks em volta já foram gerados, porque um veio passa de um chunk para o vizinho (o resultado nunca depende da ordem de leitura). */
  oreAt(x, y, z) {
    const cx = x >> 4, cz = z >> 4, rk = (cx + 512) * 1024 + (cz + 512);
    if (!this.oreReady.has(rk)) {
      for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) this.genOreChunk(cx + dx, cz + dz);
      this.oreReady.add(rk);
    }
    return this.ores.get(((x + 4096) * 8192 + (z + 4096)) * 512 + (y + 64))?.id ?? null;
  }
  genOreChunk(cx, cz) {
    const ck = (cx + 512) * 1024 + (cz + 512);
    if (this.oreDone.has(ck)) return;
    this.oreDone.add(ck);
    if (!this.inRegion(cx * 16 + 8, cz * 16 + 8) && !this.inRegion(cx * 16, cz * 16) && !this.inRegion(cx * 16 + 15, cz * 16 + 15)) return;
    const replaceable = (x, y, z) => y > Y_MIN && this.inRegion(x, z) && y < this.column(x, z).top - 3;
    const exposed = (x, y, z) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([dx, dy, dz]) => y + dy > this.column(x + dx, z + dz).top && y + dy > LAKE_LAST_Y);
    (hasMetalOres(this.version) ? [...ORVALIS_ORE_RULES, ...ORVALIS_METAL_RULES, ...hasGoldOre(this.version) ? ORVALIS_GOLD_RULES : [], ...hasDiamondOre(this.version) ? ORVALIS_DIAMOND_RULES : []] : ORVALIS_ORE_RULES).forEach((rule, ri) => {
      const rng = mulberry32((derive(this.seed, PURPOSE2.mina) ^ Math.imul(ck + 1, 2654435761) ^ Math.imul(ri + 1, 2246822507)) >>> 0);
      const n = attemptsFor(rng, rule.veinsPerChunk);
      for (let k3 = 0; k3 < n; k3++) {
        const x = cx * 16 + Math.floor(rng() * 16), z = cz * 16 + Math.floor(rng() * 16), y = sampleOreY(rng, rule), pri = ri * 1e10 + ck * 1e3 + k3;
        for (const [vx, vy, vz] of veinCells(rng, x, y, z, rule, replaceable, exposed)) {
          const key2 = ((vx + 4096) * 8192 + (vz + 4096)) * 512 + (vy + 64), old = this.ores.get(key2);
          if (!old || pri < old.pri) this.ores.set(key2, { id: rule.blockId, pri });
        }
      }
    });
  }
};
var COSTA_GENERATOR_VERSION = 124;
var COSTA_LEGACY_VERSION = 100;
var COSTA_BUILDS = COSTA_PLAN.bases.map((b, i) => ({ ...COSTA_BUILDINGS[i], caixa: b.caixa }));
var COSTA_CAMP_SITES = [{ id: "oeste", x: -38, z: 4 }, { id: "sudoeste", x: -32, z: 28 }, { id: "nordeste", x: 35, z: -10 }, { id: "sudeste", x: 37, z: 26 }];
var CAMP_SIZE = 12;
var CAMP_FLAT_R = 5.5;
var CAMP_BLEND_R = 12;
var CAMP_RING_R = 3.5;
var CAMP_TREE_R = 10;
var COSTA_N = 128;
var COSTA_MIN = -64;
var b64 = (s) => {
  const al = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", out = [];
  let acc = 0, bits = 0;
  for (const ch of s) {
    const v = al.indexOf(ch);
    if (v < 0) continue;
    acc = acc << 6 | v;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push(acc >> bits & 255);
      acc &= (1 << bits) - 1;
    }
  }
  return Uint8Array.from(out);
};
var COSTA_H = b64(COSTA_HEIGHT_B64);
var COSTA_M = b64(COSTA_MASK_B64);
var costaIdx = (x, z) => (z - COSTA_MIN) * COSTA_N + (x - COSTA_MIN);
var costaIn = (x, z) => x >= COSTA_MIN && x < COSTA_MIN + COSTA_N && z >= COSTA_MIN && z < COSTA_MIN + COSTA_N;
var cellKey = (x, z) => (x + 256) * 1024 + (z + 256);
var COSTA_WALL_BOX = COSTA_PLAN.muro.celulas.reduce((b, [x, z]) => [Math.min(b[0], x), Math.min(b[1], z), Math.max(b[2], x), Math.max(b[3], z)], [Infinity, Infinity, -Infinity, -Infinity]);
var COSTA_WALL = new Set(COSTA_PLAN.muro.celulas.map(([x, z]) => cellKey(x, z)));
var COSTA_FENCE = new Set(COSTA_PLAN.cercas.celulas.map(([x, z]) => cellKey(x, z)));
var COSTA_GATES = new Map(COSTA_PLAN.cercados.map((c) => [cellKey(c.porteira[0], c.porteira[1]), c.porteira]));
var COSTA_GATE_X = (x, z) => COSTA_FENCE.has(cellKey(x - 1, z)) || COSTA_FENCE.has(cellKey(x + 1, z));
var BENTO_ROUTE = [
  { x: -5.5, z: 5.5, faceX: -9, faceZ: 5.5, workS: 8 },
  { x: -5.5, z: 9.5, faceX: -3, faceZ: 9.5, workS: 8 },
  { x: -5.5, z: 13.5, faceX: -5.5, faceZ: 11, workS: 0 },
  { x: -3.5, z: 13.5, faceX: -3.5, faceZ: 11, workS: 8 },
  { x: -5.5, z: 13.5, faceX: -5.5, faceZ: 11, workS: 0 },
  { x: -9.5, z: 13.5, faceX: -9.5, faceZ: 11, workS: 8 },
  { x: -5.5, z: 13.5, faceX: -5.5, faceZ: 11, workS: 0 }
];
var AMELIA_ROUTE = [
  { x: 13.5, z: 24.5, faceX: 13.5, faceZ: 27, workS: 8 },
  { x: 15.5, z: 24.5, faceX: 15.5, faceZ: 27.5, workS: 8 },
  { x: 17.5, z: 24.5, faceX: 17.5, faceZ: 27, workS: 8 },
  { x: 15.5, z: 24.5, faceX: 15.5, faceZ: 27.5, workS: 0 }
];
var COSTA_NPC_GRAPH = {
  nodes: { R: { x: 7.5, z: 16.5 }, H: { x: -5.5, z: 16.5 }, C: { x: -5.5, z: 13.5 }, E: { x: 18.5, z: 16.5 }, P2: { x: 18.5, z: 24.5 }, S: { x: 7.5, z: 26.5 }, Dout: { x: 4.5, z: 26.5 }, Din: { x: 2.5, z: 26.5 }, Bau: { x: 2.5, z: 27.5 } },
  edges: [["R", "H"], ["H", "C"], ["R", "E"], ["E", "P2"], ["R", "S"], ["S", "Dout"], ["Dout", "Din"], ["Din", "Bau"]],
  // `Bau` (ADR 0160, v106): onde o Bento alcança o baú da Casa 2
  doors: [{ a: "Dout", b: "Din", x: 3, y: 71, z: 26 }]
};
var COSTA_NPC_GRAPH_107 = {
  nodes: { ...COSTA_NPC_GRAPH.nodes, Cm: { x: 19.5, z: 16.5 }, Cn: { x: 19.5, z: 19.5 }, Co: { x: 19.5, z: 24.5 } },
  edges: [...COSTA_NPC_GRAPH.edges, ["E", "Cm"], ["Cm", "Cn"], ["Cn", "Co"], ["P2", "Co"]],
  doors: COSTA_NPC_GRAPH.doors
};
var TOME_ROUTE = [
  { x: 3.5, z: 16.5, faceX: 3.5, faceZ: 14, workS: 8 },
  { x: -0.5, z: 16.5, faceX: -0.5, faceZ: 14, workS: 8 },
  { x: -4.5, z: 16.5, faceX: -4.5, faceZ: 19, workS: 8 },
  { x: -0.5, z: 16.5, faceX: -0.5, faceZ: 19, workS: 0 }
];
var GASPAR_ROUTE = [
  { x: 10.5, z: 16.5, faceX: 10.5, faceZ: 14, workS: 6 },
  { x: 14.5, z: 16.5, faceX: 14.5, faceZ: 19, workS: 6 },
  { x: 18.5, z: 16.5, faceX: 21, faceZ: 16.5, workS: 6 },
  { x: 14.5, z: 16.5, faceX: 14.5, faceZ: 14, workS: 0 }
];
var COSTA_NPC_GRAPH_109 = {
  nodes: { ...COSTA_NPC_GRAPH_107.nodes, V1: { x: -5.5, z: 20.5 }, D1out: { x: -7.5, z: 20.5 }, D1in: { x: -7.5, z: 23.5 }, N1: { x: -9.5, z: 23.5 }, N2: { x: -9.5, z: 27.5 } },
  edges: [...COSTA_NPC_GRAPH_107.edges, ["H", "V1"], ["V1", "D1out"], ["D1out", "D1in"], ["D1in", "N1"], ["N1", "N2"]],
  doors: [...COSTA_NPC_GRAPH_107.doors, { a: "D1out", b: "D1in", x: -8, y: 71, z: 22 }]
};
var COSTA_NPC_GRAPH_111 = {
  nodes: { ...COSTA_NPC_GRAPH_109.nodes, T3s: { x: 10.5, z: 16.5 }, T3out: { x: 10.5, z: 8.5 }, T3in: { x: 13.5, z: 8.5 }, T3a: { x: 13.5, z: 9.5 }, T3t: { x: 16.5, z: 9.5 } },
  edges: [...COSTA_NPC_GRAPH_109.edges, ["R", "T3s"], ["T3s", "T3out"], ["T3out", "T3in"], ["T3in", "T3a"], ["T3a", "T3t"]],
  doors: [...COSTA_NPC_GRAPH_109.doors, { a: "T3out", b: "T3in", x: 12, y: 71, z: 8 }]
};
var GASPAR_HOME = { via: "N2", bed: { x: -10.5, y: 71.4527, z: 28.25, yaw: 0, floorY: 71, approach: { x: -9.5, z: 28.5 } } };
var TOME_HOME = { via: "N2", bed: { x: -8.5, y: 71.4527, z: 28.25, yaw: 0, floorY: 71, approach: { x: -9.5, z: 28.5 } } };
var BENTO_MEET = { via: "R", x: 6.5, z: 16.5, faceX: 8.5, faceZ: 16.5 };
var AMELIA_MEET = { via: "R", x: 8.5, z: 16.5, faceX: 6.5, faceZ: 16.5 };
var TOME_MEET = { via: "R", x: 4.5, z: 16.5, faceX: 6.5, faceZ: 16.5 };
var GASPAR_MEET = { via: "R", x: 10.5, z: 16.5, faceX: 8.5, faceZ: 16.5 };
var BENTO_HOME = { via: "Din", bed: { x: 0.5, y: 71.4527, z: 29.75, yaw: Math.PI, floorY: 71, approach: { x: 1.5, z: 28.5 } } };
var AMELIA_HOME = { via: "Din", bed: { x: 0.5, y: 71.4527, z: 23.25, yaw: 0, floorY: 71, approach: { x: 1.5, z: 23.5 } } };
var AMELIA_FEED = {
  pens: [COSTA_PLAN.cercados[0].caixa, COSTA_PLAN.cercados[1].caixa],
  reach: 4.5,
  target: 6,
  chest: { x: 2, y: 71, z: 29, node: "Bau" },
  stands: [
    { x: 13.5, z: 24.5, via: "P2" },
    { x: 15.5, z: 24.5, via: "P2" },
    { x: 17.5, z: 24.5, via: "P2" },
    { x: 22.5, z: 19.5, via: "Cn" },
    { x: 24.5, z: 19.5, via: "Cn" },
    { x: 26.5, z: 19.5, via: "Cn" },
    ...[22.5, 25.5, 28.5, 31.5].map((z) => ({ x: 19.5, z, via: "Co" }))
  ]
};
var BENTO_FARM = { plots: [COSTA_PLAN.talhoes[0].caixa, COSTA_PLAN.talhoes[1].caixa], y: 71, target: 6, via: "C", chest: { x: 2, y: 71, z: 29, node: "Bau" } };
var COSTA_PLANTIO = [COSTA_PLAN.talhoes[0].caixa, COSTA_PLAN.talhoes[1].caixa];
var COSTA_PENS = [{ pen: 0, kind: "galinha", n: 3 }, { pen: 0, kind: "porco", n: 1 }, { pen: 1, kind: "vaca", n: 2 }, { pen: 1, kind: "ovelha", n: 2 }];
var CostaGenerator = class extends OrvalisGenerator {
  costaTrees = null;
  campList = null;
  constructor(seed, version = COSTA_GENERATOR_VERSION) {
    super(seed, version);
  }
  /** A vila (ADR 0210): a caixa do muro. Vale em todas as versões da Costa (não muda o mapa). */
  flowerBlocked(x, z) {
    const [x0, z0, x1, z1] = COSTA_WALL_BOX;
    return x >= x0 - 1 && x <= x1 + 1 && z >= z0 - 1 && z <= z1 + 1;
  }
  // nada de flor dentro (nem colado ao) muro da aldeia
  get village() {
    const [x0, z0, x1, z1] = COSTA_WALL_BOX;
    return { x0, z0, x1, z1 };
  }
  /** A gruta da Costa (v110): uma só, nos quadrantes do norte (a montanha), longe do muro, das casas e dos acampamentos. */
  grutaQuadrants() {
    return [0, 1];
  }
  grutaMax() {
    return 1;
  }
  /** A entrada da mina (v118, ADR 0247): geometria pura de `mina.ts` sobre o chão natural da boca. */
  mineCache = null;
  get mine() {
    return this.mineCache ??= buildMine(COSTA_H[costaIdx(7, MINE.zMouth)]);
  }
  get hasMine() {
    return this.version >= 118;
  }
  /** A grande caverna (v119, ADR 0248): salão por mapa de altura sob a ilha, ligado à antecâmara por uma escada em espiral. */
  caveCache = null;
  get cave() {
    return this.caveCache ??= buildCave(this.seed, (x, z) => costaIn(x, z) ? COSTA_H[costaIdx(x, z)] : 0, this.version >= 120, this.version >= 121, this.version >= 123);
  }
  mazeCache;
  get maze() {
    return this.mazeCache ??= buildMaze(this.seed, 7.5, -35.5, this.version >= 123);
  }
  get hasMaze() {
    return this.version >= 121;
  }
  /** Onde a Rainha das Aranhas nasce e volta (centro da câmara do labirinto, pés; v122, ADR 0251). */
  get queen() {
    if (this.version < 122) return void 0;
    const c = this.maze.chamber;
    return { x: c.cx, y: c.floor, z: c.cz };
  }
  get hasCave() {
    return this.version >= 119;
  }
  /** Dentro do salão da caverna (ADR 0249): onde as aranhas nascem; a escada e a torre não contam. */
  inHall(x, y, z) {
    if (this.hasMaze && this.maze.spawnable(x, y, z)) return true;
    if (!this.hasCave) return false;
    const h = this.cave.hall(x, z);
    return !!h && y >= h.floor && y < h.ceil;
  }
  grutaAllowed(x, z) {
    if (this.hasMine && this.mine.inArea(x, z, 1)) return false;
    const [x0, z0, x1, z1] = COSTA_WALL_BOX;
    if (x >= x0 - 8 && x <= x1 + 8 && z >= z0 - 8 && z <= z1 + 8) return false;
    return !COSTA_CAMP_SITES.some((c) => Math.hypot(x - c.x, z - c.z) < 16);
  }
  /** Há acampamentos só a partir da versão 101. */
  get hasCamps() {
    return this.version >= 101;
  }
  /** Altura mediana (Y do topo natural) num raio de 5 em volta do centro: a altura da clareira. */
  campBase(cx, cz) {
    const hs = [];
    for (let dz = -5; dz <= 5; dz++) for (let dx = -5; dx <= 5; dx++) if (dx * dx + dz * dz <= 25 && costaIn(cx + dx, cz + dz)) hs.push(COSTA_H[costaIdx(cx + dx, cz + dz)]);
    hs.sort((a, b) => a - b);
    return hs[hs.length >> 1];
  }
  campAround(x, z, r) {
    if (!this.hasCamps) return null;
    for (const c of COSTA_CAMP_SITES) if (Math.hypot(x - c.x, z - c.z) <= r) return { ...c, y: this.campBase(c.x, c.z) };
    return null;
  }
  /** Os acampamentos (ADR 0147): a Fogueira (`x, y, z` = a célula dela) e os `CAMP_SIZE` lugares dos goblins na roda, nos pés (sobre a clareira). */
  /** As tochas das casas (ADR 0158), a partir da v105. */
  get lights() {
    return this.version >= 121 ? [...HOUSE_LIGHTS, ...this.mine.torches, ...this.cave.torches, ...this.maze.torches] : this.version >= 119 ? [...HOUSE_LIGHTS, ...this.mine.torches, ...this.cave.torches] : this.version >= 118 ? [...HOUSE_LIGHTS, ...this.mine.torches] : this.version >= 105 ? HOUSE_LIGHTS : void 0;
  }
  get camps() {
    if (!this.hasCamps) return void 0;
    if (!this.campList) {
      this.campList = COSTA_CAMP_SITES.map((c) => {
        const y = this.column(c.x, c.z).top + 1;
        const slots = Array.from({ length: CAMP_SIZE }, (_, i) => {
          const a = i / CAMP_SIZE * Math.PI * 2, sx = c.x + Math.round(Math.cos(a) * CAMP_RING_R), sz = c.z + Math.round(Math.sin(a) * CAMP_RING_R);
          return { x: sx, y: this.column(sx, sz).top + 1, z: sz };
        });
        return { id: c.id, x: c.x, y, z: c.z, slots };
      });
    }
    return this.campList;
  }
  /** Os NPCs da aldeia (ADR 0152 e 0154): o Bento Barrodoce na horta e a Amélia Barrodoce no cercado das galinhas, a partir da v102 (não mexe nos blocos: sala já aberta na v102 ganha o Bento). */
  get npcs() {
    if (this.version < 102) return void 0;
    const full = this.version >= 103;
    const at = (id, def, route, via, meet, home) => ({ id, def, x: route[0].x, y: this.column(Math.floor(route[0].x), Math.floor(route[0].z)).top + 1, z: route[0].z, route: route.map((s) => ({ ...s })), ...full ? { workVia: via, graph: COSTA_NPC_GRAPH, meet, home } : {} });
    const bento = at("npc:bento", "bento", BENTO_ROUTE, "C", BENTO_MEET, BENTO_HOME);
    if (this.version >= 106) bento.farm = BENTO_FARM;
    const amelia = at("npc:amelia", "amelia", AMELIA_ROUTE, "P2", AMELIA_MEET, AMELIA_HOME);
    if (this.version >= 107) {
      amelia.feed = AMELIA_FEED;
      amelia.graph = COSTA_NPC_GRAPH_107;
      bento.graph = COSTA_NPC_GRAPH_107;
    }
    if (this.version < 108) return [bento, amelia];
    const rota = (id, def, route, home, meet) => ({ id, def, x: route[0].x, y: this.column(Math.floor(route[0].x), Math.floor(route[0].z)).top + 1, z: route[0].z, route: route.map((s) => ({ ...s })), ...home ? { workVia: "R", graph: this.version >= 111 ? COSTA_NPC_GRAPH_111 : COSTA_NPC_GRAPH_109, home, ...meet ? { meet } : {} } : {} });
    const tome = rota("npc:tome", "tome", TOME_ROUTE, this.version >= 109 ? TOME_HOME : void 0, this.version >= 112 ? TOME_MEET : void 0), gaspar = rota("npc:gaspar", "gaspar", GASPAR_ROUTE, this.version >= 109 ? GASPAR_HOME : void 0, this.version >= 112 ? GASPAR_MEET : void 0);
    if (this.version >= 109) {
      const g = this.version >= 111 ? COSTA_NPC_GRAPH_111 : COSTA_NPC_GRAPH_109;
      bento.graph = g;
      amelia.graph = g;
    }
    return [bento, amelia, tome, gaspar];
  }
  /** Chegada no portão da praia (vão do muro em Z = 35, X 5–9), de frente para a aldeia (norte). */
  findArrival() {
    const g = COSTA_PLAN.portoes[1], x = (g.x[0] + g.x[1] + 1) / 2, z = g.z + 0.5, top = COSTA_H[costaIdx(Math.floor(x), g.z)];
    return { x, y: top + 1, z, yaw: 0, clearing: { x0: g.x[0], z0: g.z - 1, size: 3 } };
  }
  computeColumn(x, z) {
    if (!costaIn(x, z)) return { top: 44, surface: T.BEACH, sub: T.BEACH };
    const i = costaIdx(x, z), m = COSTA_M[i];
    let top = COSTA_H[i], trodden = false;
    const camp = m === 0 ? null : this.campAround(x, z, CAMP_BLEND_R);
    if (camp) {
      const d = Math.hypot(x - camp.x, z - camp.z);
      if (d <= CAMP_FLAT_R) {
        top = camp.y;
        trodden = true;
      } else top = Math.round(camp.y + (top - camp.y) * ((d - CAMP_FLAT_R) / (CAMP_BLEND_R - CAMP_FLAT_R)));
    }
    if (top <= LAKE_LAST_Y || m === 0 || m === 1) return { top, surface: T.BEACH, sub: T.BEACH };
    if (this.hasMine && this.mine.onTrail(x, z)) return { top, surface: T.PATH, sub: T.DIRT };
    if (trodden) return { top, surface: T.PATH, sub: T.DIRT };
    switch (m) {
      case 4:
        return { top, surface: T.STONE, sub: T.STONE };
      case 5:
        return { top, surface: T.PATH, sub: T.DIRT };
      case 6:
        return { top, surface: T.FARMLAND_DRY, sub: T.DIRT };
      // talhão arado, seco: a água é do jogador
      case 8:
        return { top, surface: T.PLANKS_OAK, sub: T.DIRT };
      // base edificável: só piso
      default:
        return { top, surface: T.GRASS, sub: T.DIRT };
    }
  }
  /** As árvores do mapa (só carvalho), indexadas pelas colunas que a copa ou o tronco pode tocar. */
  treesNear(x, z) {
    if (!this.costaTrees) {
      const m = /* @__PURE__ */ new Map();
      COSTA_PLAN.arvores.forEach(([tx, tz], n) => {
        if (this.campAround(tx, tz, CAMP_TREE_R)) return;
        if (this.hasMine && this.mine.inArea(tx, tz)) return;
        const t = { x: tx, z: tz, top: this.column(tx, tz).top, h: 4 + Math.floor(hash2(this.seed, n, 31) * 3), sp: "oak", seed: Math.floor(hash2(this.seed, n, 37) * 4294967296) };
        for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
          const k3 = cellKey(tx + dx, tz + dz);
          (m.get(k3) ?? m.set(k3, []).get(k3)).push(t);
        }
      });
      this.costaTrees = m;
    }
    return this.costaTrees.get(cellKey(x, z)) ?? NO_TREES;
  }
  /** Muro de pedra lisa (4 blocos), cercas e porteiras de carvalho por cima do terreno; o resto é o da base. */
  blockAt(x, y, z) {
    const k3 = cellKey(x, z);
    if (this.hasCamps && COSTA_CAMP_SITES.some((c) => c.x === x && c.z === z) && y === this.column(x, z).top + 1) return T.CAMPFIRE;
    if (this.version >= 102 && y > COSTA_PLAN.soloY) for (const b of COSTA_BUILDS) {
      const id = buildingBlockAt(b, x, y, z, this.version >= 113 ? 1 : 0) || (this.version >= 103 ? furnishingBlockAt(b, x, y, z) : 0) || (this.version >= 104 ? furnishingExtraAt(b, x, y, z) : 0) || (this.version >= 105 ? furnishingV105At(b, x, y, z) : 0);
      if (id) return id;
    }
    if (y >= COSTA_PLAN.muro.y[0] && y <= COSTA_PLAN.muro.y[1] && COSTA_WALL.has(k3)) return T.STONE_SMOOTH;
    const inMine = this.hasMine && this.mine.inArea(x, z, 1), mineId = inMine ? this.mine.blockAt(x, y, z) : 0;
    if (isWallTorch(mineId)) return mineId;
    if (this.hasCave && y <= 70) {
      const c = this.cave.blockAt(x, y, z);
      if (c !== -1) return c;
    }
    if (this.hasMaze && y <= MAZE.floor + MAZE.chamberHeight) {
      const m = this.maze.blockAt(x, y, z);
      if (m !== -1) return m;
    }
    if (inMine && (mineId !== 0 || this.mine.carved(x, y, z))) return mineId;
    if (y === COSTA_PLAN.cercas.yBase) {
      if (COSTA_FENCE.has(k3)) {
        const link = (cx, cz, axisX) => {
          const kk = cellKey(cx, cz);
          return COSTA_FENCE.has(kk) || COSTA_GATES.has(kk) && COSTA_GATE_X(cx, cz) === axisX;
        };
        return fenceId(0, (link(x, z - 1, false) ? WALL_N : 0) | (link(x + 1, z, true) ? WALL_E : 0) | (link(x, z + 1, false) ? WALL_S : 0) | (link(x - 1, z, true) ? WALL_W : 0));
      }
      if (COSTA_GATES.has(k3)) return gateId(0, COSTA_GATE_X(x, z) ? 0 : 1, false);
    }
    return super.blockAt(x, y, z);
  }
  /** A horta inicial (ADR 0144): cenoura no talhão 1 e batata no talhão 2, em xadrez (metade das células de terra arada), com idades sorteadas pela seed — umas maduras, outras crescendo. O talhão 3 fica livre. */
  get startCrops() {
    const out = [];
    for (const [n, species] of [[0, "cenoura"], [1, "batata"]]) {
      const [x0, z0, x1, z1] = COSTA_PLANTIO[n];
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
        if ((x + z) % 2 !== 0 || this.column(x, z).surface !== T.FARMLAND_DRY) continue;
        out.push({ x, y: this.column(x, z).top + 1, z, species, age: Math.floor(hash2(this.seed, x * 131 + z, 53 + n) * 8) });
      }
    }
    return out;
  }
  /** Animais da criação: dentro de cada cercado (a caixa do JSON sem a cerca), no pasto. */
  get farmFauna() {
    const out = [];
    for (const { pen, kind, n } of COSTA_PENS) {
      const [x0, z0, x1, z1] = COSTA_PLAN.cercados[pen].caixa, w = x1 - x0 - 1, d = z1 - z0 - 1;
      for (let i = 0; i < (this.version >= 106 ? Math.max(n, 2) : n); i++) {
        const x = x0 + 1 + Math.floor(hash2(this.seed, pen * 97 + i, 41 + kind.length) * w), z = z0 + 1 + Math.floor(hash2(this.seed, pen * 97 + i, 43 + kind.length) * d);
        out.push({ id: `fc${pen}_${kind}_${i}`, kind, x, y: this.column(x, z).top + 1, z });
      }
    }
    return out;
  }
};
var orvalisGeneratorFor = (seed, version) => isCostaVersion(version) ? new CostaGenerator(seed, version) : Number.isInteger(version) && version >= 1 && version <= ORVALIS_GENERATOR_VERSION ? new OrvalisGenerator(seed, version) : null;
var isCostaVersion = (v) => v === COSTA_LEGACY_VERSION || Number.isInteger(v) && v >= 101 && v <= COSTA_GENERATOR_VERSION;

// src/titan/lightning.ts
var LIGHTNING = { meanGapS: 25, minGapS: 6, minDist: 12, maxDist: 80, flashS: 0.35, boltS: 0.3, soundMps: 200, soundMaxDelayS: 5, flashFloor: 0.35, flashRange: 150 };
var nextGap = (rng) => LIGHTNING.minGapS + -Math.log(1 - Math.min(0.999, rng())) * (LIGHTNING.meanGapS - LIGHTNING.minGapS);
var newLightning = (rng) => ({ timer: nextGap(rng) });
function stepLightning(st, dt, storm, rng, centers, topY) {
  if (!storm || !centers.length) return null;
  st.timer -= dt;
  if (st.timer > 0) return null;
  st.timer = nextGap(rng);
  const c = centers[Math.floor(rng() * centers.length) % centers.length], a = rng() * Math.PI * 2, d = LIGHTNING.minDist + Math.sqrt(rng()) * (LIGHTNING.maxDist - LIGHTNING.minDist);
  const x = Math.floor(c.x + Math.cos(a) * d), z = Math.floor(c.z + Math.sin(a) * d);
  return { x, y: topY(x, z), z };
}

// src/titan/save.ts
var TITAN_SAVE_VERSION = 10;

// src/titan/light.ts
var LIGHT_MAX = 15;
var lightKey = (x, y, z) => ((x + 2048) * 4096 + (z + 2048)) * 512 + (y - Y_MIN);
var DIRS4 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
var LightStore = class _LightStore {
  sections = /* @__PURE__ */ new Map();
  static key(cx, cz, sy) {
    return ((cx + 2048) * 4096 + (cz + 2048)) * 32 + sy;
  }
  get(x, y, z) {
    const cx = x >> 4, cz = z >> 4, yy = y - Y_MIN, sy = yy >> 4;
    const a = this.sections.get(_LightStore.key(cx, cz, sy));
    if (!a) return 0;
    const i = ((yy & 15) << 4 | z & 15) << 4 | x & 15;
    const b = a[i >> 1];
    return i & 1 ? b >> 4 : b & 15;
  }
  set(x, y, z, v) {
    const cx = x >> 4, cz = z >> 4, yy = y - Y_MIN, sy = yy >> 4, k3 = _LightStore.key(cx, cz, sy);
    let a = this.sections.get(k3);
    if (!a) {
      if (v === 0) return;
      a = new Uint8Array(2048);
      this.sections.set(k3, a);
    }
    const i = ((yy & 15) << 4 | z & 15) << 4 | x & 15;
    a[i >> 1] = i & 1 ? a[i >> 1] & 15 | v << 4 : a[i >> 1] & 240 | v;
  }
  clear() {
    this.sections.clear();
  }
  /** Seções com alguma luz guardada (diagnóstico e testes). */
  get sectionCount() {
    return this.sections.size;
  }
};
var LightEngine = class {
  constructor(isOpaque, onChange = () => {
  }, inRegionXZ = (x, z) => inRegion(x, z)) {
    this.isOpaque = isOpaque;
    this.onChange = onChange;
    this.inRegionXZ = inRegionXZ;
  }
  isOpaque;
  onChange;
  inRegionXZ;
  store = new LightStore();
  ready = false;
  /** Durante o cálculo completo as mudanças não são avisadas. */
  silent = false;
  get(x, y, z) {
    return this.store.get(x, y, z);
  }
  inside(x, y, z) {
    return y >= Y_MIN && y <= Y_MAX && this.inRegionXZ(x, z);
  }
  put(x, y, z, v) {
    if (this.store.get(x, y, z) === v) return;
    this.store.set(x, y, z, v);
    if (!this.silent) this.onChange(x, y, z);
  }
  /** Fila de adição: espalha a luz das células da fila (cada uma com o nível que tinha ao entrar). */
  spread(q) {
    for (let h = 0; h < q.length; h += 4) {
      const x = q[h], y = q[h + 1], z = q[h + 2], l = q[h + 3];
      if (l <= 1) continue;
      for (const [dx, dy, dz] of DIRS4) {
        const nx = x + dx, ny = y + dy, nz = z + dz;
        if (!this.inside(nx, ny, nz) || this.isOpaque(nx, ny, nz) || this.store.get(nx, ny, nz) >= l - 1) continue;
        this.put(nx, ny, nz, l - 1);
        q.push(nx, ny, nz, l - 1);
      }
    }
  }
  /**
   * Fila de remoção: apaga a luz que dependia da célula (x, y, z) e, ao esbarrar em luz igual ou maior (outra lanterna!), a devolve à fila de
   * adição para preencher o que ficou escuro. Editar perto de 12 lanternas custa quase o mesmo que perto de 1.
   */
  removeFrom(x, y, z) {
    const old = this.store.get(x, y, z);
    if (old === 0) return;
    this.put(x, y, z, 0);
    const rq = [x, y, z, old], aq = [];
    for (let h = 0; h < rq.length; h += 4) {
      const cx = rq[h], cy = rq[h + 1], cz = rq[h + 2], lvl = rq[h + 3];
      for (const [dx, dy, dz] of DIRS4) {
        const nx = cx + dx, ny = cy + dy, nz = cz + dz;
        if (!this.inside(nx, ny, nz)) continue;
        const nl = this.store.get(nx, ny, nz);
        if (nl !== 0 && nl < lvl) {
          this.put(nx, ny, nz, 0);
          rq.push(nx, ny, nz, nl);
        } else if (nl >= lvl) aq.push(nx, ny, nz, nl);
      }
    }
    this.spread(aq);
  }
  /** Cálculo completo (abertura da partida): espalha a luz de todas as lanternas. Não avisa mudanças (nada foi desenhado ainda). */
  rebuild(lanterns) {
    this.store.clear();
    const q = [];
    for (const [x, y, z, lv = LIGHT_MAX] of lanterns) {
      this.store.set(x, y, z, Math.max(this.store.get(x, y, z), lv));
      q.push(x, y, z, lv);
    }
    this.silent = true;
    this.spread(q);
    this.silent = false;
    this.ready = true;
  }
  /** Um emissor (lanterna, nível 15; braseiro aceso, 13) foi colocado em (x, y, z). */
  sourceAdded(x, y, z, level = LIGHT_MAX) {
    if (!this.inside(x, y, z) || this.store.get(x, y, z) >= level) return;
    this.put(x, y, z, level);
    const q = [x, y, z, level];
    this.spread(q);
  }
  /** A lanterna de (x, y, z) foi retirada. */
  sourceRemoved(x, y, z) {
    this.removeFrom(x, y, z);
  }
  /** Um sólido passou a ocupar (x, y, z): a luz que passava por ali some e contorna. */
  blockPlaced(x, y, z) {
    this.removeFrom(x, y, z);
  }
  /** O sólido de (x, y, z) saiu: a luz das vizinhas entra na célula e segue. */
  blockRemoved(x, y, z) {
    const q = [];
    for (const [dx, dy, dz] of DIRS4) {
      const nx = x + dx, ny = y + dy, nz = z + dz;
      if (!this.inside(nx, ny, nz)) continue;
      const l = this.store.get(nx, ny, nz);
      if (l > 1) q.push(nx, ny, nz, l);
    }
    this.spread(q);
  }
};

// src/titan/skylight.ts
var SKY_MAX = 15;
var SCAN_MARGIN = 24;
var REACH2 = 16;
var SkyLight = class {
  constructor(w) {
    this.w = w;
    this.sx = w.x1 - w.x0;
    this.sz = w.z1 - w.z0;
    this.sy = w.yMax - w.yMin + 1;
    this.lv = new Uint8Array(this.sx * this.sz * this.sy);
    this.base = new Uint8Array(this.sx * this.sz * this.sy);
    this.scanTop = new Int16Array(this.sx * this.sz).fill(w.yMin);
  }
  w;
  sx;
  sz;
  sy;
  lv;
  /** O resultado só da varredura vertical de cada coluna (antes da inundação): `update` refaz só a coluna editada e copia o resto daqui, em vez de varrer ±16 colunas de novo. */
  base;
  /** Altura do primeiro nível implícito: acima de `scanTop[col]` vale 15. */
  scanTop;
  col(x, z) {
    return (z - this.w.z0) * this.sx + (x - this.w.x0);
  }
  cell(x, y, z) {
    return (y - this.w.yMin) * this.sx * this.sz + this.col(x, z);
  }
  inside(x, z) {
    return x >= this.w.x0 && x < this.w.x1 && z >= this.w.z0 && z < this.w.z1;
  }
  /** Nível do céu na célula (0–15). Fora da grade e acima do `scanTop` da coluna: 15. */
  at(x, y, z) {
    if (!this.inside(x, z) || y < this.w.yMin) return this.inside(x, z) ? 0 : SKY_MAX;
    if (y > this.w.yMax) return SKY_MAX;
    return y > this.scanTop[this.col(x, z)] ? SKY_MAX : this.lv[this.cell(x, y, z)];
  }
  /**
   * Conta inteira. `topHint(x, z)` = a altura do terreno na coluna (o topo da coluna gerada); `edited` = células editadas pelo jogador (só elas podem criar buracos abaixo do terreno, ou
   * blocos acima dele): cada uma sobe o `scanTop` da coluna até ela e entra como candidata de sombra.
   */
  compute(topHint, edited = []) {
    this.lv.fill(0);
    this.base.fill(0);
    for (let z = this.w.z0; z < this.w.z1; z++) for (let x = this.w.x0; x < this.w.x1; x++) this.scanTop[this.col(x, z)] = Math.min(this.w.yMax, Math.max(this.w.yMin, topHint(x, z)) + SCAN_MARGIN);
    for (const e of edited) {
      const [x, y, z] = e;
      if (!this.inside(x, z)) continue;
      const c = this.col(x, z);
      this.scanTop[c] = Math.min(this.w.yMax, Math.max(this.scanTop[c], y + SCAN_MARGIN));
    }
    const queue = [];
    for (let z = this.w.z0; z < this.w.z1; z++) for (let x = this.w.x0; x < this.w.x1; x++) this.sweep(x, z, this.w.yMin, queue);
    this.flood(queue, null);
  }
  /** Varre a coluna de cima para baixo até o primeiro bloco opaco, fixando níveis; empilha as células com nível ≥ 2 para a inundação. */
  sweep(x, z, yLow, queue) {
    let level = SKY_MAX;
    for (let y = this.scanTop[this.col(x, z)]; y >= this.w.yMin; y--) {
      const k3 = this.w.kind(x, y, z);
      if (k3 === 2) {
        this.lv[this.cell(x, y, z)] = 0;
        this.base[this.cell(x, y, z)] = 0;
        return;
      }
      if (k3 === 1 && level > 0) level--;
      if (y >= yLow) {
        const i = this.cell(x, y, z);
        this.lv[i] = level;
        this.base[i] = level;
        if (level >= 2) queue.push(x, y, z);
      }
    }
  }
  /** Inundação: cada célula passa `nível − 1` aos vizinhos não opacos (para baixo, o 15 desce inteiro); filtros tiram 1 a mais. `box` limita onde se escreve (a vizinhança refeita). */
  flood(queue, box) {
    const DIRS5 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    for (let head = 0; head < queue.length; head += 3) {
      const x = queue[head], y = queue[head + 1], z = queue[head + 2], v = this.lv[this.cell(x, y, z)];
      if (v < 2) continue;
      for (const [dx, dy, dz] of DIRS5) {
        const nx = x + dx, ny = y + dy, nz = z + dz;
        if (!this.inside(nx, nz) || ny < this.w.yMin || ny > this.w.yMax || ny > this.scanTop[this.col(nx, nz)]) continue;
        if (box && (nx < box.x0 || nx >= box.x1 || nz < box.z0 || nz >= box.z1 || ny < box.y0 || ny > box.y1)) continue;
        let nv = dy === -1 && v === SKY_MAX ? SKY_MAX : v - 1;
        const i = this.cell(nx, ny, nz);
        if (nv <= this.lv[i]) continue;
        const k3 = this.w.kind(nx, ny, nz);
        if (k3 === 2) continue;
        if (k3 === 1 && nv > 0) nv -= 1;
        if (nv > this.lv[i]) {
          this.lv[i] = nv;
          queue.push(nx, ny, nz);
        }
      }
    }
  }
  /**
   * Refaz a vizinhança depois que **uma** célula `(x, y, z)` mudou de classe (opaco, filtro ou transparente). Recalcula as colunas a ±16 em x e z, da primeira célula opaca abaixo de
   * `y` (menos 16) até o topo, e re-propaga a luz de fora da caixa para dentro.
   */
  update(x, y, z, onChange) {
    if (!this.inside(x, z) || y < this.w.yMin || y > this.w.yMax) return;
    const c = this.col(x, z);
    if (y + SCAN_MARGIN > this.scanTop[c]) this.scanTop[c] = Math.min(this.w.yMax, y + SCAN_MARGIN);
    let below = this.w.yMin;
    for (let yy = y - 1; yy >= this.w.yMin; yy--) if (this.w.kind(x, yy, z) === 2) {
      below = yy;
      break;
    }
    const box = { x0: Math.max(this.w.x0, x - REACH2), x1: Math.min(this.w.x1, x + REACH2 + 1), z0: Math.max(this.w.z0, z - REACH2), z1: Math.min(this.w.z1, z + REACH2 + 1), y0: Math.max(this.w.yMin, below - REACH2), y1: this.w.yMax };
    const before = onChange ? this.snapshot(box) : null;
    for (let yy = this.w.yMin; yy <= this.scanTop[c]; yy++) this.base[this.cell(x, yy, z)] = 0;
    this.sweep(x, z, this.w.yMin, []);
    const queue = [];
    for (let zz = box.z0; zz < box.z1; zz++) for (let xx = box.x0; xx < box.x1; xx++) for (let yy = box.y0; yy <= Math.min(box.y1, this.scanTop[this.col(xx, zz)]); yy++) {
      const i = this.cell(xx, yy, zz), b = this.base[i];
      this.lv[i] = b;
      if (b >= 2) queue.push(xx, yy, zz);
    }
    for (let zz = box.z0 - 1; zz <= box.z1; zz++) for (let xx = box.x0 - 1; xx <= box.x1; xx++) {
      if (!this.inside(xx, zz)) continue;
      const edgeXZ = xx < box.x0 || xx >= box.x1 || zz < box.z0 || zz >= box.z1;
      for (let yy = box.y0 - 1; yy <= Math.min(box.y1, this.scanTop[this.col(xx, zz)]); yy++) {
        if (yy < this.w.yMin) continue;
        if ((edgeXZ || yy < box.y0) && this.lv[this.cell(xx, yy, zz)] >= 2) queue.push(xx, yy, zz);
      }
    }
    this.flood(queue, box);
    if (before && onChange) {
      let i = 0;
      for (let zz = box.z0; zz < box.z1; zz++) for (let xx = box.x0; xx < box.x1; xx++) for (let yy = box.y0; yy <= Math.min(box.y1, this.scanTop[this.col(xx, zz)]); yy++) if (before[i++] !== this.lv[this.cell(xx, yy, zz)]) onChange(xx, yy, zz);
    }
  }
  /** Cópia dos níveis da caixa (na ordem em que `update` varre), para comparar depois. */
  snapshot(box) {
    let n = 0;
    for (let zz = box.z0; zz < box.z1; zz++) for (let xx = box.x0; xx < box.x1; xx++) n += Math.max(0, Math.min(box.y1, this.scanTop[this.col(xx, zz)]) - box.y0 + 1);
    const out = new Uint8Array(n);
    let i = 0;
    for (let zz = box.z0; zz < box.z1; zz++) for (let xx = box.x0; xx < box.x1; xx++) for (let yy = box.y0; yy <= Math.min(box.y1, this.scanTop[this.col(xx, zz)]); yy++) out[i++] = this.lv[this.cell(xx, yy, zz)];
    return out;
  }
};

// src/titan/volume.ts
var TitanVolume = class _TitanVolume {
  constructor(gen) {
    this.gen = gen;
    for (const l of gen.lights ?? []) this.emitters.set(lightKey(l.x, l.y, l.z), [l.x, l.y, l.z, lightLevelOf(l.id)]);
    for (const c of gen.camps ?? []) this.emitters.set(lightKey(c.x, c.y, c.z), [c.x, c.y, c.z, lightLevelOf(T.CAMPFIRE)]);
  }
  gen;
  /** Edições por chunk: índice da célula na coluna → id. */
  edits = /* @__PURE__ */ new Map();
  /** Chunks com edição ainda não gravada → revisão da última edição (sobe a cada `set` que muda o chunk). */
  dirty = /* @__PURE__ */ new Map();
  chunkRev = 0;
  /** Lanternas colocadas (as únicas fontes de luz) e o mapa de luz calculado sob demanda. */
  lanterns = /* @__PURE__ */ new Map();
  /** Todos os emissores de luz de bloco (lanterna e braseiro aceso, `lightLevelOf`): `[x, y, z, nível]`. As lanternas também ficam em `lanterns`, que desenha o modelo delas. */
  emitters = /* @__PURE__ */ new Map();
  /** Luz incremental em 4 bits por célula (ver `light.ts`); `ready` só depois da primeira consulta (cálculo completo sob demanda). */
  light$ = new LightEngine((x, y, z) => blocksLight(this.get(x, y, z)), (x, y, z) => this.markLightCell(x, y, z), (x, z) => this.gen.inRegion(x, z));
  /** Medição opcional do tempo de cada atualização do mapa de luz (ms): cálculo completo e cada edição. */
  onLightMs = null;
  /** Seções cuja luz mudou (só luz, sem edição de bloco), a refazer com orçamento por quadro. Chave numérica → `"cx,sy,cz"`. */
  lightTouched = /* @__PURE__ */ new Set();
  /** Chunks (e seções) tocados desde a última coleta pelo renderer. */
  touched = /* @__PURE__ */ new Set();
  /** Seções cuja luz mudou (refazer sem pressa, com orçamento). */
  lightOnly = /* @__PURE__ */ new Set();
  /** Revisão de cada seção: sobe a cada edição (descarta malhas antigas). */
  rev = /* @__PURE__ */ new Map();
  get seed() {
    return this.gen.seed;
  }
  /** Voxel efetivo (base + edições). Fora de Y: rocha-mãe abaixo, ar acima. */
  get(x, y, z) {
    if (y < Y_MIN) return T.BEDROCK;
    if (y > Y_MAX) return T.AIR;
    const e = this.edits.get(chunkKey(chunkOf(x), chunkOf(z)));
    if (e) {
      const v = e.get(columnIndex(localOf(x), y, localOf(z)));
      if (v !== void 0) return v;
    }
    return this.gen.blockAt(x, y, z);
  }
  /** Voxel da base, ignorando edições. */
  base(x, y, z) {
    return y < Y_MIN ? T.BEDROCK : y > Y_MAX ? T.AIR : this.gen.blockAt(x, y, z);
  }
  /** Colisão: sólido, mais uma parede invisível em volta da região de teste e a rocha-mãe. */
  solidForBody(x, y, z) {
    if (!this.gen.inRegion(x, z)) return true;
    return isSolid(this.get(x, y, z));
  }
  /** Altura sólida da célula para o corpo do jogador (0–1; a parede invisível em volta da região conta como cubo inteiro). */
  bodyHeight(x, y, z) {
    if (!this.gen.inRegion(x, z)) return 1;
    return blockHeight(this.get(x, y, z));
  }
  /** Caixas sólidas da célula (degrau e cadeira, ADR 0101) para o corpo, ou null (a parede invisível em volta da região é cubo inteiro). */
  bodyBoxes(x, y, z) {
    if (!this.gen.inRegion(x, z)) return null;
    const id = this.get(x, y, z);
    if (isGateOpen(id)) return null;
    const own = blockBoxes(id), tall = tallBoxes(this.get(x, y - 1, z));
    if (own) return tall ? [...own, ...tall] : own;
    return tall && !isSolid(id) ? tall : null;
  }
  /** Faixa `[baixo, topo]` ocupada na célula para o corpo (a parede invisível em volta da região conta como cubo inteiro). */
  bodySpan(x, y, z) {
    if (!this.gen.inRegion(x, z)) return [0, 1];
    return blockSpan(this.get(x, y, z));
  }
  /** Pode quebrar esta célula? Editável e alvo da mira (sólido ou lanterna); rocha-mãe e líquido não. */
  breakable(x, y, z) {
    return this.editable(x, y, z) && isTarget(this.get(x, y, z));
  }
  /** Pode editar esta célula? Dentro da região e do domínio Y, e nunca a rocha-mãe (Y = −64). */
  editable(x, y, z) {
    return this.gen.inRegion(x, z) && y > Y_MIN && y <= Y_MAX;
  }
  /** Gancho de edição (ADR 0104): a sala do servidor o usa para repassar cada célula mudada aos jogadores. Fora da sala fica nulo. */
  onSet = null;
  // ---- Fluxo da água (ADR 0218; só de execução, fora do save; `titan/water.ts`) ----
  /** Células de água em fluxo (chave "x,y,z" → nível 1–8); a água de `T.LAKE` fora daqui é fonte. */
  flow = /* @__PURE__ */ new Map();
  /** Células a reavaliar pelo fluxo. */
  waterPending = /* @__PURE__ */ new Map();
  waterScanned = false;
  waterAcc = 0;
  queueWater(x, y, z) {
    if (this.waterPending.size < 6e3) this.waterPending.set(`${x},${y},${z}`, [x, y, z]);
  }
  /** Fontes postas por edição (balde, buraco ao lado do lago): ao reabrir, voltam a fluir. */
  waterSeedsFromEdits() {
    const out = [];
    for (const [key2, cells] of this.edits) {
      const [cx, cz] = key2.split(",").map(Number);
      for (const [idx2, id] of cells) if (id === T.LAKE) {
        const u = unpackIndex(idx2);
        out.push([cx * 16 + u.lx, u.y, cz * 16 + u.lz]);
      }
    }
    return out;
  }
  /** Torna fonte uma célula de fluxo (balde despejado nela). */
  makeSource(x, y, z) {
    if (!this.flow.delete(`${x},${y},${z}`)) return false;
    this.queueWater(x, y, z);
    return true;
  }
  // ---- Mudas e árvores crescidas (ADR 0217) ----
  /** Mudas postas (chave "x,y,z"), mantidas por `set`; ao reabrir um arquivo vêm das edições (`saplingsFromEdits`). Só de execução. */
  saplings = /* @__PURE__ */ new Map();
  saplingScanned = false;
  /** Folhas **crescidas de uma muda** (chave "x,y,z"): decaem como as geradas (ADR 0217); vão no save (`header.grown`). */
  grownLeaves = /* @__PURE__ */ new Set();
  saplingsFromEdits() {
    const out = [];
    for (const [key2, cells] of this.edits) {
      const [cx, cz] = key2.split(",").map(Number);
      for (const [idx2, id] of cells) if (isSapling(id)) {
        const u = unpackIndex(idx2);
        out.push([cx * 16 + u.lx, u.y, cz * 16 + u.lz]);
      }
    }
    return out;
  }
  // ---- Decaimento das folhas (ADR 0167; só de execução, fora do save; `titan/leaves.ts`) ----
  /** Folhas geradas a vigiar (chave "x,y,z"). */
  leafWatch = /* @__PURE__ */ new Map();
  /** Se as toras já cortadas de um arquivo reaberto já foram lidas. */
  leafScanned = false;
  leafPending = [];
  /** Posições (x, y, z achatadas) de toras e folhas retiradas desde a última chamada. */
  takeLeafPending() {
    const p = this.leafPending;
    this.leafPending = [];
    return p;
  }
  /** Onde uma tora ou folha da base foi retirada por edição (para vigiar as folhas ao reabrir). */
  leafSeedsFromEdits() {
    const out = [];
    for (const [key2, cells] of this.edits) {
      const [cx, cz] = key2.split(",").map(Number);
      for (const [idx2, id] of cells) {
        if (isLog(id) || isLeaves(id)) continue;
        const u = unpackIndex(idx2), x = cx * 16 + u.lx, z = cz * 16 + u.lz, b = this.gen.blockAt(x, u.y, z);
        if (isLog(b) || isLeaves(b)) out.push([x, u.y, z]);
      }
    }
    return out;
  }
  /** Grava `id` na célula respeitando a regra de edição. Devolve se algo mudou. */
  set(x, y, z, id) {
    if (!this.editable(x, y, z)) return false;
    if (isWall(id)) id = wallId(wallMaskFor((a, b, c) => this.get(a, b, c), x, y, z));
    if (isFence(id)) id = fenceId(woodOf(id), fenceMaskFor((a, b, c) => this.get(a, b, c), x, y, z));
    const cx = chunkOf(x), cz = chunkOf(z);
    const key2 = chunkKey(cx, cz);
    const idx2 = columnIndex(localOf(x), y, localOf(z));
    const baseId = this.gen.blockAt(x, y, z);
    let e = this.edits.get(key2);
    const current = e?.get(idx2) ?? baseId;
    if (current === id) return false;
    if (id === baseId) {
      e?.delete(idx2);
      if (e && e.size === 0) this.edits.delete(key2);
    } else {
      if (!e) {
        e = /* @__PURE__ */ new Map();
        this.edits.set(key2, e);
      }
      e.set(idx2, id);
    }
    this.dirty.set(key2, ++this.chunkRev);
    if ((isLog(current) && !isLog(id) || isLeaves(current) && !isLeaves(id) && !isLog(id)) && this.leafPending.length < 6e3) this.leafPending.push(x, y, z);
    if (this.flow.size) this.flow.delete(`${x},${y},${z}`);
    if (current === T.LAKE || id === T.LAKE || [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, c]) => this.get(x + a, y + b, z + c) === T.LAKE)) {
      this.queueWater(x, y, z);
      for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) this.queueWater(x + a, y + b, z + c);
    }
    if (this.grownLeaves.size && !isLeaves(id)) this.grownLeaves.delete(`${x},${y},${z}`);
    if (isSapling(id)) this.saplings.set(`${x},${y},${z}`, [x, y, z]);
    else if (isSapling(current)) this.saplings.delete(`${x},${y},${z}`);
    this.markSections(x, y, z);
    this.updateLight(x, y, z, current, id);
    this.onSet?.(x, y, z, id);
    this.refreshWalls(x, y, z);
    return true;
  }
  /** Mureta vizinha (ADR 0110): depois de qualquer mudança na célula, as muretas dos quatro lados refazem a máscara de conexão (a edição passa por `set`, então a sala também repassa). */
  refreshWalls(x, y, z) {
    for (const [dx, dz] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const nx = x + dx, nz = z + dz, n = this.get(nx, y, nz);
      if (isWall(n) && n !== wallId(wallMaskFor((a, b, c) => this.get(a, b, c), nx, y, nz))) this.set(nx, y, nz, n);
      else if (isFence(n) && n !== fenceId(woodOf(n), fenceMaskFor((a, b, c) => this.get(a, b, c), nx, y, nz))) this.set(nx, y, nz, n);
    }
  }
  /**
   * Remove o sólido da célula: na bacia, a célula volta a ser líquida; fora dela, vira ar (remoção explícita se a base era sólida) — **salvo** se uma das quatro células vizinhas **do mesmo nível**
   * é líquido: então o espaço se enche de líquido (ADR 0099). Só vale para sólido removido (lanterna, escada e esteira não enchem).
   */
  remove(x, y, z) {
    const baseId = this.gen.blockAt(x, y, z), before = this.get(x, y, z);
    const floods = baseId !== T.LAKE && isSolid(before) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => this.get(x + dx, y, z + dz) === T.LAKE);
    return this.set(x, y, z, baseId === T.LAKE || floods || isWaterPlant(before) ? T.LAKE : T.AIR);
  }
  /** Coloca um sólido na célula (ar ou líquido; o líquido é deslocado, mas continua na base para voltar depois). */
  place(x, y, z, id) {
    if (!isSolid(id) && id !== T.LANTERN && !isMarco(id) && id !== T.MAT && !isLadder(id) && !isTorch(id) && !isCampfire(id) && !isSmallPlant(id)) return false;
    if (isOccupied(this.get(x, y, z))) return false;
    return this.set(x, y, z, id);
  }
  /** A seção da célula e as vizinhas do outro lado da borda (a malha de uma depende da outra): `"cx,sy,cz"`. */
  sectionsAround(x, y, z) {
    const cx = chunkOf(x), cz = chunkOf(z), sy = sectionOf(y);
    const lx = localOf(x), lz = localOf(z), ly = y - Y_MIN - sy * 16;
    const out = [`${cx},${sy},${cz}`];
    const add = (dcx, dsy, dcz) => {
      const s = sy + dsy;
      if (s >= 0 && s < 24) out.push(`${cx + dcx},${s},${cz + dcz}`);
    };
    if (lx === 0) add(-1, 0, 0);
    if (lx === 15) add(1, 0, 0);
    if (lz === 0) add(0, 0, -1);
    if (lz === 15) add(0, 0, 1);
    if (ly === 0) add(0, -1, 0);
    if (ly === 15) add(0, 1, 0);
    return out;
  }
  /** Marca as seções ao redor para refazer a malha (também quando só o nível do fluxo muda, ADR 0234). */
  markSections(x, y, z) {
    for (const k3 of this.sectionsAround(x, y, z)) {
      this.touched.add(k3);
      this.rev.set(k3, (this.rev.get(k3) ?? 0) + 1);
    }
  }
  /** Células editadas onde o gerador tem ar (obra posta por quem joga), com o id atual (ADR 0212: a vila adota obras de arquivos antigos). */
  editedOverAir() {
    const out = [];
    for (const [key2, cells] of this.edits) {
      const [cx, cz] = key2.split(",").map(Number);
      for (const [idx2, id] of cells) {
        const u = unpackIndex(idx2), x = cx * 16 + u.lx, z = cz * 16 + u.lz;
        if (id !== T.AIR && id !== T.LAKE && this.gen.blockAt(x, u.y, z) === T.AIR) out.push([x, u.y, z, id]);
      }
    }
    return out;
  }
  /** Seções com edição (e as vizinhas das bordas): entram na fila inicial do renderer, mesmo acima do relevo natural (ex.: construção em Y = 150 ao reabrir). */
  editedSections() {
    const out = /* @__PURE__ */ new Set();
    for (const [key2, cells] of this.edits) {
      const [cx, cz] = key2.split(",").map(Number);
      for (const idx2 of cells.keys()) {
        const u = unpackIndex(idx2);
        for (const k3 of this.sectionsAround(cx * 16 + u.lx, u.y, cz * 16 + u.lz)) out.add(k3);
      }
    }
    return [...out];
  }
  sectionRevision(cx, sy, cz) {
    return this.rev.get(`${cx},${sy},${cz}`) ?? 0;
  }
  /** Seções tocadas por edições desde a última chamada (`"cx,sy,cz"`). */
  takeTouched() {
    const out = [...this.touched];
    this.touched.clear();
    for (const k3 of out) this.lightOnly.delete(k3);
    return out;
  }
  /** Seções em que **só a luz** mudou (sem edição de bloco): a malha pode esperar uns quadros. As já devolvidas por `takeTouched` não repetem. */
  takeLightTouched() {
    const out = [...this.lightOnly];
    this.lightOnly.clear();
    return out;
  }
  // ---- Persistência ----
  /**
   * Chunks sujos, cada um com a **revisão** do instante da cópia (as edições vão copiadas: edições posteriores não entram nesta gravação).
   * Depois da confirmação, `markClean` limpa só a revisão confirmada.
   */
  dirtyChunks() {
    return [...this.dirty].map(([key2, rev]) => {
      const [cx, cz] = key2.split(",").map(Number);
      let edits = [...this.edits.get(key2) ?? []];
      if (this.flow.size) edits = edits.filter(([idx2]) => {
        const u = unpackIndex(idx2);
        return !this.flow.has(`${cx * 16 + u.lx},${u.y},${cz * 16 + u.lz}`);
      });
      return { cx, cz, rev, edits };
    });
  }
  /** Marca como gravada a revisão confirmada; um chunk editado de novo durante a gravação (revisão maior) continua pendente. */
  markClean(saved) {
    for (const k3 of saved) {
      const key2 = chunkKey(k3.cx, k3.cz);
      if (this.dirty.get(key2) === k3.rev) this.dirty.delete(key2);
    }
  }
  get hasDirty() {
    return this.dirty.size > 0;
  }
  /** Reaplica as edições gravadas sobre a base (na retomada). Entradas fora do domínio são descartadas. */
  load(chunks) {
    for (const c of chunks) {
      const m = /* @__PURE__ */ new Map();
      for (const [idx2, id] of c.edits) if (Number.isInteger(idx2) && idx2 >= 0 && idx2 < 384 * 256 && Number.isInteger(id) && id >= 0 && id <= T_MAX) m.set(idx2, id);
      if (m.size) this.edits.set(chunkKey(c.cx, c.cz), m);
      for (const [idx2, id] of m) {
        const md = modelOf(id);
        if (md) {
          const u = unpackIndex(idx2);
          const x = c.cx * 16 + u.lx, z = c.cz * 16 + u.lz;
          this.models[md.kind].set(lightKey(x, u.y, z), [x, u.y, z, md.turn]);
        }
      }
      for (const [idx2, id] of m) {
        const lv = lightLevelOf(id);
        if (!lv) continue;
        const u = unpackIndex(idx2);
        const x = c.cx * 16 + u.lx, z = c.cz * 16 + u.lz;
        this.emitters.set(lightKey(x, u.y, z), [x, u.y, z, lv]);
        if (id === T.LANTERN) this.lanterns.set(lightKey(x, u.y, z), [x, u.y, z]);
      }
    }
    this.light$.ready = false;
    this.lanternVersion++;
    this.modelVersion++;
  }
  // ---- Luz de lanterna ----
  /** Modelos 3D colocados (mesa, Marco de Margem, Painel de Junco): o renderer desenha uma instância por célula; `modelVersion` muda a cada peça posta, retirada ou carregada. */
  models = { florDenteDeLeao: /* @__PURE__ */ new Map(), florPapoula: /* @__PURE__ */ new Map(), florOrquidea: /* @__PURE__ */ new Map(), florMargarida: /* @__PURE__ */ new Map(), cogumeloVermelho: /* @__PURE__ */ new Map(), cogumeloAzul: /* @__PURE__ */ new Map(), teia: /* @__PURE__ */ new Map(), mudaCarvalho: /* @__PURE__ */ new Map(), mudaCerejeira: /* @__PURE__ */ new Map(), mudaBetula: /* @__PURE__ */ new Map(), workbench: /* @__PURE__ */ new Map(), marco: /* @__PURE__ */ new Map(), painel: /* @__PURE__ */ new Map(), escada: /* @__PURE__ */ new Map(), bau: /* @__PURE__ */ new Map(), bauO: /* @__PURE__ */ new Map(), bauC: /* @__PURE__ */ new Map(), bauB: /* @__PURE__ */ new Map(), cama: /* @__PURE__ */ new Map(), camaPalha: /* @__PURE__ */ new Map(), camaBranca: /* @__PURE__ */ new Map(), camaPalhaCerejeira: /* @__PURE__ */ new Map(), camaBrancaCerejeira: /* @__PURE__ */ new Map(), camaPalhaBetula: /* @__PURE__ */ new Map(), camaBrancaBetula: /* @__PURE__ */ new Map(), braseiro: /* @__PURE__ */ new Map(), braseiroAceso: /* @__PURE__ */ new Map(), degrau: /* @__PURE__ */ new Map(), degrauPedra: /* @__PURE__ */ new Map(), cadeira: /* @__PURE__ */ new Map(), porta: /* @__PURE__ */ new Map(), tocha: /* @__PURE__ */ new Map(), tochaParede: /* @__PURE__ */ new Map(), fogueira: /* @__PURE__ */ new Map(), ervaMarinha: /* @__PURE__ */ new Map(), ervaAlta: /* @__PURE__ */ new Map(), ervaAltaTopo: /* @__PURE__ */ new Map(), alga: /* @__PURE__ */ new Map(), algaTopo: /* @__PURE__ */ new Map(), ...Object.fromEntries(CORAL_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(WOOD_STAIR_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(FENCE_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(WOOD_DOOR_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(TRAPDOOR_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(GATE_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])), ...Object.fromEntries(MURETA_KINDS.map((k3) => [k3, /* @__PURE__ */ new Map()])) };
  modelVersion = 0;
  /** Cada peça: `[x, y, z, giro]` (giro 0–3 em quartos de volta ao redor de Y; o painel usa 0 = ao longo de X e 1 = ao longo de Z). */
  /** Registra um modelo que vem do **gerador** (a flora marinha, ADR 0135), descoberto quando a seção é malhada: os modelos editados entram por `set` e pelo carregamento; os da base, só aqui. Idempotente. */
  registerModelCell(x, y, z, id) {
    const md = modelOf(id);
    if (!md) return;
    const key2 = lightKey(x, y, z), m = this.models[md.kind];
    if (m.has(key2)) return;
    m.set(key2, [x, y, z, md.turn]);
    this.modelVersion++;
  }
  modelCells(kind) {
    return [...this.models[kind].values()];
  }
  workbenchCells() {
    return this.modelCells("workbench");
  }
  /** Há uma Mesa de Trabalho nesta célula? */
  isWorkbench(x, y, z) {
    return isWorkbench(this.get(x, y, z));
  }
  /** Muda a cada lanterna posta ou retirada (o renderer refaz as instâncias só então). */
  lanternVersion = 0;
  /** Há algum emissor de luz de bloco (lanterna ou braseiro aceso)? Sem emissor a malha não calcula o brilho. */
  get hasLanterns() {
    return this.emitters.size > 0;
  }
  lanternCells() {
    return [...this.lanterns.values()];
  }
  /**
   * Luz do céu (ADR 0123): 0–15 por célula, nas regras da Wiki (céu aberto 15, filtros −1, lados e para cima −1 por célula). O primeiro uso faz a conta inteira da região (o céu das colunas; o mundo gerado
   * não tem cavernas) e cada edição que muda a classe da célula (opaco, filtro, transparente) refaz só a vizinhança (`SkyLight.update`). Fora da região vale 15.
   */
  skyLight(x, y, z) {
    return (this.sky ??= this.buildSky()).at(x, y, z);
  }
  sky = null;
  /** Sobe a cada mudança real do céu depois de calculado: o renderer relê o céu das plantas (que não passam pelas instâncias de modelo). */
  skyRev = 0;
  static skyKind(id) {
    return blocksLight(id) ? 2 : isLeaves(id) || id === T.LAKE || isWaterPlant(id) ? 1 : 0;
  }
  buildSky() {
    const r = this.gen.region, sky = new SkyLight({ kind: (x, y, z) => _TitanVolume.skyKind(this.get(x, y, z)), x0: r.min, x1: r.max, z0: r.min, z1: r.max, yMin: Y_MIN, yMax: Y_MAX });
    const edited = [];
    for (const c of this.dirtyChunks()) for (const [idx2] of c.edits) {
      const u = unpackIndex(idx2);
      edited.push([c.cx * 16 + u.lx, u.y, c.cz * 16 + u.lz]);
    }
    sky.compute((x, z) => this.gen.column(x, z).top, edited);
    return sky;
  }
  /** Nível de luz (0–15) da célula. O primeiro uso faz o cálculo completo; depois a luz é mantida de forma incremental. */
  light(x, y, z) {
    if (!this.emitters.size) return 0;
    if (!this.light$.ready) {
      const t0 = this.onLightMs ? performance.now() : 0;
      this.light$.rebuild(this.emitters.values());
      this.onLightMs?.(performance.now() - t0);
    }
    return this.light$.get(x, y, z);
  }
  /**
   * Atualiza a luz depois de uma edição já aplicada (`before` → `after`): só propaga o que muda, e cada célula cuja luz mudou marca a sua seção
   * (e as vizinhas das bordas) para refazer a malha. Antes de o mapa existir (nada desenhado ainda) não há o que atualizar.
   */
  updateLight(x, y, z, before, after) {
    const key2 = lightKey(x, y, z);
    const mBefore = modelOf(before), mAfter = modelOf(after);
    if (mBefore) {
      this.models[mBefore.kind].delete(key2);
      this.modelVersion++;
    }
    if (mAfter) {
      this.models[mAfter.kind].set(key2, [x, y, z, mAfter.turn]);
      this.modelVersion++;
    }
    const wasLantern = before === T.LANTERN, isLantern = after === T.LANTERN;
    if (wasLantern && !isLantern) {
      this.lanterns.delete(key2);
      this.lanternVersion++;
    }
    if (isLantern && !wasLantern) {
      this.lanterns.set(key2, [x, y, z]);
      this.lanternVersion++;
    }
    if (this.sky && _TitanVolume.skyKind(before) !== _TitanVolume.skyKind(after)) {
      let moved = false;
      this.sky.update(x, y, z, (cx, cy, cz) => {
        moved = true;
        this.markLightCell(cx, cy, cz);
      });
      this.flushLightTouched();
      if (moved) {
        this.modelVersion++;
        this.skyRev++;
      }
    }
    const lvBefore = lightLevelOf(before), lvAfter = lightLevelOf(after);
    if (lvBefore !== lvAfter) {
      if (lvAfter) this.emitters.set(key2, [x, y, z, lvAfter]);
      else this.emitters.delete(key2);
    }
    if (!this.light$.ready) return;
    const t0 = this.onLightMs ? performance.now() : 0;
    if (lvBefore && !lvAfter) this.light$.sourceRemoved(x, y, z);
    const solidBefore = blocksLight(before), solidAfter = blocksLight(after);
    if (!solidBefore && solidAfter) this.light$.blockPlaced(x, y, z);
    else if (solidBefore && !solidAfter) this.light$.blockRemoved(x, y, z);
    if (lvAfter && lvAfter !== lvBefore) this.light$.sourceAdded(x, y, z, lvAfter);
    this.flushLightTouched();
    this.onLightMs?.(performance.now() - t0);
  }
  /** Uma célula mudou de nível de luz: as faces dos sólidos vizinhos leem esse valor, então a seção dela e as vizinhas da borda refazem a malha. */
  markLightCell(x, y, z) {
    const cx = x >> 4, cz = z >> 4, yy = y - Y_MIN, sy = yy >> 4, lx = x & 15, lz = z & 15, ly = yy & 15;
    const add = (dcx, dsy, dcz) => {
      const s = sy + dsy;
      if (s >= 0 && s < 24) this.lightTouched.add(((cx + dcx + 2048) * 4096 + (cz + dcz + 2048)) * 32 + s);
    };
    add(0, 0, 0);
    if (lx === 0) add(-1, 0, 0);
    if (lx === 15) add(1, 0, 0);
    if (lz === 0) add(0, 0, -1);
    if (lz === 15) add(0, 0, 1);
    if (ly === 0) add(0, -1, 0);
    if (ly === 15) add(0, 1, 0);
  }
  /** Passa as seções de luz alteradas para a revisão de malha (a revisão sobe; a lista de só-luz fica para o renderer pegar com orçamento). */
  flushLightTouched() {
    for (const n of this.lightTouched) {
      const s = n & 31, rest = Math.floor(n / 32), cz = rest % 4096 - 2048, cx = Math.floor(rest / 4096) - 2048;
      const k3 = `${cx},${s},${cz}`;
      this.rev.set(k3, (this.rev.get(k3) ?? 0) + 1);
      this.lightOnly.add(k3);
    }
    this.lightTouched.clear();
  }
  /** Quantas edições o volume guarda (testes e diagnóstico). */
  get editCount() {
    let n = 0;
    for (const m of this.edits.values()) n += m.size;
    return n;
  }
};

// src/titan/session.ts
var stateRev = (s) => s.inventory.rev + s.collectedRev + s.dropsRev + s.metaRev;
var reedId = (x, y, z) => `reed:${x},${y},${z}`;
function makeItems(s) {
  const all = [...s.volume.gen.surfaceItems, ...s.volume.gen.dryReeds, ...s.volume.gen.plates];
  const key2 = (x, y, z) => `${x},${y},${z}`;
  const byCell = new Map(all.map((i) => [key2(i.x, i.y, i.z), i.id]));
  let reeds = null;
  const reedAt = (x, y, z) => {
    if (!reeds) {
      const gen = s.volume.gen;
      const list = gen.version >= 4 ? gen.reeds : s.grants.ember ? gen.reedsFor(s.grants.ember[0], s.grants.ember[2]) : [];
      reeds = new Map(list.map((r) => [key2(r.x, r.y, r.z), reedId(r.x, r.y, r.z)]));
    }
    const id = reeds.get(key2(x, y, z));
    return id && !s.collected.has(id) && s.volume.get(x, y, z) === T.AIR && isSolid(s.volume.get(x, y - 1, z)) ? id : null;
  };
  let nuts = null;
  const nutAt = (x, y, z) => {
    if (!nuts) nuts = new Map(s.volume.gen.nutPlants.map((n) => [key2(n.x, n.y, n.z), nutId(n.x, n.y, n.z)]));
    const id = nuts.get(key2(x, y, z));
    return id && !s.regrow.has(id) && s.volume.get(x, y, z) === T.AIR && isSolid(s.volume.get(x, y - 1, z)) ? id : null;
  };
  return {
    at: (x, y, z) => {
      const id = byCell.get(key2(x, y, z));
      return id && !s.collected.has(id) ? id : reedAt(x, y, z) ?? nutAt(x, y, z) ?? (s.crops.has(cropKey(x, y, z)) ? cropId(x, y, z) : null);
    },
    remaining: () => all.filter((i) => !s.collected.has(i.id))
  };
}
function validFurnaces(raw, vol) {
  const out = /* @__PURE__ */ new Map();
  if (!raw || typeof raw !== "object") return out;
  for (const [k3, v] of Object.entries(raw)) {
    const m = /^(-?\d+),(-?\d+),(-?\d+)$/.exec(k3);
    if (!m) continue;
    const b = vol.get(Number(m[1]), Number(m[2]), Number(m[3]));
    const rules = rulesOf(b);
    if (rules) out.set(k3, furnaceFromData(v, rules));
  }
  return out;
}
function validSpawn(raw, vol) {
  const p = raw;
  if (!p || ![p.x, p.y, p.z].every((v) => Number.isInteger(v))) return null;
  const x = p.x, y = p.y, z = p.z;
  return isBedFoot(vol.get(x, y, z)) ? { x, y, z } : null;
}
function validChests(raw, vol) {
  const out = /* @__PURE__ */ new Map();
  if (!raw || typeof raw !== "object") return out;
  for (const [k3, v] of Object.entries(raw)) {
    const m = /^(-?\d+),(-?\d+),(-?\d+)$/.exec(k3);
    const id = m ? vol.get(Number(m[1]), Number(m[2]), Number(m[3])) : 0;
    if (!m || !isChest(id)) continue;
    const c = chestFromData(v, chestSlotsOf(id));
    if (!chestIsEmpty(c)) out.set(k3, c);
  }
  return out;
}
function tickFurnaces(s, dt) {
  let any = false;
  for (const [k3, f] of s.furnaces) {
    const [x, y, z] = k3.split(",").map(Number), cur = s.volume.get(x, y, z), rules = rulesOf(cur);
    if (!rules) continue;
    const r = tickFurnace(f, dt, rules);
    if (!r.changed) continue;
    any = true;
    s.metaRev++;
    const lit = showsLit(f, rules);
    const want = isFurnace(cur) ? furnaceId(furnaceTurn(cur), lit) : lit ? T.BRAZIER_LIT : T.BRAZIER;
    if (cur !== want) s.volume.set(x, y, z, want);
  }
  return any;
}
function validRespawn(raw, ids) {
  const out = /* @__PURE__ */ new Map();
  if (!raw || typeof raw !== "object") return out;
  for (const [k3, v] of Object.entries(raw)) if (ids.has(k3) && typeof v === "number" && Number.isFinite(v) && v > 0) out.set(k3, Math.min(v, 3600));
  return out;
}
var cropsToData = (crops) => Object.fromEntries([...crops.values()].map((c) => [cropKey(c.x, c.y, c.z), c.species === "junco" ? c.age : { s: c.species, a: c.age, ...c.dir !== void 0 ? { d: c.dir } : {} }]));
function validCrops(raw, vol, saveVersion) {
  const out = /* @__PURE__ */ new Map();
  if (!raw || typeof raw !== "object") return out;
  for (const [k3, v] of Object.entries(raw)) {
    const m = /^(-?\d+),(-?\d+),(-?\d+)$/.exec(k3);
    const tag = v && typeof v === "object" ? v.s : void 0, other = typeof tag === "string" && (tag === "noz" || GARDEN_SPECIES.includes(tag));
    const age0 = other ? v.a : v;
    if (!m || typeof age0 !== "number" || !Number.isInteger(age0) || age0 < 0) continue;
    const species0 = other ? tag : "junco", age = saveVersion < 7 && isEightAge(species0) && age0 <= 2 ? [0, 3, 7][age0] : age0;
    const [x, y, z] = [Number(m[1]), Number(m[2]), Number(m[3])], species = species0, below = vol.get(x, y - 1, z), kind = soilKindFor(species, below);
    const d = other ? v.d : void 0, dir = isStem(species) && age >= STEM_MAX_AGE && typeof d === "number" && Number.isInteger(d) && d >= 0 && d <= 3 ? d : void 0;
    if (kind && plantableSoil(species, below) && vol.get(x, y, z) === T.AIR && vol.gen.inRegion(x, z) && age <= maxAgeOf(species, kind)) out.set(k3, { x, y, z, age, species, ...dir !== void 0 ? { dir } : {} });
  }
  return out;
}
function validRegrow(raw) {
  const out = /* @__PURE__ */ new Map();
  if (!raw || typeof raw !== "object") return out;
  for (const [id, v] of Object.entries(raw)) if (parseNutId(id) && typeof v === "number" && Number.isFinite(v) && v > 0) out.set(id, Math.min(v, NUT_REGROW_S));
  return out;
}
function validDrops(raw, gen) {
  const out = /* @__PURE__ */ new Map();
  if (!Array.isArray(raw)) return out;
  for (const d of raw) {
    if (!d || typeof d.id !== "string" || !isItem(d.item) || ![d.x, d.y, d.z].every(Number.isInteger) || !(d.y > Y_MIN && d.y <= Y_MAX) || !gen.inRegion(d.x, d.z)) continue;
    const count = d.count === void 0 ? void 0 : Number.isInteger(d.count) && d.count >= 1 && d.count <= 64 ? d.count : null;
    if (count === null) continue;
    const max = maxDurability(d.item), wear = max !== null && Number.isInteger(d.wear) && d.wear >= 1 && d.wear < max ? d.wear : void 0;
    out.set(d.id, { id: d.id, item: d.item, ...count && count > 1 ? { count } : {}, ...wear ? { wear } : {}, x: d.x, y: d.y, z: d.z });
  }
  return out;
}
var generatorFor = (seed, version) => version >= 1 && version <= GENERATOR_VERSION && Number.isInteger(version) ? new TitanGenerator(seed, version) : null;
var creaturesFor = (gen) => creatureSpecs(gen).map((sp) => newFromSpec(sp, gen.seed));
var faunaFor = (gen) => newFaunaFromSpecs(faunaSpecs(gen), gen.seed);
function faunaFromSave(raw, gen, vol) {
  if (!hasFauna(gen)) return [];
  const saved = faunaFromData(raw, gen.seed, (x, z) => gen.inRegion(x, z));
  if (!saved) return faunaFor(gen);
  for (const f of saved) {
    let y = Math.floor(f.body.y + 0.01);
    const x = Math.floor(f.body.x), z = Math.floor(f.body.z);
    while (y < Y_MAX && isSolid(vol.get(x, y, z))) y++;
    if (y > f.body.y) {
      f.body.y = y;
      f.body.vy = 0;
    }
  }
  return saved;
}
function fresh(gen) {
  const volume = new TitanVolume(gen);
  const a = gen.arrival;
  const collected = /* @__PURE__ */ new Set();
  const regrow = /* @__PURE__ */ new Map();
  const crops = /* @__PURE__ */ new Map();
  for (const c of gen.startCrops ?? []) crops.set(cropKey(c.x, c.y, c.z), { x: c.x, y: c.y, z: c.z, age: c.age, species: c.species });
  const grants = {};
  const s = { seed: gen.seed, volume, body: newBody(a.x, a.y, a.z), yaw: a.yaw, pitch: -0.12, selected: 0, resumed: false, relocated: false, time: START_FRAC, days: 0, weather: newWeather(Math.random), inventory: Inventory.starting(), collected, collectedRev: 0, regrow, crops, furnaces: /* @__PURE__ */ new Map(), chests: /* @__PURE__ */ new Map(), spawn: null, respawn: /* @__PURE__ */ new Map(), creatures: creaturesFor(gen), fauna: faunaFor(gen), arrows: [], grunhos: newGrunhosFromSpecs(grunhoSpecs(gen), gen.seed), npcs: newNpcsFromSpecs(npcSpecs(gen), gen.seed, START_FRAC), savedStateRev: -1, drops: /* @__PURE__ */ new Map(), dropFx: /* @__PURE__ */ new Map(), fishing: null, coralWatch: /* @__PURE__ */ new Map(), boats: [], boatRide: null, dropsRev: 0, vitals: newVitals(), hero: newHero(), heroFx: [], known: /* @__PURE__ */ new Set(), grants, metaRev: 0, items: makeItems({ volume, collected, grants, regrow, crops }) };
  return s;
}
function resume(gen, save) {
  const volume = new TitanVolume(gen);
  volume.load(save.chunks);
  const a = gen.arrival;
  const p = save.header.player;
  const safe = safePosition(volume, p, a);
  const moved = Math.abs(safe.x - p.x) > 1e-6 || Math.abs(safe.y - p.y) > 1e-6 || Math.abs(safe.z - p.z) > 1e-6;
  const inv = save.header.inventory ? Inventory.fromData(save.header.inventory.bag) : Inventory.starting();
  const revBefore = inv.rev;
  const converted = save.header.v < 4 ? inv.convertItem(Item.CAPSULE, Item.EMBER) : 0;
  inv.returnCraft();
  inv.returnBench();
  const collected = new Set((save.header.inventory?.collected ?? []).filter((x) => typeof x === "string"));
  const grants = {};
  const g = save.header.grants?.ember;
  if (Array.isArray(g) && g.length === 3 && g.every(Number.isInteger)) grants.ember = [g[0], g[1], g[2]];
  loadGrown(volume, save.header.grown);
  const regrow = validRegrow(save.header.regrow);
  const crops = validCrops(save.header.crops, volume, save.header.v);
  const respawn = validRespawn(save.header.respawn, new Set(creatureSpecs(gen).map((c) => c.id)));
  const known = new Set((save.header.recipes ?? []).filter((x) => typeof x === "string"));
  const s = { seed: gen.seed, volume, body: newBody(safe.x, safe.y, safe.z), yaw: p.yaw, pitch: p.pitch, selected: Math.max(0, Math.min(HOTBAR - 1, save.header.selected | 0)), resumed: true, relocated: moved, time: validDay(save.header.time), days: Number.isInteger(save.header.days) && save.header.days >= 0 ? save.header.days : 0, weather: weatherFromData(save.header.weather, Math.random), inventory: inv, collected, collectedRev: 0, regrow, crops, furnaces: validFurnaces(save.header.furnaces, volume), chests: validChests(save.header.chests, volume), spawn: validSpawn(save.header.spawn, volume), respawn, creatures: creaturesFor(gen).filter((c) => !respawn.has(c.id)), fauna: faunaFromSave(save.header.fauna, gen, volume), arrows: [], grunhos: newGrunhosFromSpecs(grunhoSpecs(gen), gen.seed), npcs: newNpcsFromSpecs(npcSpecs(gen), gen.seed, validDay(save.header.time)), savedStateRev: -1, drops: validDrops(save.header.drops, gen), dropFx: /* @__PURE__ */ new Map(), fishing: null, coralWatch: /* @__PURE__ */ new Map(), boats: boatsFromData(save.header.boats), boatRide: null, dropsRev: 0, known, grants, metaRev: 0, vitals: vitalsFromData(save.header.vitals), hero: heroFromData(save.header.hero), heroFx: [], items: makeItems({ volume, collected, grants, regrow, crops }) };
  const granted = gen.version < 4 && !grants.ember ? grantEmber(s) : false;
  discoverRecipes(s);
  const clean = save.header.inventory && inv.rev === revBefore && !converted && !granted && save.header.v >= TITAN_SAVE_VERSION;
  s.savedStateRev = clean ? stateRev(s) : -1;
  applyHeroBonuses(s);
  return s;
}
function grantEmber(s) {
  const gen = s.volume.gen, v = s.volume;
  for (const c of [...gen.planEmber(), ...gen.planEmber(false)]) {
    const y = gen.column(c.x, c.z).top;
    if (v.get(c.x, y, c.z) !== gen.blockAt(c.x, y, c.z) || v.get(c.x, y + 1, c.z) !== T.AIR || s.drops.has(`v:${c.x},${y},${c.z}`)) continue;
    if (!v.set(c.x, y, c.z, T.EMBER)) continue;
    s.grants.ember = [c.x, y, c.z];
    s.metaRev++;
    return true;
  }
  return false;
}
function discoverRecipes(s) {
  const out = [];
  const hasBench = s.inventory.total(Item.WORKBENCH) > 0 || s.volume.workbenchCells().length > 0;
  const add = (id, cond) => {
    if (cond && !s.known.has(id)) {
      s.known.add(id);
      out.push(id);
    }
  };
  const hasWood = [Item.LOG_OAK, Item.LOG_CHERRY, Item.LOG_BIRCH, Item.TABUA_CARVALHO, Item.TABUA_CEREJEIRA, Item.TABUA_BETULA, Item.HASTE].some((i) => s.inventory.total(i) > 0);
  add("bancada", hasBench || s.inventory.total(Item.MESA_CARPINTARIA) > 0);
  add("mesa", s.inventory.total(Item.DARK_ROCK) > 0 || hasBench || hasWood);
  add("braseiro", s.inventory.total(Item.COPPER_SHARD) > 0 || s.inventory.total(Item.COPPER_INGOT) > 0 || s.inventory.total(Item.BRAZIER) > 0 || s.furnaces.size > 0);
  if (out.length) s.metaRev++;
  return out;
}
function tickRegrow(s, dt) {
  let ripened = false;
  for (const [id, left] of [...s.regrow]) {
    const rest = left - dt;
    if (rest <= 0) {
      s.regrow.delete(id);
      ripened = true;
    } else s.regrow.set(id, rest);
  }
  return ripened;
}
var isRaining = (s) => s.weather.raining && hasWeather(s.volume.gen.world);
var isStorming = (s) => isRaining(s) && s.weather.thunder;
function columnTop(v, x, z) {
  for (let y = Y_MAX; y >= Y_MIN; y--) if (v.get(x, y, z) !== T.AIR) return y + 1;
  return -63;
}
function tickWeather(s, dt, rng) {
  return hasWeather(s.volume.gen.world) && stepWeather(s.weather, dt, rng);
}
function skyOpenAbove(s, x, y, z) {
  for (let yy = y + 1; yy <= Y_MAX; yy++) if (isSolid(s.volume.get(x, yy, z))) return false;
  return true;
}
function cropLight(s, x, y, z) {
  return Math.max(skyOpenAbove(s, x, y, z) ? skyAt(s.time, "titan", isRaining(s) ? 1 : 0).ambient * 15 : 0, s.volume.light(x, y + 1, z));
}
function tickCrops(s, dt, rng, near) {
  let changed = false;
  const pTick = 1 - Math.exp(-dt / CROP_TICK_MEAN_S);
  for (const c of s.crops.values()) {
    if (Math.hypot(c.x + 0.5 - near.x, c.z + 0.5 - near.z) > CROP_SIM_RADIUS || rng() >= pTick) continue;
    const kindAt = (dx, dz) => soilKindFor(c.species, s.volume.get(c.x + dx, c.y - 1, c.z + dz));
    if (isGarden(c.species)) {
      const below = s.volume.get(c.x, c.y - 1, c.z), wet2 = isHydrated(s.volume, c.x, c.y - 1, c.z) || isRaining(s) && skyOpenAbove(s, c.x, c.y - 1, c.z);
      if (below === T.FARMLAND_DRY && wet2) {
        s.volume.set(c.x, c.y - 1, c.z, T.FARMLAND_WET);
        changed = true;
      } else if (below === T.FARMLAND_WET && !wet2) {
        s.volume.set(c.x, c.y - 1, c.z, T.FARMLAND_DRY);
        changed = true;
      }
    }
    const self = kindAt(0, 0);
    const sameAt = (dx, dz) => !!self && s.crops.get(cropKey(c.x + dx, c.y, c.z + dz))?.species === c.species && kindAt(dx, dz) === self;
    const light = cropLight(s, c.x, c.y, c.z);
    if (randomTick(c, { soilAt: kindAt, sameAt, light }, rng)) {
      changed = true;
      s.metaRev++;
    }
    if (isStem(c.species)) {
      if (c.dir !== void 0) {
        const [dx, dz] = STEM_DIRS[c.dir];
        if (s.volume.get(c.x + dx, c.y, c.z + dz) !== FRUIT_BLOCK[c.species]) {
          delete c.dir;
          changed = true;
          s.metaRev++;
        }
      } else {
        let pts = growthPoints(kindAt);
        if (crowded(sameAt)) pts *= 0.5;
        const dir = stemFruitTick(c, pts, light, rng, (d) => {
          const [dx, dz] = STEM_DIRS[d], fx = c.x + dx, fz = c.z + dz;
          return s.volume.get(fx, c.y, fz) === T.AIR && fruitGround(s.volume.get(fx, c.y - 1, fz)) && !s.crops.has(cropKey(fx, c.y, fz)) && s.items.at(fx, c.y, fz) === null;
        });
        if (dir !== null) {
          const [dx, dz] = STEM_DIRS[dir];
          s.volume.set(c.x + dx, c.y, c.z + dz, FRUIT_BLOCK[c.species]);
          c.dir = dir;
          changed = true;
          s.metaRev++;
        }
      }
    }
  }
  return changed;
}
var grownOf = (v) => {
  const out = [];
  for (const key2 of v.grownLeaves) {
    const [x, y, z] = key2.split(",").map(Number);
    if (isLeaves(v.get(x, y, z))) out.push(x, y, z);
  }
  return out;
};
function loadGrown(v, raw) {
  if (!Array.isArray(raw)) return;
  for (let i = 0; i + 2 < raw.length && i < 3e4; i += 3) {
    const [x, y, z] = [raw[i], raw[i + 1], raw[i + 2]];
    if (Number.isInteger(x) && Number.isInteger(y) && Number.isInteger(z)) v.grownLeaves.add(`${x},${y},${z}`);
  }
}
function headerOf(s) {
  return { v: TITAN_SAVE_VERSION, world: s.volume.gen.world, seed: s.seed, generatorVersion: s.volume.gen.version, savedAt: Date.now(), player: { x: s.body.x, y: s.body.y, z: s.body.z, yaw: s.yaw, pitch: s.pitch }, selected: s.selected, time: s.time, days: s.days, ...hasWeather(s.volume.gen.world) ? { weather: weatherToData(s.weather) } : {}, ...hasFauna(s.volume.gen) ? { fauna: faunaToData(s.fauna) } : {}, ...s.boats.length ? { boats: boatsToData(s.boats) } : {}, inventory: { bag: s.inventory.toData(), collected: [...s.collected].sort() }, recipes: [...s.known].sort(), grants: s.grants.ember ? { ember: s.grants.ember } : void 0, drops: [...s.drops.values()].sort((a, b) => a.id < b.id ? -1 : 1), vitals: vitalsToData(s.vitals), ...s.hero.level > 1 || s.hero.xp > 0 || s.hero.stats.kills + s.hero.stats.ores + s.hero.stats.crops + s.hero.stats.fish + s.hero.stats.crafts > 0 ? { hero: heroToData(s.hero) } : {}, ...s.respawn.size ? { respawn: Object.fromEntries(s.respawn) } : {}, ...s.spawn ? { spawn: s.spawn } : {}, ...s.chests.size ? { chests: Object.fromEntries([...s.chests].filter(([, c]) => !chestIsEmpty(c)).map(([k3, c]) => [k3, chestToData(c)])) } : {}, ...s.furnaces.size ? { furnaces: Object.fromEntries([...s.furnaces].map(([k3, f]) => [k3, furnaceToData(f)])) } : {}, ...s.regrow.size ? { regrow: Object.fromEntries([...s.regrow].map(([id, t]) => [id, Math.round(t * 10) / 10])) } : {}, ...s.crops.size ? { crops: cropsToData(s.crops) } : {}, ...grownOf(s.volume).length ? { grown: grownOf(s.volume) } : {} };
}

// src/titan/saplings.ts
var SAPLING = { grow: 1 / 14, light: 9 };
var SPECIES = ["oak", "cherry", "birch"];
function treeOfSapling(seed, x, y, z, id) {
  const sp = SPECIES[id - T.SAPLING_OAK], cell = Math.imul(x, 73856093) ^ Math.imul(z, 83492791) | 0;
  return { x, z, top: y - 1, h: 4 + Math.floor(hash2(seed + 31, cell, y) * 3) + (sp === "birch" ? 1 : 0), sp, seed: Math.floor(hash2(seed + 37, cell, y) * 4294967296) };
}
function growTree(s, x, y, z) {
  const v = s.volume, id = v.get(x, y, z);
  if (!isSapling(id) || !saplingSoil(v.get(x, y - 1, z))) return false;
  const t = treeOfSapling(s.seed, x, y, z, id);
  for (let yy = y; yy <= t.top + t.h + 1; yy++) {
    const c = v.get(x, yy, z);
    if (!(c === T.AIR || isLeaves(c) || yy === y && isSapling(c))) return false;
  }
  const cells = [];
  for (let dy = 1; dy <= t.h + 2; dy++) for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
    const b = treeBlockOf(t, x + dx, t.top + dy, z + dz);
    if (!b) continue;
    const cur = v.get(x + dx, t.top + dy, z + dz);
    if (isLog(b) ? !(cur === T.AIR || isLeaves(cur) || isSapling(cur)) : cur !== T.AIR) continue;
    if (!v.editable(x + dx, t.top + dy, z + dz)) {
      if (isLog(b)) return false;
      continue;
    }
    cells.push([x + dx, t.top + dy, z + dz, b]);
  }
  for (const [cx, cy, cz, b] of cells) {
    if (isLog(b)) v.set(cx, cy, cz, LOG[t.sp]);
  }
  for (const [cx, cy, cz, b] of cells) if (!isLog(b) && v.set(cx, cy, cz, b)) v.grownLeaves.add(`${cx},${cy},${cz}`);
  return true;
}
function tickSaplings(s, dt, rng, near) {
  const v = s.volume;
  if (!v.saplingScanned) {
    v.saplingScanned = true;
    for (const [x, y, z] of v.saplingsFromEdits()) v.saplings.set(`${x},${y},${z}`, [x, y, z]);
  }
  if (!v.saplings.size) return false;
  const pTick = 1 - Math.exp(-dt / CROP_TICK_MEAN_S);
  let changed = false;
  for (const [key2, [x, y, z]] of [...v.saplings]) {
    if (!isSapling(v.get(x, y, z))) {
      v.saplings.delete(key2);
      continue;
    }
    if (Math.hypot(x + 0.5 - near.x, z + 0.5 - near.z) > CROP_SIM_RADIUS || rng() >= pTick) continue;
    if (cropLight(s, x, y, z) < SAPLING.light || rng() >= SAPLING.grow) continue;
    if (growTree(s, x, y, z)) changed = true;
  }
  return changed;
}

// src/titan/mushrooms.ts
var MUSHROOM = { spread: 0.04, cap: 5, lightMax: 12, rx: 4, ry: 1 };
var KINDS2 = ["cogumeloVermelho", "cogumeloAzul"];
var mushroomLightOk = (s, x, y, z) => Math.max(s.volume.skyLight(x, y, z), s.volume.light(x, y, z)) <= MUSHROOM.lightMax;
function mushroomsAround(s, x, y, z, id) {
  let n = 0;
  for (let dy = -MUSHROOM.ry; dy <= MUSHROOM.ry; dy++) for (let dz = -MUSHROOM.rx; dz <= MUSHROOM.rx; dz++) for (let dx = -MUSHROOM.rx; dx <= MUSHROOM.rx; dx++) if (s.volume.get(x + dx, y + dy, z + dz) === id) n++;
  return n;
}
function tickMushrooms(s, dt, rng, near) {
  const v = s.volume, pTick = 1 - Math.exp(-dt / CROP_TICK_MEAN_S);
  let changed = false;
  for (const kind of KINDS2) {
    for (const [x, y, z] of v.modelCells(kind)) {
      if (Math.hypot(x + 0.5 - near.x, z + 0.5 - near.z) > CROP_SIM_RADIUS || rng() >= pTick || rng() >= MUSHROOM.spread) continue;
      const id = v.get(x, y, z);
      if (!isMushroom(id) || mushroomsAround(s, x, y, z, id) >= MUSHROOM.cap) continue;
      const tx = x + Math.floor(rng() * 3) - 1, ty = y + Math.floor(rng() * 3) - 1, tz = z + Math.floor(rng() * 3) - 1;
      if (v.get(tx, ty, tz) !== T.AIR || !mushroomSoil(v.get(tx, ty - 1, tz)) || !mushroomLightOk(s, tx, ty, tz) || s.items.at(tx, ty, tz) || !v.editable(tx, ty, tz)) continue;
      if (v.set(tx, ty, tz, id)) changed = true;
    }
  }
  return changed;
}

// src/titan/ambient.ts
var AMBIENT = {
  everyS: 2,
  birdCap: 4,
  // passarinhos por jogador (a 48 m)
  batCap: 6,
  // morcegos por jogador (a 48 m; ADR 0252: eram 3)
  snakeCap: 3,
  // cobras por jogador (a 48 m; ADR 0238)
  snakeTotal: 8,
  // teto de cobras vivas na sala
  spiderCap: 6,
  // aranhas por jogador (a 48 m; ADR 0249; eram 3 na ADR 0252)
  spiderTotal: 16,
  // teto de aranhas vivas na sala (eram 8)
  caveSpiderShare: 0.35,
  // fração das aranhas que são da caverna
  hyenaCap: 3,
  // hienas por jogador (a 48 m; ADR 0255), só no salão e no labirinto
  hyenaTotal: 8,
  hyenaChance: 0.5,
  squirrelCap: 4,
  // esquilos por jogador (a 48 m; ADR 0255)
  squirrelTotal: 12,
  squirrelChance: 0.3,
  catTotal: 3,
  // gatos vivos na sala (só na vila)
  catChance: 0.2,
  catRange: 40,
  // o gato nasce na vila quando alguém está a esta distância dela (m)
  sharkCap: 1,
  // tubarões por jogador (a 48 m; ADR 0255), raros
  sharkTotal: 3,
  sharkChance: 0.15,
  sharkNear: 16,
  // nascem a pelo menos `sharkNear` m de quem joga
  fishCap: 8,
  // peixes por jogador (a 48 m; ADR 0255)
  fishTotal: 24,
  // teto de peixes vivos na sala
  fishChance: 0.5,
  total: 32,
  // teto de voadores vivos na sala (eram 24)
  near: 10,
  far: 30,
  // anel de nascimento (m)
  count: 48,
  // raio da contagem
  despawn: 56,
  // some depois disto, de todos os jogadores
  birdChance: 0.6,
  batChance: 0.7,
  snakeChance: 0.25,
  spiderChance: 0.7,
  tries: 6,
  caveTries: 16,
  // sorteios de lugar para morcego e aranha: o salão e o labirinto são estreitos perto de quem joga (ADR 0252)
  villageMargin: 3
  // os voadores não nascem nem ficam dentro do muro da vila + esta folga (m)
};
var inVillage2 = (vol, x, z) => {
  const v = vol.gen.village;
  return !!v && x >= v.x0 - AMBIENT.villageMargin && x <= v.x1 + AMBIENT.villageMargin && z >= v.z0 - AMBIENT.villageMargin && z <= v.z1 + AMBIENT.villageMargin;
};
function tickAmbient(list, players, vol, night, rng, counter, dt, st) {
  st.acc += dt;
  if (st.acc < AMBIENT.everyS) return 0;
  st.acc = 0;
  for (let i = list.length - 1; i >= 0; i--) {
    const f = list[i];
    if (!isAmbient(f.kind)) continue;
    if (f.kind === "rainha" && f.gone) st.queenWait = QUEEN.respawnS;
    if (isFlyer(f.kind) && inVillage2(vol, f.body.x, f.body.z)) {
      list.splice(i, 1);
      continue;
    }
    if (f.kind === "gato" && f.owner !== void 0) continue;
    if (f.gone || !players.some((p) => Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.despawn)) list.splice(i, 1);
  }
  let born = 0, fish = list.reduce((n, f) => n + (f.kind === "salmao" ? 1 : 0), 0);
  st.queenWait = Math.max(0, (st.queenWait ?? 0) - AMBIENT.everyS);
  const qs = vol.gen.queen;
  if (qs && st.queenWait <= 0 && !list.some((f) => f.kind === "rainha")) {
    const dists = players.map((p) => Math.hypot(p.x - qs.x, p.z - qs.z)), near = dists.some((d) => d <= QUEEN.awake && Math.abs(players[dists.indexOf(d)].y - qs.y) < 8);
    if (near && dists.every((d) => d > QUEEN.minSpawnDist)) {
      list.push(spawn(counter, "rainha", qs.x, qs.y, qs.z, rng));
      born++;
    }
  }
  let total = list.reduce((n, f) => n + (isFlyer(f.kind) ? 1 : 0), 0), snakes = list.reduce((n, f) => n + (isSnake(f.kind) ? 1 : 0), 0), spiders = list.reduce((n, f) => n + (isSpider(f.kind) && f.kind !== "rainha" ? 1 : 0), 0);
  for (const p of players) {
    if (snakes < AMBIENT.snakeTotal && list.reduce((n, f) => n + (isSnake(f.kind) && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0) < AMBIENT.snakeCap && rng() < AMBIENT.snakeChance) {
      for (let t = 0; t < AMBIENT.tries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        const y = findSnakeSpot(vol, x, z, p.y);
        if (y === null) continue;
        list.push(spawn(counter, "cobra", x + 0.5, y, z + 0.5, rng));
        born++;
        snakes++;
        break;
      }
    }
    if (vol.gen.inHall && spiders < AMBIENT.spiderTotal && list.reduce((n, f) => n + (isSpider(f.kind) && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0) < AMBIENT.spiderCap && rng() < AMBIENT.spiderChance) {
      for (let t = 0; t < AMBIENT.caveTries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        const y = findSpiderSpot(vol, x, z, p.y);
        if (y === null) continue;
        list.push(spawn(counter, rng() < AMBIENT.caveSpiderShare ? "aranhaCaverna" : "aranha", x + 0.5, y, z + 0.5, rng));
        born++;
        spiders++;
        break;
      }
    }
    const sq = list.reduce((n, f) => n + (f.kind === "esquilo" ? 1 : 0), 0);
    if (sq < AMBIENT.squirrelTotal && list.reduce((n, f) => n + (f.kind === "esquilo" && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0) < AMBIENT.squirrelCap && rng() < AMBIENT.squirrelChance) {
      for (let t = 0; t < AMBIENT.tries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        const y = findCritterSpot(vol, x, z, p.y, inVillage2(vol, x, z));
        if (y === null) continue;
        list.push(spawn(counter, "esquilo", x + 0.5, y, z + 0.5, rng));
        born++;
        break;
      }
    }
    const vil = vol.gen.village;
    if (vil && rng() < AMBIENT.catChance && list.reduce((n, f) => n + (f.kind === "gato" && f.owner === void 0 ? 1 : 0), 0) < AMBIENT.catTotal && Math.hypot(p.x - (vil.x0 + vil.x1) / 2, p.z - (vil.z0 + vil.z1) / 2) <= AMBIENT.catRange + (vil.x1 - vil.x0) / 2) {
      for (let t = 0; t < AMBIENT.caveTries; t++) {
        const x = vil.x0 + Math.floor(rng() * (vil.x1 - vil.x0 + 1)), z = vil.z0 + Math.floor(rng() * (vil.z1 - vil.z0 + 1));
        if (Math.hypot(x - p.x, z - p.z) > AMBIENT.count || Math.hypot(x - p.x, z - p.z) < AMBIENT.near) continue;
        const y = findCritterSpot(vol, x, z, p.y, true);
        if (y === null) continue;
        list.push(spawn(counter, "gato", x + 0.5, y, z + 0.5, rng));
        born++;
        break;
      }
    }
    if (list.reduce((n, f) => n + (f.kind === "tubarao" ? 1 : 0), 0) < AMBIENT.sharkTotal && list.reduce((n, f) => n + (f.kind === "tubarao" && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0) < AMBIENT.sharkCap && rng() < AMBIENT.sharkChance) {
      for (let t = 0; t < AMBIENT.tries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.sharkNear + rng() * (AMBIENT.far - AMBIENT.sharkNear), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        if (inVillage2(vol, x, z)) continue;
        const y = findWaterSpot(vol, x, z, p.y, SHARK.spawnDepth, 2);
        if (y === null || !isOpenSea(vol, x, y, z)) continue;
        list.push(spawn(counter, "tubarao", x + 0.5, y + 0.1, z + 0.5, rng));
        born++;
        break;
      }
    }
    if (fish < AMBIENT.fishTotal && list.reduce((n, f) => n + (f.kind === "salmao" ? 1 : 0), 0) < AMBIENT.fishCap && rng() < AMBIENT.fishChance) {
      for (let t = 0; t < AMBIENT.tries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        if (inVillage2(vol, x, z) || findWaterSpot(vol, x, z, p.y, FISH.spawnDepth, 1) === null) continue;
        const n = Math.min(1 + Math.floor(rng() * FISH.schoolMax), AMBIENT.fishCap - list.reduce((c, f) => c + (f.kind === "salmao" && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0));
        for (let i = 0; i < n && fish < AMBIENT.fishTotal; i++) {
          const sx = x + Math.floor((rng() - 0.5) * 5), sz = z + Math.floor((rng() - 0.5) * 5), y = findWaterSpot(vol, sx, sz, p.y, FISH.spawnDepth, 1);
          if (y === null) continue;
          list.push(spawn(counter, "salmao", sx + 0.5, y + 0.1, sz + 0.5, rng));
          born++;
          fish++;
        }
        break;
      }
    }
    if (vol.gen.inHall && list.reduce((n, f) => n + (f.kind === "hiena" ? 1 : 0), 0) < AMBIENT.hyenaTotal && list.reduce((n, f) => n + (f.kind === "hiena" && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0) < AMBIENT.hyenaCap && rng() < AMBIENT.hyenaChance) {
      for (let t = 0; t < AMBIENT.caveTries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        const y = findSpiderSpot(vol, x, z, p.y, 15);
        if (y === null) continue;
        list.push(spawn(counter, "hiena", x + 0.5, y, z + 0.5, rng));
        born++;
        break;
      }
    }
    if (total >= AMBIENT.total) break;
    const around = (kind) => list.reduce((n, f) => n + (f.kind === kind && Math.hypot(f.body.x - p.x, f.body.z - p.z) <= AMBIENT.count ? 1 : 0), 0);
    if (!night && around("passaro") < AMBIENT.birdCap && rng() < AMBIENT.birdChance) {
      for (let t = 0; t < AMBIENT.tries; t++) {
        const a = rng() * Math.PI * 2, r = AMBIENT.near + rng() * (AMBIENT.far - AMBIENT.near);
        const perch = findLeafPerch(vol, p.x + Math.cos(a) * r, p.y, p.z + Math.sin(a) * r, 4);
        if (!perch || inVillage2(vol, perch.x, perch.z)) continue;
        list.push(spawn(counter, "passaro", perch.x, perch.y + 1.5, perch.z, rng));
        born++;
        total++;
        break;
      }
    }
    if (around("morcego") < AMBIENT.batCap && rng() < AMBIENT.batChance) {
      for (let t = 0; t < AMBIENT.caveTries; t++) {
        const a = rng() * Math.PI * 2, r = 6 + rng() * (AMBIENT.far - 6), x = Math.floor(p.x + Math.cos(a) * r), z = Math.floor(p.z + Math.sin(a) * r);
        for (let y = Math.floor(p.y) + 12; y >= Math.floor(p.y) - 12; y--) {
          if (!isBatRoost(vol, x, y, z)) continue;
          const f = spawn(counter, "morcego", x + 0.5, y + 1 - FLYER.morcego.height, z + 0.5, rng);
          if (!night) {
            f.phase = "roost";
            f.roost = { x: x + 0.5, y: y + 1, z: z + 0.5 };
          }
          list.push(f);
          born++;
          total++;
          t = 99;
          break;
        }
      }
    }
  }
  return born;
}
function spawn(counter, kind, x, y, z, rng) {
  const id = `a${counter.n++}`;
  const f = newFauna({ id, kind, x: Math.floor(x), y, z: Math.floor(z) }, Math.floor(rng() * 2147483647));
  f.body.x = x;
  f.body.y = y;
  f.body.z = z;
  f.home = { x, z };
  f.goal = { x, z };
  return f;
}

// src/net/titan/protocol.ts
var TITAN_PROTOCOL_VERSION = 25;
var TITAN_MAX_PLAYERS = 10;
var TITAN_NAME_MIN = 2;
var TITAN_NAME_MAX = 16;
var TITAN_ROOMS = [
  { id: 101, name: "Tit\xE3 1", seed: 20261122, world: "titan" },
  { id: 102, name: "Orvalis 1", seed: 128064, world: "orvalis", terrain: "costa" }
  // a Aldeia da Costa (ADR 0142); antes, seed 20261127 com relevo por ruído // Orvalis em sala (ADR 0138): o mesmo motor, o gerador e as regras do Orvalis
];
var titanRoomById = (id) => TITAN_ROOMS.find((r) => r.id === id);
var TITAN_MAX_SKIN = 31;
var num2 = (v, lim = 1e6) => typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= lim;
var int = (v, lim = 1e6) => num2(v, lim) && Number.isInteger(v);
function sanitizeTitanName(text) {
  if (typeof text !== "string") return null;
  const t = text.trim().replace(/\s+/g, " ");
  return t.length >= TITAN_NAME_MIN && t.length <= TITAN_NAME_MAX && /^[\p{L}\p{N} _.-]+$/u.test(t) ? t : null;
}
function parseTitanState(v) {
  const s = v;
  if (!s || !num2(s.x) || !num2(s.y) || !num2(s.z) || !num2(s.yaw, 1e4) || !num2(s.pitch, 10) || !int(s.sel, 8) || s.sel < 0) return null;
  return { x: s.x, y: s.y, z: s.z, yaw: s.yaw, pitch: s.pitch, sel: s.sel };
}
function parseHit(v) {
  const h = v;
  if (!h || !int(h.x) || !int(h.y, 1e3) || !int(h.z) || !int(h.nx, 1) || !int(h.ny, 1) || !int(h.nz, 1)) return null;
  if (h.hy !== void 0 && (!num2(h.hy, 1) || h.hy < 0)) return null;
  if (h.item !== void 0 && (typeof h.item !== "string" || h.item.length > 40)) return null;
  return { x: h.x, y: h.y, z: h.z, nx: h.nx, ny: h.ny, nz: h.nz, ...h.hy !== void 0 ? { hy: h.hy } : {}, ...h.item !== void 0 ? { item: h.item } : {} };
}
function parseVitals(v) {
  const d = v;
  return d && num2(d.health, 100) && num2(d.hunger, 100) && num2(d.saturation, 100) && num2(d.air, 100) ? { health: d.health, hunger: d.hunger, saturation: d.saturation, air: d.air } : null;
}
function parseTitanAction(v) {
  const a = v;
  if (!a) return null;
  if (a.k === "place") {
    const hit = parseHit(a.hit);
    return hit && int(a.slot, 35) && a.slot >= 0 ? { k: "place", hit, slot: a.slot } : null;
  }
  if (a.k === "break") {
    const hit = parseHit(a.hit);
    return hit ? { k: "break", hit } : null;
  }
  const cell = int(a.x) && int(a.y, 1e3) && int(a.z);
  if (a.k === "use") return cell ? { k: "use", x: a.x, y: a.y, z: a.z } : null;
  const o = a;
  const xyz = { x: a.x, y: a.y, z: a.z };
  if (a.k === "chest" && cell) {
    if (o.op === "in" && int(o.slot, 35) && o.slot >= 0) return { k: "chest", ...xyz, op: "in", slot: o.slot };
    if (o.op === "out" && int(o.i, ORVALIS_CHEST_SLOTS - 1) && o.i >= 0) return { k: "chest", ...xyz, op: "out", i: o.i };
    return null;
  }
  if (a.k === "furnace" && cell) {
    const kinds = ["input", "fuel", "output"];
    if (o.op === "in" && (o.kind === "input" || o.kind === "fuel") && int(o.slot, 35) && o.slot >= 0) return { k: "furnace", ...xyz, op: "in", kind: o.kind, slot: o.slot };
    if (o.op === "out" && typeof o.kind === "string" && kinds.includes(o.kind)) return { k: "furnace", ...xyz, op: "out", kind: o.kind };
    return null;
  }
  if (a.k === "strike") return typeof o.id === "string" && o.id.length > 0 && o.id.length <= 20 ? { k: "strike", id: o.id, ...o.c === 1 ? { c: 1 } : {} } : null;
  if (a.k === "shoot") {
    const f = (n) => typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= 1.5;
    const q = v;
    return f(q.dx) && f(q.dy) && f(q.dz) ? { k: "shoot", dx: q.dx, dy: q.dy, dz: q.dz } : null;
  }
  if (a.k === "dismountBoat") return { k: "dismountBoat" };
  if (a.k === "mountBoat") return typeof o.id === "string" && o.id.length > 0 && o.id.length <= 20 ? { k: "mountBoat", id: o.id } : null;
  if (a.k === "strikeFauna" || a.k === "feedFauna" || a.k === "strikeGrunho") return typeof o.id === "string" && o.id.length > 0 && o.id.length <= 40 ? { k: a.k, id: o.id, ...a.k !== "feedFauna" && o.c === 1 ? { c: 1 } : {} } : null;
  if (a.k === "die" || a.k === "closeCraft") return { k: a.k };
  const inv = v;
  const slot = (i) => int(i, BENCH_OUT - 1) && i >= 0 && i !== OUTPUT || int(i, ARMOR_END - 1) && isArmorSlot(i);
  if (a.k === "moveItem") return slot(inv.from) && slot(inv.to) ? { k: "moveItem", from: inv.from, to: inv.to } : null;
  if (a.k === "eat") return slot(a.slot) && a.slot < HOTBAR ? { k: "eat", slot: a.slot } : null;
  if (a.k === "spend") {
    const at = v.attr;
    return at === "vigor" || at === "forca" || at === "destreza" ? { k: "spend", attr: at } : null;
  }
  if (a.k === "craft" || a.k === "takeBench") {
    const s = inv.station;
    if (s !== void 0 && (!s || !int(s.x) || !int(s.y, 1e3) || !int(s.z))) return null;
    const at = s === void 0 ? {} : { station: { x: s.x, y: s.y, z: s.z } };
    if (a.k === "takeBench") return { k: "takeBench", ...at };
    return typeof inv.recipe === "string" && inv.recipe.length <= 80 ? { k: "craft", recipe: inv.recipe, ...at } : null;
  }
  return null;
}
function parseTitanClientMessage(text) {
  if (text.length > 2e5) return null;
  let m;
  try {
    m = JSON.parse(text);
  } catch {
    return null;
  }
  if (!m || typeof m !== "object") return null;
  switch (m.t) {
    case "hello": {
      const name = sanitizeTitanName(m.name);
      return name && int(m.v, 1e3) && int(m.room, 1e6) ? { t: "hello", v: m.v, name, room: m.room, ...int(m.skin, TITAN_MAX_SKIN) && m.skin >= 0 ? { skin: m.skin } : {} } : null;
    }
    case "state": {
      const s = parseTitanState(m.s), v = m.v === void 0 ? void 0 : parseVitals(m.v);
      return s && (m.v === void 0 || v) ? { t: "state", s, ...v ? { v } : {} } : null;
    }
    case "boat": {
      const b = m.b;
      return b && num2(b.x) && num2(b.z) && num2(b.r, 1e3) ? { t: "boat", b: { x: b.x, z: b.z, r: b.r } } : null;
    }
    case "act": {
      const a = parseTitanAction(m.a);
      return a && int(m.seq, 1e9) ? { t: "act", seq: m.seq, a } : null;
    }
    default:
      return null;
  }
}

// src/net/titan/room.ts
var NO_ARMOR = { get: () => null, damage: () => null };
var TITAN_ROOM_REACH = 8;
var TITAN_PLAYERS_EVERY = 0.1;
var TITAN_TIME_EVERY = 30;
var TITAN_SNAPSHOT_VERSION = 1;
var TITAN_SIM_RADIUS = 56;
var TITAN_SHOW_RADIUS = 64;
var TITAN_CREATURES_EVERY = 0.1;
var TITAN_FURNACES_EVERY = 1;
var TITAN_CROPS_EVERY = 0.5;
var TITAN_FLOW_EVERY = 0.5;
var TITAN_NPC_SIM_RADIUS = 48;
var TITAN_NPC_SHOW_RADIUS = 64;
var TITAN_NPC_EVERY = 0.15;
var TITAN_GRUNHO_SIM_RADIUS = 48;
var TITAN_GRUNHO_SHOW_RADIUS = 64;
var TITAN_GRUNHO_SHOW_MAX = 40;
var TITAN_GRUNHO_EVERY = 0.15;
var TITAN_FAUNA_SIM_RADIUS = 48;
var TITAN_FAUNA_SHOW_RADIUS = 64;
var TITAN_FAUNA_SHOW_MAX = 40;
var TITAN_FAUNA_EVERY = 0.2;
var TITAN_FAUNA_SAVE_EVERY = 60;
var TITAN_STRIKE_REACH = ATTACK_REACH + 2;
function playerView(world, own) {
  const v = Object.create(world);
  Object.assign(v, own);
  for (const k3 of ["time", "days", "dropsRev", "metaRev", "collectedRev"]) {
    Object.defineProperty(v, k3, { get: () => world[k3], set: (x) => {
      world[k3] = x;
    }, enumerable: true, configurable: true });
  }
  return v;
}
var TitanRoom = class {
  /** `kind` = o mundo da sala (ADR 0138): o Titã ou o Orvalis em voxel, cada um com o gerador, os itens e as regras dele. A fauna de fazenda é da sala (entrega B); a pesca e os botes ainda não (entrega C). */
  constructor(id, name, seed, rand = Math.random, kind = "titan", terrain) {
    this.id = id;
    this.name = name;
    this.seed = seed;
    this.rand = rand;
    this.kind = kind;
    this.terrain = terrain;
    this.lightning = newLightning(rand);
    this.world = fresh(kind === "orvalis" ? terrain === "costa" ? new CostaGenerator(seed) : new OrvalisGenerator(seed) : new TitanGenerator(seed));
    this.hook();
  }
  id;
  name;
  seed;
  rand;
  kind;
  terrain;
  world;
  players = /* @__PURE__ */ new Map();
  saved = /* @__PURE__ */ new Map();
  nextId = 1;
  pending = [];
  lastDropsRev = 0;
  sincePlayers = 0;
  sinceTime = 0;
  sinceCreatures = 0;
  sinceFurnaces = 0;
  sinceCrops = 0;
  /** Assinatura das plantas na última conferência (ADR 0161): `null` até a primeira, que só a guarda (quem entrou já recebeu as plantas no `welcome`). */
  cropsSig = null;
  /** Níveis da água em fluxo já mandados aos jogadores (ADR 0244) e o relógio da conferência. */
  flowSent = /* @__PURE__ */ new Map();
  sinceFlow = 0;
  pendingFlow = null;
  /** Diferença entre o fluxo da sala e o que já foi mandado; `null` se nada mudou. */
  flowDiff() {
    const flow = this.world.volume.flow, s = [], d = [];
    for (const [key2, lv] of flow) if (this.flowSent.get(key2) !== lv) {
      const [x, y, z] = key2.split(",").map(Number);
      s.push([x, y, z, lv]);
      this.flowSent.set(key2, lv);
    }
    for (const key2 of [...this.flowSent.keys()]) if (!flow.has(key2)) {
      const [x, y, z] = key2.split(",").map(Number);
      d.push([x, y, z]);
      this.flowSent.delete(key2);
    }
    return s.length || d.length ? { t: "flow", s, d } : null;
  }
  clock = 0;
  arrowSeq = 0;
  hadArrows = false;
  timeDirty = false;
  lightning;
  // criado no construtor (`rand` é parâmetro dele)
  sinceFauna = 0;
  lastBoatsSig = "[]";
  sinceFaunaSave = 0;
  faunaMoving = /* @__PURE__ */ new Map();
  grunhoMoving = /* @__PURE__ */ new Map();
  sinceGrunhos = 0;
  npcMoving = /* @__PURE__ */ new Map();
  sinceNpcs = 0;
  faunaCounter = { n: 0 };
  /** Voadores ambiente (ADR 0206): contador de ids e relógio do sorteio; só de execução. */
  ambientCounter = { n: 0 };
  ambientState = { acc: 0 };
  /** A vila e o que jogadores construíram nela (ADR 0210); `null` sem vila (só a Aldeia da Costa tem). */
  villa = null;
  /** Captura as células postas durante uma ação `place` (para avisar e para o Tomé desfazer). */
  placing = null;
  /** Segundos até o NPC poder começar outra quebra/fabricação (Tomé). */
  npcCool = /* @__PURE__ */ new Map();
  npcModes = /* @__PURE__ */ new Map();
  hook() {
    this.world.volume.onSet = (x, y, z, id) => {
      this.pending.push([x, y, z, id]);
      this.placing?.push([x, y, z, id]);
    };
    const vb = this.world.volume.gen.village;
    this.villa = vb ? new VillageWatch(vb) : null;
    this.lastDropsRev = this.world.dropsRev;
  }
  get playerCount() {
    return this.players.size;
  }
  /** Quantos jogadores há (o servidor lê `room.size`, como na `Room` do mundo principal). */
  get size() {
    return this.players.size;
  }
  /** Há algo novo para gravar em disco (o servidor grava quando `dirty`; `snapshot()` limpa). */
  dirty = false;
  playerNames() {
    return [...this.players.values()].map((p) => p.name);
  }
  viewOf(id) {
    return this.players.get(id)?.view;
  }
  info(p) {
    const b = p.view.body;
    return { id: p.id, name: p.name, lv: p.view.hero.level, ...p.skin !== void 0 ? { sk: p.skin } : {}, x: b.x, y: b.y, z: b.z, yaw: p.view.yaw, pitch: p.view.pitch, sel: p.view.selected };
  }
  join(hello) {
    const err = (code, message) => ({ id: null, out: [{ to: 0, msg: { t: "error", code, message } }] });
    if (hello.v !== TITAN_PROTOCOL_VERSION) return err("version", "Vers\xE3o do jogo diferente da do servidor.");
    const name = sanitizeTitanName(hello.name);
    if (!name) return err("name", "Nome inv\xE1lido.");
    if (this.players.size >= TITAN_MAX_PLAYERS) return err("full", "Sala cheia.");
    if ([...this.players.values()].some((p2) => p2.name.toLowerCase() === name.toLowerCase())) return err("name", "J\xE1 h\xE1 algu\xE9m com esse nome na sala.");
    const sv = this.saved.get(name.toLowerCase()), a = this.world.volume.gen.arrival;
    const inventory = sv ? Inventory.fromData(sv.bag) : Inventory.starting();
    const view = playerView(this.world, {
      body: newBody(sv?.x ?? a.x, sv?.y ?? a.y, sv?.z ?? a.z),
      yaw: sv?.yaw ?? a.yaw,
      pitch: sv?.pitch ?? -0.12,
      selected: sv?.sel ?? 0,
      inventory,
      vitals: sv ? vitalsFromData(sv.vitals) : newVitals(),
      hero: heroFromData(sv?.hero),
      heroFx: [],
      spawn: sv?.spawn ?? null,
      known: new Set(sv?.known ?? []),
      fishing: null,
      boatRide: null
      // a pesca e o bote em que se está são de cada jogador (ADR 0138, entrega C)
    });
    applyHeroBonuses(view);
    const p = { id: this.nextId++, name, ...hello.skin !== void 0 ? { skin: hello.skin } : {}, view, heroSig: heroSignature(view.hero), moved: false, struckAt: -1e9, shotAt: -1e9, combo: 0, bed: null, lastBoatAt: -1e9 };
    this.players.set(p.id, p);
    const header = headerOf(this.world);
    delete header.fauna;
    const chunks = this.world.volume.dirtyChunks().map(({ cx, cz, edits }) => ({ cx, cz, edits }));
    const me = this.info(p);
    return { id: p.id, out: [
      { to: p.id, msg: { t: "welcome", id: p.id, header, chunks, ...this.world.volume.flow.size ? { flow: [...this.world.volume.flow].map(([key2, lv]) => [...key2.split(",").map(Number), lv]) } : {}, players: [...this.players.values()].filter((o) => o !== p).map((o) => this.info(o)), you: { x: me.x, y: me.y, z: me.z, yaw: me.yaw, pitch: me.pitch, sel: me.sel, bag: inventory.toData(), vitals: vitalsToData(view.vitals), spawn: view.spawn, hero: heroToData(view.hero) } } },
      { to: { except: p.id }, msg: { t: "joined", p: me } }
    ] };
  }
  leave(id) {
    const p = this.players.get(id);
    if (!p) return [];
    dismountBoat(p.view);
    this.keep(p);
    this.dirty = true;
    this.players.delete(id);
    const rest = [...this.players.values()];
    if (rest.length && rest.every((o) => o.bed) && canSleep(this.world.time, isRaining(this.world))) {
      const o = rest[0];
      useBed(o.view, o.bed.x, o.bed.y, o.bed.z, true);
      for (const q of rest) catGifts(q.view, q.bed, q.name.toLowerCase(), this.rand);
      for (const q of rest) q.bed = null;
      this.timeDirty = true;
    }
    return [{ to: "all", msg: { t: "left", id } }];
  }
  keep(p) {
    const b = p.view.body;
    this.saved.set(p.name.toLowerCase(), { x: b.x, y: b.y, z: b.z, yaw: p.view.yaw, pitch: p.view.pitch, sel: p.view.selected, bag: p.view.inventory.toData(), vitals: vitalsToData(p.view.vitals), spawn: p.view.spawn, known: [...p.view.known], hero: heroToData(p.view.hero) });
  }
  /** Tudo que um jogador manda; depois, se o personagem dele mudou (XP, nível, ponto gasto), a mensagem `hero` vai junto (ADR 0241). */
  handle(id, m) {
    const out = this.handleCore(id, m), p = this.players.get(id);
    if (p) out.push(...this.heroMsgs(p));
    return out;
  }
  /** `hero` a quem teve o personagem alterado desde a última vez (a assinatura compara o que a ficha mostra) ou tem avisos de XP pendentes. */
  heroMsgs(p) {
    const h = p.view.hero, sig = heroSignature(h);
    if (sig === p.heroSig && !p.view.heroFx.length) return [];
    p.heroSig = sig;
    return [{ to: p.id, msg: { t: "hero", d: heroToData(h), ...p.view.heroFx.length ? { fx: p.view.heroFx.splice(0, 16) } : {} } }];
  }
  handleCore(id, m) {
    const p = this.players.get(id);
    if (!p) return [];
    switch (m.t) {
      case "state": {
        const b = p.view.body, s = m.s;
        if (!this.world.volume.gen.inRegion(Math.floor(s.x), Math.floor(s.z))) return [];
        b.x = s.x;
        b.y = s.y;
        b.z = s.z;
        p.view.yaw = s.yaw;
        p.view.pitch = s.pitch;
        p.view.selected = s.sel;
        p.moved = true;
        if (m.v) {
          const q = p.view.vitals, c = (x, max) => Math.min(max, Math.max(0, x));
          q.health = c(m.v.health, q.maxHealth);
          q.hunger = c(m.v.hunger, q.maxHunger);
          q.saturation = Math.min(q.hunger, c(m.v.saturation, q.maxHunger));
          q.air = c(m.v.air, q.maxAir);
        }
        if (p.bed && Math.hypot(b.x - (p.bed.x + 0.5), b.z - (p.bed.z + 0.5)) > 3) p.bed = null;
        return [];
      }
      case "boat": {
        const ride = p.view.boatRide, boat = ride ? this.world.boats.find((e) => e.id === ride.id) : void 0;
        if (!ride || !boat) return [];
        const dt = Math.max(0.02, Math.min(1, this.clock - p.lastBoatAt));
        p.lastBoatAt = this.clock;
        const { x, z, r } = m.b;
        if (Math.hypot(x - boat.x, z - boat.z) > BOAT_MAX_SPEED * 1.5 * dt + 0.6 || !boatFits(this.world.volume, x, z, r)) {
          this.lastBoatsSig = "";
          return [];
        }
        boat.x = x;
        boat.z = z;
        boat.yaw = r;
        const seat = boatSeat(boat), body = p.view.body;
        body.x = seat.x;
        body.y = seat.y;
        body.z = seat.z;
        p.moved = true;
        return [];
      }
      case "act":
        return this.act(p, m.seq, m.a);
      default:
        return [];
    }
  }
  act(p, seq, a) {
    const v = p.view, b = v.body, out = [];
    const cell = "hit" in a ? a.hit : "x" in a ? a : "station" in a ? a.station : null;
    let r = { ok: false, msg: "Longe demais" };
    const fishBefore = v.fishing ? { ...v.fishing } : null;
    const near = !cell || Math.hypot(cell.x + 0.5 - b.x, cell.y + 0.5 - (b.y + EYE_HEIGHT), cell.z + 0.5 - b.z) <= TITAN_ROOM_REACH;
    if (near) {
      r = { ok: false };
      switch (a.k) {
        case "spend":
          r = spendPoint(v.hero, a.attr) ? { ok: true } : { ok: false, msg: "Sem pontos de atributo" };
          if (r.ok) applyHeroBonuses(v);
          break;
        // ADR 0241
        case "place":
          this.placing = [];
          r = placeFromSlot(v, a.hit, a.slot);
          {
            const placed = this.placing;
            this.placing = null;
            if (r.ok) this.afterPlace(p, placed);
          }
          break;
        case "break":
          r = this.boatRidden(a.hit.item) ? { ok: false, msg: "H\xE1 algu\xE9m a bordo" } : breakOrCollect(v, a.hit);
          if (r.ok && !a.hit.item) this.villa?.clear(a.hit.x, a.hit.y, a.hit.z);
          break;
        // o bote com piloto não se recolhe; quebrar a própria obra é livre (ADR 0210)
        case "use":
          r = this.useCell(p, a.x, a.y, a.z);
          break;
        case "chest": {
          r = a.op === "in" ? chestMoveIn(v, a.x, a.y, a.z, a.slot) : chestTakeOut(v, a.x, a.y, a.z, a.i);
          const c = chestAt(v, a.x, a.y, a.z);
          if (c) out.push({ to: "all", msg: { t: "chest", key: `${a.x},${a.y},${a.z}`, data: chestToData(c) } });
          break;
        }
        case "furnace": {
          r = a.op === "in" ? furnaceMoveIn(v, a.x, a.y, a.z, a.kind, a.slot) : furnaceTakeOut(v, a.x, a.y, a.z, a.kind);
          out.push(this.furnacesMsg());
          break;
        }
        case "strike":
          r = this.strike(p, a.id, a.c === 1);
          break;
        case "mountBoat":
          r = this.occupied(p, a.id) ? { ok: false, msg: "Bote ocupado" } : mountBoat(v, a.id);
          if (r.ok) p.lastBoatAt = this.clock;
          break;
        case "dismountBoat":
          dismountBoat(v);
          r = { ok: true };
          break;
        case "strikeFauna":
          r = this.strikeFauna(p, a.id, a.c === 1);
          break;
        case "shoot": {
          const since = this.clock - p.shotAt, r0 = shootBow(v, { x: a.dx, y: a.dy, z: a.dz }, since, String(p.id), `a:${p.id}:${this.arrowSeq++}`);
          if (r0.ok) p.shotAt = this.clock;
          r = r0;
          break;
        }
        case "strikeGrunho":
          r = this.strikeGrunho(p, a.id, a.c === 1);
          break;
        case "feedFauna":
          r = this.feedFauna(p, a.id);
          break;
        case "die":
          r = this.die(p, out);
          break;
        case "moveItem":
          r = { ok: v.inventory.move(a.from, a.to), msg: void 0 };
          break;
        case "closeCraft": {
          v.inventory.returnCraft();
          const left = v.inventory.returnBench();
          r = { ok: true, ...left ? { msg: "Sem espa\xE7o: os itens ficam na grade 3 \xD7 3" } : {} };
          break;
        }
        case "eat":
          r = eatFromSlot(v, a.slot);
          break;
        case "craft":
        case "takeBench": {
          const block = cell ? v.volume.get(cell.x, cell.y, cell.z) : 0;
          const at = isCraftingTable(block) ? "workbench" : isBrazier(block) ? "brazier" : isFurnace(block) ? "furnace" : null;
          if (cell && !at) {
            r = { ok: false, msg: "A esta\xE7\xE3o sumiu" };
            break;
          }
          const recipe = a.k === "craft" ? recipeById(a.recipe) : v.inventory.benchRecipe();
          if (!recipe || (recipe.world ?? "titan") !== v.volume.gen.world) {
            r = { ok: false, msg: "Receita indispon\xEDvel" };
            break;
          }
          const result = a.k === "craft" ? craftFor(v, recipe, at).reason : takeBenchFor(v, at);
          r = result === "ok" ? { ok: true } : { ok: false, msg: result === "full" ? CRAFT_MESSAGES.full : result === "station" ? CRAFT_MESSAGES.station : CRAFT_MESSAGES.missing };
          break;
        }
      }
    }
    if (!!v.fishing !== !!fishBefore || v.fishing?.phase !== fishBefore?.phase) out.push(this.bobberMsg(p));
    this.dirty = true;
    return [{ to: p.id, msg: { t: "applied", seq, ok: r.ok, ...r.ok && a.k === "eat" ? { fed: { hunger: v.vitals.hunger, saturation: v.vitals.saturation, ...v.vitals.poison > 0 ? { poison: v.vitals.poison } : {} } } : {}, ...r.msg ? { msg: r.msg } : {}, ...r.open !== void 0 ? { open: r.open } : {}, ...r.hit && r.hit.damage > 0 ? { hit: { d: Math.round(r.hit.damage * 10) / 10, ...r.hit.crit ? { c: 1 } : {}, ...r.hit.dead ? { k: 1 } : {} } } : {}, bag: v.inventory.toData() } }, ...out, ...this.flush()];
  }
  // ---- A vila (ADR 0210) ----
  /** Depois de um jogador pôr bloco: o que é obra dentro da vila vira alvo do Tomé, e o NPC mais perto corre a avisar (no máximo 1 aviso por `warnCooldownS` por jogador). */
  afterPlace(p, placed) {
    const vil = this.villa;
    if (!vil) return;
    let built = false;
    for (const [x, y, z, id] of placed) if (vil.note(x, y, z, id)) built = true;
    if (!built || !vil.canWarn(p.id, this.clock)) return;
    const b = p.view.body;
    const cand = this.world.npcs.filter((n) => n.phase !== "sleep" && !n.errand && npcInside(n, vil.box)).sort((m, n2) => Math.hypot(m.body.x - b.x, m.body.z - b.z) - Math.hypot(n2.body.x - b.x, n2.body.z - b.z))[0];
    if (!cand) return;
    const t = clampToVillage(vil.box, b.x, b.z);
    cand.errand = { kind: "warn", x: t.x, z: t.z, reach: VILLA.warnReachM, t: 0, waited: 0, arrived: false, to: p.id, line: warnLine(cand.def.id, Math.floor(this.clock * 1e3), vil.firm(p.id)) };
  }
  /** O morador diz uma fala do que faz a quem está perto (16 m); sem fala para o `kind`, nada (ADR 0213). */
  sayDeed(n, kind, out) {
    const text = deedLine(n.def.id, kind, Math.floor(this.clock * 1e3));
    if (!text) return;
    for (const p of this.players.values()) if (Math.hypot(p.view.body.x - n.body.x, p.view.body.z - n.body.z) <= 16) out.push({ to: p.id, msg: { t: "say", npc: n.def.id, text } });
  }
  /** A visão de um NPC: a mesma `TitanSession` que o jogador usa nas ações, com a bolsa e o corpo dele (as regras são as mesmas de `actions.ts`, ADR 0210). */
  npcView(n, selected) {
    return playerView(this.world, { body: n.body, yaw: n.yaw, pitch: 0, selected, inventory: n.bag, vitals: newVitals(), hero: newHero(), heroFx: [] });
  }
  /** O que o NPC faz a cada passo além do roteiro: concluir o aviso e o Tomé desfazer obra de jogador (ir à bancada se faltar ferramenta, quebrar com a certa; o item cai no chão). */
  villageWork(n, dt, out) {
    const vil = this.villa, e = n.errand;
    if (!vil) return;
    this.npcCool.set(n.id, Math.max(0, (this.npcCool.get(n.id) ?? 0) - dt));
    const vol = this.world.volume;
    if (e) {
      if (e.kind === "warn") {
        if (e.arrived && e.t >= 0.5 || e.waited >= VILLA.giveUpS) {
          if (e.to !== void 0 && e.line && this.players.has(e.to)) out.push({ to: e.to, msg: { t: "say", npc: n.def.id, text: e.line } });
          endErrand(n);
        }
      } else if (e.kind === "craft") {
        if (e.arrived && e.t >= 1) {
          const at = !!tableNear(vol, n.body.x, n.body.y, n.body.z);
          if (e.want) craftItem(n.bag, e.want, at);
          else craftToolFor(n.bag, e.cell ? vol.get(e.cell.x, e.cell.y, e.cell.z) : 0, at);
          this.dirty = true;
          this.npcCool.set(n.id, 0.5);
          if (!e.want) this.sayDeed(n, "craft", out);
          endErrand(n);
        } else if (e.waited >= VILLA.breakGiveUpS) {
          endErrand(n);
        }
      } else if (e.cell) {
        const { x, y, z } = e.cell, block2 = vol.get(x, y, z);
        if (block2 === 0 || !vil.placed.has(`${x},${y},${z}`)) {
          endErrand(n);
          return;
        }
        const slot = bestToolSlot(n.bag, block2), item = slot === null ? void 0 : n.bag.get(slot)?.item, total = breakTotalMs("block", block2, toolAdvantage(item, block2));
        if (e.waited >= VILLA.breakGiveUpS || total === null) {
          vil.clear(x, y, z);
          endErrand(n);
          return;
        }
        if (e.arrived && e.t * 1e3 >= total) {
          if (slot !== null) n.bag.move(slot, 0);
          const hotbar = [...Array(9).keys()].find((i) => !n.bag.get(i)) ?? 8, sel = slot !== null ? 0 : hotbar;
          breakOrCollect(this.npcView(n, sel), { x, y, z, nx: 0, ny: 1, nz: 0 });
          vil.clear(x, y, z);
          this.dirty = true;
          this.npcCool.set(n.id, VILLA.breakEveryS);
          this.sayDeed(n, "undo", out);
          endErrand(n);
        }
      }
      return;
    }
    const prevMode = this.npcModes.get(n.id);
    this.npcModes.set(n.id, n.mode);
    if (n.def.work === "guard" && n.mode === "sleep" && prevMode !== void 0 && prevMode !== "sleep") this.sayDeed(n, "night", out);
    if (n.def.work === "guard" && n.mode !== "sleep" && n.phase !== "sleep" && n.phase !== "talk" && (this.npcCool.get(n.id) ?? 0) <= 0 && npcInside(n, vil.box)) {
      const has = (it) => [...Array(36).keys()].some((i) => n.bag.get(i)?.item === it);
      if (!has(Item.ESPADA_PEDRA) && !has(Item.ESPADA_MADEIRA)) {
        this.npcCool.set(n.id, 30);
        if (tableNear(vol, n.body.x, n.body.y, n.body.z)) {
          if (craftItem(n.bag, Item.ESPADA_PEDRA, true) || craftItem(n.bag, Item.ESPADA_MADEIRA, true)) this.dirty = true;
        } else {
          const t = this.findTable();
          if (t) {
            n.errand = { kind: "craft", x: t.x + 0.5, z: t.z + 0.5, reach: VILLA.stationReachM - 0.5, t: 0, waited: 0, arrived: false, want: Item.ESPADA_PEDRA };
            this.sayDeed(n, "craft", out);
            return;
          }
        }
      }
    }
    if (n.def.work !== "inspect" || n.mode === "sleep" || n.phase === "sleep" || n.phase === "talk" || (this.npcCool.get(n.id) ?? 0) > 0 || !npcInside(n, vil.box)) return;
    const c = vil.nearest(n.body.x, n.body.z);
    if (!c) return;
    const block = vol.get(c.x, c.y, c.z);
    if (block === 0) {
      vil.clear(c.x, c.y, c.z);
      return;
    }
    if (blockToolOf(block) && bestToolSlot(n.bag, block) === null) {
      const here = tableNear(vol, n.body.x, n.body.y, n.body.z), table2 = here ?? this.findTable();
      if (here) {
        craftToolFor(n.bag, block, true);
        this.dirty = true;
      } else if (table2) {
        n.errand = { kind: "craft", x: table2.x + 0.5, z: table2.z + 0.5, reach: VILLA.stationReachM - 0.5, t: 0, waited: 0, arrived: false, cell: c };
        return;
      }
    }
    n.errand = { kind: "break", x: c.x + 0.5, z: c.z + 0.5, reach: VILLA.breakReachM, t: 0, waited: 0, arrived: false, cell: c };
  }
  /** A bancada de carpintaria da vila (a primeira achada no andar da aldeia). */
  findTable() {
    const vil = this.villa;
    if (!vil) return null;
    const { x0, z0, x1, z1 } = vil.box, a = this.world.volume.gen.arrival;
    for (let y = a.y - 2; y <= a.y + 6; y++) for (let z = z0 + 1; z < z1; z++) for (let x = x0 + 1; x < x1; x++) if (isCraftingTable(this.world.volume.get(x, y, z))) return { x, y, z };
    return null;
  }
  /** Porta abre/fecha; cama marca o ponto de retorno e, à noite, a noite só passa quando **todos** da sala estão na cama (o relógio é de todos). */
  useCell(p, x, y, z) {
    const id = this.world.volume.get(x, y, z);
    if (isOpenable(id)) return useDoor(p.view, x, y, z);
    if (!isBed(id)) return { ok: false };
    const r = useBed(p.view, x, y, z, false);
    if (!canSleep(this.world.time, isRaining(this.world))) return r;
    if (grunhoNearBed(this.world.grunhos, x, y, z)) return { ok: true, msg: "Ponto de retorno marcado. N\xE3o d\xE1 para dormir: h\xE1 um Grunho por perto." };
    p.bed = { x, y, z };
    const asleep = [...this.players.values()].filter((o) => o.bed).length, total = this.players.size;
    if (asleep < total) return { ok: true, msg: `Na cama: ${asleep} de ${total}. A noite passa quando todos dormirem.` };
    const w = useBed(p.view, x, y, z, true);
    for (const o of this.players.values()) if (o.bed) catGifts(o.view, o.bed, o.name.toLowerCase(), this.rand);
    for (const o of this.players.values()) o.bed = null;
    this.timeDirty = true;
    return { ok: true, msg: w.msg };
  }
  /** Pausa mínima entre golpes (`MIN_STRIKE_GAP_S`) e a carga da barra pelo relógio da sala (ADR 0188); `null` = cedo demais. O crítico é declarado pelo aparelho (a sala não vê sprint nem queda) e só vale com a barra quase cheia. */
  strikeOpts(p, crit) {
    const since = this.clock - p.struckAt;
    if (since < MIN_STRIKE_GAP_S - 0.05) return null;
    const c = comboStep(since, p.combo);
    p.combo = c.combo;
    p.struckAt = this.clock;
    return { progress: attackProgress(since, attackCooldownOf(p.view.inventory.get(p.view.selected)?.item)), crit, knock: c.knock };
  }
  /** Golpe num Farejador pelo id: alcance, pausa entre golpes (0,6 s por jogador) e as regras de `titan/combat.ts`. */
  strike(p, id, crit = false) {
    const idx2 = this.world.creatures.findIndex((c) => c.id === id), f = this.world.creatures[idx2], b = p.view.body;
    if (!f) return { ok: false };
    if (Math.hypot(f.body.x - b.x, f.body.y - (b.y + EYE_HEIGHT), f.body.z - b.z) > TITAN_STRIKE_REACH) return { ok: false, msg: "Longe demais" };
    const o = this.strikeOpts(p, crit);
    if (!o) return { ok: false };
    const r = attackCreature(p.view, idx2, o);
    this.sinceCreatures = TITAN_CREATURES_EVERY;
    return { ok: r.ok, ...r.msg ? { msg: r.msg } : {}, ...r.ok ? { hit: { damage: r.damage, crit: !!r.crit, dead: r.dead } } : {} };
  }
  /** Alguém pilota o bote `id`? (O recolher e o embarcar de outro jogador valem só com o bote vazio.) */
  occupied(except, id) {
    for (const o of this.players.values()) if (o !== except && o.view.boatRide?.id === id) return true;
    return false;
  }
  /** O alvo da ação é um bote (`bt:<id>`) com piloto? */
  boatRidden(item) {
    return !!item && item.startsWith("bt:") && [...this.players.values()].some((o) => o.view.boatRide?.id === item.slice(3));
  }
  /** A boia do jogador (lançada, com ou sem fisgada) ou `null` quando não há; `e` diz o evento que a causou. */
  bobberMsg(p, e) {
    const f = p.view.fishing;
    return { to: p.id, msg: { t: "bobber", b: f ? { x: f.x, y: f.y, z: f.z, bite: f.phase === "bite" ? 1 : 0 } : null, ...e ? { e } : {} } };
  }
  /** Todos os botes da sala (com o id de quem pilota). */
  wireBoats() {
    const rider = /* @__PURE__ */ new Map();
    for (const o of this.players.values()) if (o.view.boatRide) rider.set(o.view.boatRide.id, o.id);
    return this.world.boats.map((b) => ({ id: b.id, k: b.kind, x: Math.round(b.x * 100) / 100, y: Math.round(b.y * 100) / 100, z: Math.round(b.z * 100) / 100, r: Math.round(b.yaw * 100) / 100, d: rider.get(b.id) ?? 0 }));
  }
  /** Animal de fazenda pelo id, ao alcance de `p` (o olho até o centro do corpo). */
  /** Golpe num Grunho (ADR 0147): alcance, pausa entre golpes e `attackGrunho` (a Clava de Madeira, se sair, cai no chão da sala; o goblin passa a perseguir quem bateu). */
  strikeGrunho(p, id, crit = false) {
    const idx2 = this.world.grunhos.findIndex((e) => e.id === id), g = this.world.grunhos[idx2], b = p.view.body;
    if (!g || !grunhoAlive(g)) return { ok: false };
    if (Math.hypot(g.body.x - b.x, g.body.y + 0.7 - (b.y + EYE_HEIGHT), g.body.z - b.z) > TITAN_STRIKE_REACH) return { ok: false, msg: "Longe demais" };
    const o = this.strikeOpts(p, crit);
    if (!o) return { ok: false };
    const r = attackGrunho(p.view, idx2, String(p.id), o);
    this.sinceGrunhos = TITAN_GRUNHO_EVERY;
    return { ok: r.ok, ...r.msg ? { msg: r.msg } : {}, ...r.ok ? { hit: { damage: r.damage, crit: !!r.crit, dead: r.dead } } : {} };
  }
  wireNpc(n) {
    const heldOf = (m) => m.farm ? farmHeld(m) : m.feed ? feedHeld(m) : void 0;
    const r22 = (v) => Math.round(v * 100) / 100;
    return { id: n.id, def: n.def.id, x: r22(n.body.x), y: r22(n.body.y), z: r22(n.body.z), yaw: r22(n.yaw), ph: n.phase, t: r22(n.t), m: this.npcMoving.get(n.id) ? 1 : 0, c: r22(n.clock), ...heldOf(n) !== void 0 ? { h: heldOf(n) ?? 0 } : {}, ...n.fm?.act ? { g: `${n.fm.act.kind}:${n.fm.act.sp} (${n.fm.act.phase})` } : {} };
  }
  wireGrunho(g) {
    const r22 = (v) => Math.round(v * 100) / 100;
    return { id: g.id, x: r22(g.body.x), y: r22(g.body.y), z: r22(g.body.z), yaw: r22(g.yaw), ph: g.phase === "dead" ? "wander" : g.phase, hp: g.hp, sw: g.swing < 0 ? -1 : r22(g.swing), hu: Math.round(Math.min(g.hurt, 9) * 10) / 10, m: this.grunhoMoving.get(g.id) ? 1 : 0, c: r22(g.clock), ...(g.lunge ?? -1) >= 0 ? { lu: r22(g.lunge) } : {} };
  }
  faunaNear(p, id) {
    const idx2 = this.world.fauna.findIndex((e) => e.id === id), f = this.world.fauna[idx2], b = p.view.body;
    return f && Math.hypot(f.body.x - b.x, f.body.y - (b.y + EYE_HEIGHT), f.body.z - b.z) <= TITAN_STRIKE_REACH ? { idx: idx2, f } : null;
  }
  /** Golpe num animal de fazenda (ADR 0138): alcance, pausa entre golpes e `attackFauna` (o espólio cai no chão da sala). */
  strikeFauna(p, id, crit = false) {
    if (!this.world.fauna.some((e) => e.id === id)) return { ok: false };
    const hit = this.faunaNear(p, id);
    if (!hit) return { ok: false, msg: "Longe demais" };
    const o = this.strikeOpts(p, crit);
    if (!o) return { ok: false };
    const r = attackFauna(p.view, hit.idx, o);
    if (r.ok && revides(hit.f.kind)) hit.f.target = String(p.id);
    this.sinceFauna = TITAN_FAUNA_EVERY;
    return { ok: r.ok, ...r.msg ? { msg: r.msg } : {}, ...r.ok ? { hit: { damage: r.damage, crit: !!r.crit, dead: r.dead } } : {} };
  }
  /** Alimenta um animal com a comida da mão (ADR 0125 e 0138): só gasta se tem efeito. */
  feedFauna(p, id) {
    if (!this.world.fauna.some((e) => e.id === id)) return { ok: false };
    const hit = this.faunaNear(p, id);
    if (!hit) return { ok: false, msg: "Longe demais" };
    const me = p.name.toLowerCase(), r = canPet(hit.f, me) && !isBreedFood(hit.f.kind, p.view.inventory.get(p.view.selected)?.item) ? petCat(p.view, hit.idx, me) : p.view.inventory.get(p.view.selected)?.item === Item.BALDE_MADEIRA ? milkFaunaFromSlot(p.view, hit.idx) : feedFaunaFromSlot(p.view, hit.idx, me, this.rand);
    this.sinceFauna = TITAN_FAUNA_EVERY;
    return { ok: r.ok, ...r.msg ? { msg: r.msg } : {} };
  }
  wireFauna(f, viewer) {
    const r22 = (v) => Math.round(v * 100) / 100;
    return { id: f.id, k: f.kind, x: r22(f.body.x), y: r22(f.body.y), z: r22(f.body.z), yaw: r22(f.yaw), ph: f.phase, b: f.baby ? 1 : 0, hp: f.hp, l: f.love > 0 ? 1 : 0, m: this.faunaMoving.get(f.id) ? 1 : 0, hu: Math.round(Math.min(f.hurt, 9) * 10) / 10, c: r22(f.clock), ...f.owner !== void 0 ? { o: f.owner === viewer ? 1 : 2, ...f.sit ? { s: 1 } : {} } : {} };
  }
  /** Morte: só vale com a vida zerada no último `state`; solta as pilhas, renasce e manda o renascer. */
  die(p, out) {
    if (!isDead(p.view.vitals)) return { ok: false, msg: "Ainda vivo" };
    dieAndRespawn(p.view);
    p.bed = null;
    const b = p.view.body;
    out.push({ to: p.id, msg: { t: "respawn", x: b.x, y: b.y, z: b.z, yaw: p.view.yaw, vitals: vitalsToData(p.view.vitals) } });
    return { ok: true };
  }
  furnacesMsg() {
    return { to: "all", msg: { t: "furnaces", data: Object.fromEntries([...this.world.furnaces].map(([k3, f]) => [k3, furnaceToData(f)])) } };
  }
  wire(f) {
    const r = (n) => Math.round(n * 1e3) / 1e3;
    return { id: f.id, kind: f.kind, x: r(f.body.x), y: r(f.body.y), z: r(f.body.z), vx: r(f.body.vx), vz: r(f.body.vz), yaw: r(f.yaw), phase: f.phase, t: r(f.t), hp: f.hp, hurt: r(f.hurt), clock: r(f.clock), aggro: r(f.aggro) };
  }
  /** Repassa o que mudou no mundo (células editadas e itens soltos) a todos os jogadores. */
  flush() {
    const out = [];
    if (this.pending.length) {
      out.push({ to: "all", msg: { t: "edits", cells: this.pending } });
      this.pending = [];
    }
    const boats = this.wireBoats(), sig = JSON.stringify(boats);
    if (sig !== this.lastBoatsSig) {
      this.lastBoatsSig = sig;
      out.push({ to: "all", msg: { t: "boats", list: boats } });
      this.dirty = true;
    }
    if (this.world.dropsRev !== this.lastDropsRev) {
      this.lastDropsRev = this.world.dropsRev;
      out.push({ to: "all", msg: { t: "drops", drops: [...this.world.drops.values()] } });
    }
    return out;
  }
  tick(dt) {
    const w = this.world, out = [];
    const before = w.time;
    w.time = advanceDay(w.time, dt);
    if (w.time < before) w.days++;
    if (tickWeather(w, dt, this.rand)) {
      this.timeDirty = true;
      this.dirty = true;
    }
    const strike = stepLightning(this.lightning, dt, isStorming(w), this.rand, [...this.players.values()].map((p) => ({ x: p.view.body.x, z: p.view.body.z })), (x, z) => columnTop(w.volume, x, z));
    if (strike) out.push({ to: "all", msg: { t: "bolt", ...strike } });
    this.clock += dt;
    if (tickFurnaces(w, dt)) this.dirty = true;
    if (tickRegrow(w, dt)) this.dirty = true;
    stepDrops(w, dt);
    if (tickLeaves(w.volume, dt, this.rand, (x, y, z, id) => dropLeafLoot(w, x, y, z, id))) this.dirty = true;
    if (stepWater(w, dt)) this.dirty = true;
    if (w.coralWatch.size && stepCoral(w, dt)) this.dirty = true;
    const n = Math.max(1, this.players.size);
    for (const p of this.players.values()) {
      const b = p.view.body;
      if (tickCrops(w, dt / n, this.rand, { x: b.x, z: b.z })) this.dirty = true;
      if (tickSaplings(w, dt / n, this.rand, { x: b.x, z: b.z })) this.dirty = true;
      if (tickMushrooms(w, dt / n, this.rand, { x: b.x, z: b.z })) this.dirty = true;
      const c = collectNearby(p.view, b.x, b.y, b.z, dt);
      if (c.collected) this.dirty = true;
      if (c.collected) out.push({ to: p.id, msg: { t: "bag", bag: p.view.inventory.toData() } });
    }
    tickRespawn(w, dt);
    const list = [...this.players.values()];
    if (list.length) {
      for (const f of w.creatures) {
        let near = null, nd = Infinity;
        for (const p of list) {
          const d = Math.hypot(f.body.x - p.view.body.x, f.body.z - p.view.body.z);
          if (d < nd) {
            nd = d;
            near = p;
          }
        }
        if (!near || f.phase === "wander" && nd > TITAN_SIM_RADIUS) continue;
        const ev = stepFarejador(f, w.volume, { x: near.view.body.x, y: near.view.body.y, z: near.view.body.z }, dt);
        if (ev.hit) out.push({ to: near.id, msg: { t: "hurt", damage: applyArmor(near.view.inventory, ev.damage).damage, kind: f.kind, fx: f.body.x, fz: f.body.z } });
      }
    }
    if (w.arrows.length || this.hadArrows) {
      const hits = tickArrows(w, dt, (owner) => this.players.get(Number(owner))?.view ?? null);
      for (const h of hits) out.push({ to: Number(h.owner), msg: { t: "hitmark", d: Math.round(h.damage * 10) / 10, ...h.headshot ? { c: 1 } : {}, ...h.dead ? { k: 1 } : {} } });
      if (hits.length) {
        this.sinceFauna = TITAN_FAUNA_EVERY;
        this.sinceGrunhos = TITAN_GRUNHO_EVERY;
        this.sinceCreatures = TITAN_CREATURES_EVERY;
      }
      const r22 = (n2) => Math.round(n2 * 100) / 100;
      out.push({ to: "all", msg: { t: "arrows", list: w.arrows.map((a) => ({ id: a.id, x: r22(a.x), y: r22(a.y), z: r22(a.z), vx: r22(a.vx), vy: r22(a.vy), vz: r22(a.vz) })) } });
      this.hadArrows = w.arrows.length > 0;
    }
    for (const p of list) {
      if (!p.view.fishing) continue;
      const ev = stepFishing(p.view, dt, this.rand);
      if (ev === "bite") out.push(this.bobberMsg(p, "bite"));
      else if (ev === "lost") out.push(this.bobberMsg(p, "lost"));
    }
    const night = isNightTime(w.time);
    if (list.length && this.kind === "orvalis" && tickAmbient(w.fauna, list.map((p) => ({ x: p.view.body.x, y: p.view.body.y, z: p.view.body.z })), w.volume, night, this.rand, this.ambientCounter, dt, this.ambientState)) this.sinceFauna = TITAN_FAUNA_EVERY;
    if (list.length && w.fauna.length) {
      for (const f of w.fauna) {
        let nd = Infinity, np = null;
        for (const p of list) {
          const d = Math.hypot(f.body.x - p.view.body.x, f.body.z - p.view.body.z);
          if (d < nd) {
            nd = d;
            np = p;
          }
        }
        if (f.phase === "wander" && nd > TITAN_FAUNA_SIM_RADIUS && f.owner === void 0) continue;
        const ev = stepFauna(f, w.volume, dt, isAmbient(f.kind) ? { night, player: (() => {
          const t = f.owner !== void 0 ? list.find((q) => q.name.toLowerCase() === f.owner) ?? null : (f.target ? list.find((q) => String(q.id) === f.target) : null) ?? np;
          return t ? { x: t.view.body.x, y: t.view.body.y, z: t.view.body.z } : null;
        })() } : void 0);
        this.faunaMoving.set(f.id, ev.moving);
        if (ev.bite) {
          const t = (f.target ? list.find((q) => String(q.id) === f.target) : null) ?? np;
          if (t) {
            const bt = biteOf(f.kind);
            out.push({ to: t.id, msg: { t: "hurt", damage: applyArmor(t.view.inventory, bt.damage).damage, kind: bt.hurt, fx: f.body.x, fz: f.body.z } });
          }
        }
      }
      if (tickBreeding(w.fauna, this.faunaCounter).length) {
        this.dirty = true;
        w.metaRev++;
      }
      this.sinceFaunaSave += dt;
      if (this.sinceFaunaSave >= TITAN_FAUNA_SAVE_EVERY) {
        this.sinceFaunaSave = 0;
        this.dirty = true;
      }
    }
    if (list.length && w.grunhos.length) {
      const targets = list.map((p) => ({ id: String(p.id), x: p.view.body.x, y: p.view.body.y, z: p.view.body.z }));
      for (const g of w.grunhos) {
        if (g.phase === "wander" && !targets.some((t) => Math.hypot(g.body.x - t.x, g.body.z - t.z) <= TITAN_GRUNHO_SIM_RADIUS)) continue;
        const ev = stepGrunho(g, w.volume, dt, targets);
        this.grunhoMoving.set(g.id, ev.moving);
        for (const h of ev.hits) out.push({ to: Number(h.target), msg: { t: "hurt", damage: applyArmor(this.players.get(Number(h.target))?.view.inventory ?? NO_ARMOR, h.damage).damage, kind: "grunho", fx: g.body.x, fz: g.body.z, ...h.knock && h.knock !== 1 ? { kn: h.knock } : {} } });
      }
    }
    if (list.length && w.npcs.length) {
      const players = list.map((p) => ({ x: p.view.body.x, y: p.view.body.y, z: p.view.body.z }));
      for (const n2 of w.npcs) {
        if (!list.some((p) => Math.hypot(n2.body.x - p.view.body.x, n2.body.z - p.view.body.z) <= TITAN_NPC_SIM_RADIUS)) continue;
        this.npcMoving.set(n2.id, stepNpc(n2, w.volume, dt, { frac: w.time, players, npcs: w.npcs, village: this.villa?.box, farm: (nn, d) => (nn.farm ? stepFarm : stepFeed)(w, nn, d, () => {
          this.dirty = true;
        }), door: (x, y, z, open2) => {
          const id = w.volume.get(x, y, z);
          if (isDoor(id) && isDoorOpen(id) !== open2) {
            useDoor(w, x, y, z);
            this.dirty = true;
          }
        } }).moving);
        this.villageWork(n2, dt, out);
      }
    }
    this.sinceNpcs += dt;
    if (this.sinceNpcs >= TITAN_NPC_EVERY && list.length && w.npcs.length) {
      this.sinceNpcs = 0;
      for (const p of list) {
        const near = w.npcs.filter((n2) => Math.hypot(n2.body.x - p.view.body.x, n2.body.z - p.view.body.z) <= TITAN_NPC_SHOW_RADIUS);
        out.push({ to: p.id, msg: { t: "npcs", list: near.map((n2) => this.wireNpc(n2)) } });
      }
    }
    this.sinceGrunhos += dt;
    if (this.sinceGrunhos >= TITAN_GRUNHO_EVERY && list.length && w.grunhos.length) {
      this.sinceGrunhos = 0;
      for (const p of list) {
        const near = w.grunhos.filter(grunhoAlive).map((g) => ({ g, d: Math.hypot(g.body.x - p.view.body.x, g.body.z - p.view.body.z) })).filter((e) => e.d <= TITAN_GRUNHO_SHOW_RADIUS).sort((a, b) => a.d - b.d).slice(0, TITAN_GRUNHO_SHOW_MAX);
        out.push({ to: p.id, msg: { t: "grunhos", list: near.map((e) => this.wireGrunho(e.g)) } });
      }
    }
    this.sinceFauna += dt;
    if (this.sinceFauna >= TITAN_FAUNA_EVERY && list.length && w.fauna.length) {
      this.sinceFauna = 0;
      for (const p of list) {
        const near = w.fauna.map((f) => ({ f, d: Math.hypot(f.body.x - p.view.body.x, f.body.z - p.view.body.z) })).filter((e) => e.d <= TITAN_FAUNA_SHOW_RADIUS).sort((a, b) => a.d - b.d).slice(0, TITAN_FAUNA_SHOW_MAX);
        out.push({ to: p.id, msg: { t: "fauna", list: near.map((e) => this.wireFauna(e.f, p.name.toLowerCase())) } });
      }
    }
    this.sinceCreatures += dt;
    this.sinceFurnaces += dt;
    if (this.sinceCreatures >= TITAN_CREATURES_EVERY && list.length) {
      this.sinceCreatures = 0;
      const shown = w.creatures.filter((f) => list.some((p) => Math.hypot(f.body.x - p.view.body.x, f.body.z - p.view.body.z) <= TITAN_SHOW_RADIUS));
      out.push({ to: "all", msg: { t: "creatures", list: shown.map((f) => this.wire(f)) } });
    }
    this.sinceCrops += dt;
    if (this.sinceCrops >= TITAN_CROPS_EVERY && list.length) {
      this.sinceCrops = 0;
      const data = cropsToData(w.crops), sig = JSON.stringify(data);
      if (this.cropsSig !== null && sig !== this.cropsSig) out.push({ to: "all", msg: { t: "crops", data } });
      this.cropsSig = sig;
    }
    this.sinceFlow += dt;
    if (this.sinceFlow >= TITAN_FLOW_EVERY && list.length) {
      this.sinceFlow = 0;
      this.pendingFlow = this.flowDiff();
    }
    if (this.sinceFurnaces >= TITAN_FURNACES_EVERY && w.furnaces.size) {
      this.sinceFurnaces = 0;
      out.push(this.furnacesMsg());
    }
    if (this.timeDirty) {
      this.timeDirty = false;
      out.push({ to: "all", msg: { t: "time", time: w.time, days: w.days, rain: isRaining(w), thunder: w.weather.thunder } });
    }
    this.sincePlayers += dt;
    this.sinceTime += dt;
    if (this.sincePlayers >= TITAN_PLAYERS_EVERY && this.players.size) {
      this.sincePlayers = 0;
      const moved = [...this.players.values()].filter((p) => p.moved);
      for (const p of moved) p.moved = false;
      if (moved.length) out.push({ to: "all", msg: { t: "players", list: moved.map((p) => this.info(p)) } });
    }
    if (this.sinceTime >= TITAN_TIME_EVERY) {
      this.sinceTime = 0;
      out.push({ to: "all", msg: { t: "time", time: w.time, days: w.days, rain: isRaining(w), thunder: w.weather.thunder } });
    }
    for (const p of this.players.values()) out.push(...this.heroMsgs(p));
    const fl = this.pendingFlow;
    this.pendingFlow = null;
    return [...out, ...this.flush(), ...fl ? [{ to: "all", msg: fl }] : []];
  }
  /** Estado para gravar: cabeçalho do mundo (mesmo formato do save local), chunks editados e os jogadores por nome (quem está na sala entra com o estado atual). */
  snapshot() {
    this.dirty = false;
    for (const p of this.players.values()) this.keep(p);
    return { v: TITAN_SNAPSHOT_VERSION, fauna: 1, header: headerOf(this.world), chunks: this.world.volume.dirtyChunks().map(({ cx, cz, edits }) => ({ cx, cz, edits })), players: Object.fromEntries(this.saved), ...this.world.npcs.length ? { npcBags: npcBagsToData(this.world.npcs) } : {}, ...this.villa ? { villa: this.villa.toData() } : {} };
  }
  /** Restaura uma sala vazia a partir de um `snapshot`; devolve `false` (sem mudar nada) se a seed ou o gerador não batem. */
  restore(snap) {
    if (!snap || snap.v !== TITAN_SNAPSHOT_VERSION || !snap.header || snap.header.seed !== this.seed || this.players.size) return false;
    if ((snap.header.world ?? "titan") !== this.kind) return false;
    if (this.kind === "orvalis" && (snap.header.generatorVersion >= 102 && isCostaVersion(snap.header.generatorVersion)) !== (this.terrain === "costa")) return false;
    const gen0 = this.kind === "orvalis" ? orvalisGeneratorFor(snap.header.seed, snap.header.generatorVersion) : generatorFor(snap.header.seed, snap.header.generatorVersion);
    if (!gen0) return false;
    const migrate = this.kind === "orvalis" && this.terrain === "costa" && snap.header.generatorVersion < COSTA_GENERATOR_VERSION;
    const header = migrate ? { ...snap.header, generatorVersion: COSTA_GENERATOR_VERSION } : snap.header;
    const gen = migrate ? orvalisGeneratorFor(snap.header.seed, COSTA_GENERATOR_VERSION) : gen0;
    if (!gen) return false;
    this.world = resume(gen, { header, chunks: snap.chunks });
    if (migrate && snap.fauna) topUpPens(this.world.fauna, gen.farmFauna ?? [], gen.seed);
    if (this.kind === "orvalis" && !snap.fauna) this.world.fauna = fresh(gen).fauna;
    npcBagsFromData(this.world.npcs, snap.npcBags);
    this.saved.clear();
    for (const [k3, v] of Object.entries(snap.players ?? {})) this.saved.set(k3, v);
    this.pending = [];
    this.hook();
    this.villa?.fromData(snap.villa);
    if (this.villa && snap.villa === void 0) this.villa.adopt(this.world.volume.editedOverAir());
    this.dirty = false;
    return true;
  }
};
function topUpPens(fauna, specs, seed) {
  const groups = /* @__PURE__ */ new Map();
  for (const sp of specs) {
    const key2 = sp.id.replace(/_\d+$/, "");
    groups.set(key2, [...groups.get(key2) ?? [], sp]);
  }
  for (const g of groups.values()) {
    const x0 = Math.min(...g.map((p) => p.x)) - 4, x1 = Math.max(...g.map((p) => p.x)) + 5, z0 = Math.min(...g.map((p) => p.z)) - 4, z1 = Math.max(...g.map((p) => p.z)) + 5;
    let have = fauna.filter((f) => f.hp > 0 && f.kind === g[0].kind && f.body.x >= x0 && f.body.x <= x1 && f.body.z >= z0 && f.body.z <= z1).length;
    for (const sp of g) if (have < 2 && !fauna.some((f) => f.id === sp.id)) {
      fauna.push(newFauna(sp, seed));
      have++;
    }
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TITAN_MAX_PLAYERS,
  TITAN_PROTOCOL_VERSION,
  TITAN_ROOMS,
  TITAN_SNAPSHOT_VERSION,
  TitanRoom,
  parseTitanClientMessage,
  titanRoomById
});
