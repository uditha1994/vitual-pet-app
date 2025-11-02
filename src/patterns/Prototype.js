/**
 * Allows cloning of pet configurations and creating variations
 */

class PetPrototype {
    constructor(config) {
        this.type = config.type;
        this.name = config.name;
        this.characteristics = { ...config.characteristics };
        this.stats = { ...config.stats };
        this.customization = { ...config.customization };
        this.achievements = [...(config.achievements || [])];
    }

    clone() {
        return new PetPrototype({
            type: this.type,
            name: this.name,
            characteristics: this.characteristics,
            stats: JSON.parse(JSON.stringify(this.stats)),
            customization: this.customization,
            achievements: [...this.achievements]
        });
    }
}

/**
 * Prototype registry for managing pet templates
 */
class PetPrototypeRegistry {
    constructor() {
        this.prototypes = new Map();
        this.initializeDefaultPrototype();
    }

    //initializing default pet prototype
    initializeDefaultPrototype() {
        const defaultPets = [
            {
                id: 'basic-cat',
                type: 'cat',
                name: 'Bella',
                characteristics: {
                    emoji: '🐱',
                    personality: 'independent',
                    favoriteFood: '🐟',
                    sleepHours: 16,
                    playStyle: 'lazy'
                },
                stats: { hunger: 100, happiness: 100, energy: 100, health: 100 },
                customization: { accessories: [], colors: {}, animations: [] },
                achievements: []
            },
            {
                id: 'basic-dog',
                type: 'dog',
                name: 'Buddy',
                characteristics: {
                    emoji: '🐶',
                    personality: 'loyal',
                    favoriteFood: '🦴',
                    sleepHours: 12,
                    playStyle: 'energetic'
                },
                stats: { hunger: 100, happiness: 100, energy: 100, health: 100 },
                customization: { accessories: [], colors: {}, animations: [] },
                achievements: []
            },
            {
                id: 'magical-dragon',
                type: 'dragon',
                name: 'Sparkles',
                characteristics: {
                    emoji: '🐉',
                    personality: 'magical',
                    favoriteFood: '🔥',
                    sleepHours: 20,
                    playStyle: 'mystical'
                },
                stats: { hunger: 100, happiness: 100, energy: 100, health: 100 },
                customization: {
                    accessories: ['crown'],
                    colors: { primary: '#9b59b6' },
                    animations: ['glow']
                },
                achievements: ['magical-being']
            }
        ];

        defaultPets.forEach(pet => {
            this.prototypes.set(pet.id, new PetPrototype(pet));
        });
    }

    // register new prototype
    register(id, prototype) {
        this.prototypes.set(id, prototype);
    }

    // get prototype by id
    getPrototype(id) {
        const prototype = this.prototypes.get(id);
        return prototype ? prototype.clone() : null;
    }

    getAllPrototypes() {
        const result = {}
        this.prototypes.forEach((prototype, id) => {
            result[id] = {
                id,
                type: prototype.type,
                name: prototype.name,
                preview: prototype.characteristics.emoji
            };
        });
        return result;
    }

    //create custom prototype from existing pet
    createCustomePrototype(id, petData) {
        const prototype = new PetPrototype(petData);
        this.register(id, prototype);
        return prototype;
    }
}

export default PetPrototypeRegistry;
export { PetPrototype };