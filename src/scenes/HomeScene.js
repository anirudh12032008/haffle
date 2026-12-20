import Phaser from 'phaser';

export default class HomeScene extends Phaser.Scene {
    constructor(){
        super({key: 'HomeScene'});
        this.overlayContainer = null;
    }
    create(){
        const { width, height } = this.scale;


        if( this.registry.get('sfxEnabled')=== undefined){
            this.registry.set('sfxEnabled', true);
        }
        this.bgGrid = this.add.tileSprite(0, 0, width, height, 'grid-tile').setOrigin(0, 0);
        const emblem = this.add.image(width/2, 118, 'emblem');


        // trying smth here for animation
        this.tweens.add({
            targets: emblem,
            y: 126,
            duration: 1000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        })



        // title and text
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


        // btns
        this.createMenuButton(width/2, 400, 'Play', () => {
            console.log('Play button clicked');
            this.openOverlay(
                'Play',

                // TODO: PUT INSTURCTIONS HERE

                'instructions :pf:', null
            );
        });
        this.createMenuButton(width/2, 500, 'How to Play', () => {
            console.log('How to Play button clicked');
            this.openOverlay(
                'How to Play',

                // TODO: PUT INSTURCTIONS HERE

                'instructions :pf:', null
            );
        });
        this.createMenuButton(width/2, 600, 'Settings', () => {
            console.log('Settings button clicked');
            this.openSettings();
        });
    }




    openSettings(){
        const c = this.registry.get('sfxEnabled');
        this.openOverlay(
            'Settings',
            'SFX: ' + (c ? 'ON' : 'OFF'),
            () => {
                this.registry.set('sfxEnabled', !c);
                this.openSettings();
            }
        );
    }





    update(time, delta){
        const dt = delta * 0.001;
        this.bgGrid.tilePositionY += 10 * dt;
        this.bgGrid.tilePositionX += 6 * dt;
    }


    createMenuButton(x, y, label, callback){
        const cont = this.add.container(x, y);
        const bg = this.add.image(0, 0, 'btn-frame');
        const text = this.add.text(0, 0, label, {
            fontFamily: 'monospace',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#e2e8f0',
        }).setOrigin(0.5);

        cont.add([bg, text]);
        cont.setSize(260, 58);
        cont.setInteractive({ useHandCursor: true });





        cont.on('pointerover', () => {
            bg.setTint(0x7dd3fc);
            text.setColor('#ffffff');
            cont.setScale(1.05);

        });
        cont.on('pointerout', () => {
            bg.clearTint();
            text.setColor('#e2e8f0');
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




    openOverlay(t, body, onToggle){
        if (this.overlayContainer) {
            this.overlayContainer.destroy();
            this.overlayContainer = null;
        }
        const {width, height} = this.scale;
        const root = this.add.container(0, 0).setDepth(100);
        const bd = this.add.rectangle(width/2, height/2, width, height, 0x020617, 0.7).setInteractive();



        const panel = this.add.rectangle(width/2, height/2, 600, 400, 0x0b1222, 0.95);
        panel.setStrokeStyle(2, 0x38bdf8, 0.95);

        const h = this.add.text(width/2, height/2 - 150, t, {
            fontFamily: 'monospace',
            fontSize: '32px',
            fontStyle: 'bold',
            color: '#f8fafc',
        }).setOrigin(0.5);
        const b = this.add.text(width/2, height/2 - 15, body, {
            fontFamily: 'monospace',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#cbd5e1',
            align: 'center',
            wordWrap: { width: 560, useAdvancedWrap: true },
        }).setOrigin(0.5);

        const close = this.createMenuButton(width/2 + (onToggle ? 100 : 0), height/2 + 150, 'Close', () => {
            root.destroy();
            this.overlayContainer = null;
        });

        root.add([bd, panel, h, b, close]);

        if (onToggle) {
            const toggle = this.createMenuButton(width/2 - 100, height/2 + 150, 'Toggle SFX', onToggle);
            root.add(toggle);
        }
        
        this.overlayContainer = root;
    }


}