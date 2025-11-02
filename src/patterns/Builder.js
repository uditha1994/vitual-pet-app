/**
 * Pet Customization bilder
 * allows step-by step customizations 
 */

class PetCustomization {
    constructor() {
        this.accessories = [];
        this.color = {};
        this.animations = [];
        this.background = 'default';
    }
}

class PetCustomizationBuilder {
    constructor() {
        this.customization = new PetCustomization();
    }

    addAccessory(accessory) {
        rhis.customization.accessories.push(accessory);
        return this; //return this for method chaining
    }

    setColors(colors) {
        this.customization.color = { ...this.customization.color, ...colors };
        return this;
    }

    addAnimation(animation) {
        this.customization.animations.push(animation);
        return this;
    }

    setBackground(background) {
        this.customization.background = background;
        return this;
    }

    //build and return the final customization
    build() {
        return this.customization;
    }

    reset() {
        this.customization = new PetCustomization();
        return this;
    }
}

//available customizations options
export const CustomizationOptions = {
    accessories: [
        { id: 'hat', name: 'Party Hat', emoji: '🎩', cost: 10 },
        { id: 'glasses', name: 'Cool Glasses', emoji: '🕶️', cost: 15 },
        { id: 'bow', name: 'Cute Bow', emoji: '🎀', cost: 8 },
        { id: 'crown', name: 'Royal Crown', emoji: '👑', cost: 25 }
    ],
    colors: [
        { id: 'primary', name: 'Primary Color', options: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'] },
        { id: 'secondary', name: 'Secondary Color', options: ['#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'] }
    ],
    animations: [
        { id: 'bounce', name: 'Bouncy', description: 'Pet bounces happily' },
        { id: 'glow', name: 'Magical Glow', description: 'Pet has a magical aura' },
        { id: 'float', name: 'Floating', description: 'Pet floats gently' }
    ],
    backgrounds: [
        { id: 'forest', name: 'Enchanted Forest', emoji: '🌲' },
        { id: 'space', name: 'Space Adventure', emoji: '🌌' },
        { id: 'beach', name: 'Tropical Beach', emoji: '🏖️' },
        { id: 'castle', name: 'Magic Castle', emoji: '🏰' }
    ]
}

export default PetCustomizationBuilder;

