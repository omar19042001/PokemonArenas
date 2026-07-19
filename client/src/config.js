"use strict";

/**
 * ==========================================================
 * Pokémon Arenas
 * ----------------------------------------------------------
 * Archivo     : config.js
 * Descripción : Configuración global del juego.
 * Autor       : Omar Chavarría
 * Versión     : 0.1.0
 * ==========================================================
 */

import Phaser from "phaser";
import BootScene from "./scenes/BootScene";

export const GAME = {

    TITLE: "Pokémon Arenas",

    VERSION: "0.1.0",

    WIDTH: 1280,

    HEIGHT: 720,

    BACKGROUND_COLOR: "#000000",

    FPS: 60

};

export const gameConfig = {

    type: Phaser.AUTO,

    width: GAME.WIDTH,

    height: GAME.HEIGHT,

    backgroundColor: GAME.BACKGROUND_COLOR,

    parent: "game",

    scene: [
        BootScene
    ],

    physics: {
        default: "arcade",
        arcade: {
            debug: false
        }
    },

    fps: {
        target: GAME.FPS,
        forceSetTimeOut: true
    }

};