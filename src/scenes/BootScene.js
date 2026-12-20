import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
    constructor(){
        super({key: 'BootScene'});
    }
    preload(){
        this.makeGridTileTexture();
        this.makeButtonTexture();
        this.load.image('emblem', 'assets/emblem.png');
                this.load.image('emblem2', 'assets/emblem2.png');

            
    }
    makeGridTileTexture(){
        if (this.textures.exists('grid-tile')) return;
        const g = this.make.graphics({x:0, y:0, add:false});
        g.fillStyle(0x090f1d, 0.9);
        g.fillRect(0,0,64,64);
        g.lineStyle(1,0x1e293b,0.7);
        g.strokeRect(0,0,64,64);
        g.generateTexture('grid-tile',64,64);
        g.destroy();
    }
    makeButtonTexture(){
        if (this.textures.exists('btn-frame')) return;
        const g = this.make.graphics({x:0,y:0,add:false});
        g.fillStyle(0x0f172a,0.95);
        g.fillRoundedRect(2,2,256,54,8);
        g.lineStyle(2,0x38bdf8,0.95);
        g.strokeRoundedRect(2,2,256,54,8);
        g.generateTexture('btn-frame', 260,58);
        g.destroy();
    }
    create(){
        this.scene.start('HomeScene')
    }
}