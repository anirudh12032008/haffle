import Phaser from 'phaser';

export default class HomeScene extends Phaser.Scene {
    constructor(){
        super({key: 'HomeScene'});
    }
    create(){
        const { width, height } = this.scale;
        this.add.tileSprite(0, 0, width, height, 'grid-tile').setOrigin(0, 0);
        this.add.text(width/2, 165, 'HAFFLE', {
            fontFamily: 'Arial',
            fontSize: '64px',
            color: '#38bdf8',
        }).setOrigin(0.5);
        this.add.text(width/2,250, 'A game of wits', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
        }).setOrigin(0.5);
        this.createMenuButton(width/2, 400, 'Play', () => {
            console.log('Play button clicked');
        });
        this.createMenuButton(width/2, 500, 'How to Play', () => {
            console.log('How to Play button clicked');
        });
        this.createMenuButton(width/2, 600, 'Settings', () => {
            console.log('Settings button clicked');
        });
    }

    createMenuButton(x, y, label, callback){
        const cont = this.add.container(x, y);
        const bg = this.add.image(0, 0, 'btn-frame');
        const text = this.add.text(0, 0, label, {
            fontFamily: 'Arial',
            fontSize: '32px',
            fontStyle: 'bold',
            color: '#38bdf8',
        }).setOrigin(0.5);

        cont.add([bg, text]);
        cont.setSize(260, 58);
        cont.setInteractive({ useHandCursor: true });





        cont.on('pointerover', () => {
            bg.setTint(0x38bdf8);
            text.setColor('#ffffff');
            cont.setScale(1.05);

        });
        cont.on('pointerout', () => {
            bg.clearTint();
            text.setColor('#38bdf8');
            cont.setScale(1);
        });
        cont.on('pointerdown', () => {
            cont.setScale(0.95);
            callback();
        });
        cont.on('pointerup', () => {
            cont.setScale(1.05);
        });
        return cont;
    }

        


}