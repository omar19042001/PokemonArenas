"use strict";

/**
 * ==========================================================
 * Pokémon Arenas
 * ----------------------------------------------------------
 * Archivo     : BootScene.js
 * Descripción : Primera escena del juego.
 * Autor       : Omar Chavarría
 * Versión     : 0.1.0
 * ==========================================================
 */

import Phaser from "phaser";

export default class BootScene extends Phaser.Scene {

    constructor() {
        super("BootScene");
    }

    preload() {

    }

    create() {

        this.cameras.main.setBackgroundColor("#000000");

        this.add.text(
            640,
            360,
            "POKÉMON ARENAS\nv0.1.0",
            {
                fontFamily: "Arial",
                fontSize: "42px",
                color: "#FFFFFF",
                align: "center"
            }
        ).setOrigin(0.5);

    }

}