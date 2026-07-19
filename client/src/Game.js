"use strict";

/**
 * ==========================================================
 * Pokémon Arenas
 * ----------------------------------------------------------
 * Archivo     : Game.js
 * Descripción : Inicializa el motor del juego.
 * Autor       : Omar Chavarría
 * Versión     : 0.1.0
 * ==========================================================
 */

import Phaser from "phaser";
import { gameConfig } from "./config";

export default class Game {

    constructor() {

        this.game = new Phaser.Game(gameConfig);

    }

}