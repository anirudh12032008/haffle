import Phaser from 'phaser';

export default class GameScene extends Phaser.Scene {
    constructor(){
        super({key: 'GameScene'});
        this.size = 5;
        this.level = 1;
        this.grid = [];
        this.cells = [];
        this.moves = 0;
        this.solved = false;
        this.maxMoves = 20;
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
            const home = this.add.text(width - 32, 24, '[HOME]', {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#38bdf8',
            }).setOrigin(1, 0).setInteractive({useHandCursor: true});
            home.on('pointerdown', () => {
                this.scene.start('HomeScene');
            });

            const reset = this.add.text(width - 170, 24, '[RESET]', {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#38bdf8',
            }).setOrigin(1, 0).setInteractive({useHandCursor: true});
            reset.on('pointerdown', () => {
                this.scene.restart();
            });
            const hintBtn = this.add.text(width -310, 24, '[HINT]', {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#a78bfa',
            }).setOrigin(1, 0).setInteractive({useHandCursor: true});
            hintBtn.on('pointerdown', () => {
                this.showHint();
            });
            this.levelText = this.add.text(width/2, 24, `LEVEL: ${this.level}`, {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#f8fafc',
            }).setOrigin(0.5, 0);
            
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
                        this.toggleCross(r, c);
                    });
                    rect.on('pointerover', () => {
                        this.highlight(r,c, true);
                    }
                    );
                    rect.on('pointerout', () => {
                        this.highlight(r,c, false);
                    });
                    row.push(rect);
                }
                this.cells.push(row);
            }
            this.setupLevel();
    }








    applyCross(r,c){
        const dir = [[0,0],[1,0],[-1,0],[0,1],[0,-1]];
        for ( const [dr, dc] of dir){
            const nr = r + dr;
            const nc = c + dc;
            if ( nr>= 0 && nr < this.size && nc >= 0 && nc < this.size){
                this.grid[nr][nc] = this.grid[nr][nc] ? 0 : 1;
            }
        }
    }

    renderBoard(){
        for (let r = 0; r<this.size; r++){
            for (let c = 0; c<this.size; c++){
                const a = this.grid[r][c] == 1;
                this.cells[r][c].setFillStyle(a ? 0x0284c7 : 0x1e293b);
            }
        }

    }

    toggleCross(r, c){
        if (this.solved) return;
        this.applyCross(r, c);
        this.clearHint();
        this.moves++;
        this.movesText.setText(`MOVES: ${this.moves}/${this.maxMoves}`);
        this.renderBoard();
        if ( this.isSolved()){
            this.solved = true;
            this.showWin();
            return;
        }


        if (this.moves >= this.maxMoves){
            this.solved = true;
            const { width, height} = this.scale;
            this.add.text(width/2, height - 80, `LOCKOUT - [ RETRY ]`, {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#f87171',
            }).setOrigin(0.5).setInteractive({useHandCursor: true}).on('pointerdown', () => {
                this.scene.restart();
            });
        }}


        isSolved(){
            for (let r = 0; r<this.size; r++){
                for (let c = 0; c<this.size; c++){
                    if (this.grid[r][c] !== 1) return false;
                }
            }
            return true;
        }

        showWin(){
            const {width, height} = this.scale;
            this.add.text(width/2, height - 80, `OVERRIDE COMPLETE - [ NEXT LVL ]`, {
                fontFamily: 'monospace',
                fontSize: '24px',
                color: '#4ade80',
            }).setOrigin(0.5).setInteractive({useHandCursor: true}).on('pointerdown', () => {
                this.level++;
                this.scene.restart();   
            })
        }


        highlight(r, c, on){
            const color = on ? 0x38bdf8 : 0x64748b;
            this.cells[r][c].setStrokeStyle(2, color);
            const dir = [[1,0],[-1,0],[0,1],[0,-1]];
            for (const [dr, dc] of dir){
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < this.size && nc >= 0 && nc < this.size){
                    this.cells[nr][nc].setStrokeStyle(on ? 3 : 2, color);
                }
            }
        }



        showHint(){
            if (this.solved) return;
            this.clearHint();

            let tR = -1;
            let tC = -1;

            for (let r = 0; r<this.size && tR === -1; r++){
                for ( let c = 0; c<this.size; c++){
                    if (this.grid[r][c] === 0){
                        tR = r;
                        tC = c;
                        break;
                    }
                }
            }




            if (tR === -1 ) return;
            const cR = tR < this.size - 1 ? tR + 1 : tR;
            const cC = tC
            this.hintCell = {r: cR, c: cC};
            this.cells[cR][cC].setStrokeStyle(4, 0xa78bfa);


        }

        clearHint(){
            if ( !this.hintCell) return;
            const { r,c } = this.hintCell;
            if (this.cells[r] && this.cells[r][c]){
                this.cells[r][c].setStrokeStyle(2, 0x64748b);

            }
            this.hintCell = null;
        }


    setupLevel(){
        this.moves = 0;
        this.solved = false;
        this.maxMoves = Math.max( 20, this.level * 8 + 6);
        this.movesText.setText(`Moves: ${this.moves}/${this.maxMoves}`);
        this.levelText.setText(`Level: ${this.level}`);

        this.grid = Array.from({length: this.size}, ()=> Array(this.size).fill(1));
        const scrambled = Math.min(2 + this.level , 8);
        for (let i = 0; i<scrambled; i++){
            // phaser is pretty cooooll gng
            const r = Phaser.Math.Between(0, this.size - 1);
            const c = Phaser.Math.Between(0, this.size -1);
            this.applyCross(r,c);
        }
        if (this.isSolved()){
            this.applyCross(2,2);
        }
        this.renderBoard(); 
    }
}