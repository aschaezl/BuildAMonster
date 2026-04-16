class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        this.lArmX = 180;
        this.lArmY = 400;
        this.rArmX = 415;
        this.rArmY = 400;
        this.lLegX = 230;
        this.lLegY = 480;
        this.rLegX = 370;
        this.rLegY = 480;
        this.lEyeX = 265;
        this.lEyeY = 335;
        this.rEyeX = 335;
        this.rEyeY = 335;
        this.mouthX = 300;
        this.mouthY = 385;
        this.acc1X = 260;
        this.acc1Y = 260;
        this.acc2X = 325;
        this.acc2Y = 275;
        
        this.sKey = null;
        this.fKey = null;
        this.aKey = null;
        this.dKey = null;
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_darkD.png");

        my.sprite.lArm = this.add.sprite(this.lArmX, this.lArmY, "monsterParts", "arm_darkC.png");
        my.sprite.lArm.flipX = true;
        my.sprite.rArm = this.add.sprite(this.rArmX, this.rArmY, "monsterParts", "arm_blueA.png");

        my.sprite.lLeg = this.add.sprite(this.lLegX, this.lLegY, "monsterParts", "leg_darkE.png");
        my.sprite.lLeg.flipX = true;
        my.sprite.rLeg = this.add.sprite(this.rLegX, this.rLegY, "monsterParts", "leg_darkE.png");
        
        my.sprite.lEye = this.add.sprite(this.lEyeX, this.lEyeY, "monsterParts", "eye_blue.png");
        my.sprite.lEye.flipX = true;
        my.sprite.rEye = this.add.sprite(this.rEyeX, this.rEyeY, "monsterParts", "eye_psycho_light.png");

        my.sprite.hapMouth = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangMouth = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouthJ.png");
        my.sprite.fangMouth.visible = false;
        
        my.sprite.acc1 = this.add.sprite(this.acc1X, this.acc1Y, "monsterParts", "detail_white_antenna_large.png");
        my.sprite.acc1.flipX = true;
        my.sprite.acc2 = this.add.sprite(this.acc2X, this.acc2Y, "monsterParts", "detail_dark_horn_large.png");


        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.fangMouth.visible = true;
            my.sprite.hapMouth.visible = false;
        } else if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.fangMouth.visible = false;
            my.sprite.hapMouth.visible = true;
        } else if (this.aKey.isDown) {
            //my.sprite.body.x -= 1;
            for (let asset in my.sprite) {
                my.sprite[asset].x -= 1;
            }
        } else if (this.dKey.isDown) {
            //my.sprite.body.x -= 1;
            for (let asset in my.sprite) {
                my.sprite[asset].x += 1;
            }
       } 
    }

}