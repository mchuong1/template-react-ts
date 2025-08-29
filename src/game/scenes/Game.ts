import { EventBus } from '../EventBus';
import { Scene } from 'phaser';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    gameText: Phaser.GameObjects.Text;

    player: Phaser.Physics.Arcade.Sprite;
    cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    coins: Phaser.Physics.Arcade.Group;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.camera = this.cameras.main;
        // this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'map1');
        // this.background.setAlpha(0.5);
        this.background.setScale(4, 4);

        this.player = this.physics.add.sprite(512, 384, 'player_stand');
        this.player.setOrigin(0.5, 0.5);
        this.player.setScale(2, 2);
        this.player.setBounce(0.2);
        this.player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNames('player_west', { start: 0, end: 5 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNames('player_east', { start: 0, end: 5 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'up',
            frames: this.anims.generateFrameNames('player_north', { start: 0, end: 5 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'down',
            frames: this.anims.generateFrameNames('player_south', { start: 0, end: 5 }),
            frameRate: 10,
            repeat: -1
        });

        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }

        this.coins = this.physics.add.group({
            key: 'coin',
            repeat: 11,
            setXY: { x: 12, y: 0, stepX: 70 }
        });

        this.coins.setOrigin(-1.5, -1.5);

        this.anims.create({
            key: 'coin-spin',
            frames: this.anims.generateFrameNames('coin', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.coins.children.iterate((child) => {
            const sprite = child as Phaser.Physics.Arcade.Sprite;
            if (sprite.anims) {
                sprite.anims.play('coin-spin', true);
            }
            return null;
        });

        // this.physics.add.collider(this.player, this.coins);

        this.physics.add.overlap(this.player, this.coins, (player, coin) => this.collectCoin(player, coin), undefined, this);


        // this.gameText = this.add.text(512, 384, 'Make something fun!\nand share it with us:\nsupport@phaser.io', {
        //     fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
        //     stroke: '#000000', strokeThickness: 8,
        //     align: 'center'
        // }).setOrigin(0.5).setDepth(100);

        EventBus.emit('current-scene-ready', this);
    }

    update(): void {
        this.player.setVelocity(0, 0);
        if (this.cursors.left.isDown)
        {
            this.player.setVelocityX(-160);
            this.player.anims.play('left', true);
        }
        else if (this.cursors.right.isDown)
        {
            this.player.setVelocityX(160);
            this.player.anims.play('right', true);
        }

        if (this.cursors.up.isDown)
        {
            this.player.setVelocityY(-160);
            this.player.anims.play('up', true);
        }
        else if (this.cursors.down.isDown)
        {
            this.player.setVelocityY(160);
            this.player.anims.play('down', true);
        }

        

            // If no key is pressed, stop animation
        if (
            !this.cursors.left.isDown &&
            !this.cursors.right.isDown &&
            !this.cursors.up.isDown &&
            !this.cursors.down.isDown
        ) {
            this.player.anims.stop();
        }
    }

    changeScene ()
    {
        this.scene.start('GameOver');
    }

collectCoin(
    player: Phaser.GameObjects.GameObject | Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody | Phaser.Tilemaps.Tile,
    coin: Phaser.GameObjects.GameObject | Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody | Phaser.Tilemaps.Tile
) {
    // Only disable if coin is a physics sprite with disableBody method
    if (
        coin &&
        typeof (coin as Phaser.Physics.Arcade.Sprite).disableBody === 'function'
    ) {
        (coin as Phaser.Physics.Arcade.Sprite).disableBody(true, true);
    }
}
}
