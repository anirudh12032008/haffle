import Phaser from 'phaser';

export default class GameScene extends Phaser.Scene {
    constructor(){
        super({key: 'GameScene'});
        this.size = 5;
        this.grid = [];
        this.cells = [];
        this.moves = 0;

    }


    create(){
        const {width, height} = this.scale;
        this.moves = 0;
        this.grid = Array.from({length: this.size}, () => Array(this.size).fill(0));
        this.cells = [];
            this.movesText = this.add.text(32, 24, 'MOVES: 0', {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#f8fafc',
            });
            const home = this.add.text(width - 32, 24, 'HOME', {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#38bdf8',
            }).setOrigin(1, 0).setInteractive({useHandCursor: true});
            home.on('pointerdown', () => {
                this.scene.start('HomeScene');
            });







            const cellSize = 64;
            const gap = 8;
            const total = this.size * cellSize + (this.size - 1) * gap;
            const startX = (width - total) / 2 + cellSize / 2;
            const startY = (height - total) / 2;






            // god help me with this nasty nested loopss
            for ( let r = 0; r<this.size; r++){
                const row = [];
                for (let c = 0; c<this.size; c++){
                    const x = startX + c * (cellSize + gap);
                    const y = startY + r * (cellSize + gap);
                    const rect = this.add.rectangle(x, y, cellSize, cellSize, 0x1e293b).setStrokeStyle(2, 0x38bdf8).setInteractive({useHandCursor: true});

                    rect.on('pointerdown', () => {
                        this.cross(r, c);
                    });
                    row.push(rect);
                }
                this.cells.push(row);
            }
            this.renderBoard();
    }







    cross(r,c){
        const dir = [[0,0],[1,0],[-1,0],[0,1],[0,-1]];
        for ( const [dr, dc] of dir){
            const nr = r + dr;
            const nc = c + dc;
            if ( nr>= 0 && nr < this.size && nc >= 0 && nc < this.size){
                this.grid[nr][nc] = this.grid[nr][nc] ? 0 : 1;
            }
        }
        this.moves += 1;
        this.movesText.setText(`Moves: ${this.moves}`);
        this.renderBoard();
    }

    renderBoard(){
        for (let r = 0; r<this.size; r++){
            for (let c = 0; c<this.size; c++){
                const a = this.grid[r][c] == 1;
                this.cells[r][c].setFillStyle(a ? 0x0284c7 : 0x1e293b);
            }
        }

    }
}