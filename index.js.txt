import {platformer} from './platformer.js';
import {racing} from './racing.js';
import {dungeon} from './dungeon.js';
import {runner} from './runner.js';
import {arcade} from './arcade.js';
import {adventure} from './adventure.js';
const factories={platformer,racing,dungeon,runner,arcade,adventure};
export function createGame(id,ctx){if(!factories[id])throw new Error('Unknown game');return factories[id](ctx)}
