/**
 * Pet Creation Factory 
 * creates different types of pets with specific characteristics
 */

class Pet {
    constructor(type, name, characteristics) {
        this.type = type;
        this.name = name;
        this.characteristics = characteristics;
        this.health = 100;
        this.happiness = 100;
        this.energy = 100;
        this.hunger = 100;
    }
}

class PetFactory {
    //factory method to create different pet types
    static createPet(type, name) {
        switch (type.toLowercase()) {
            case 'cat':
                return new Pet(type, name, {
                    emoji: '🐱',
                    personality: 'independent',
                    favoriteFood: '🐟',
                    sleepHours: '18',
                    playStyle: 'lazy',
                    sounds: ['purr', 'meow']
                });

            case 'dog':
                return new Pet(type, name, {
                    emoji: '🐶',
                    personality: 'loyal',
                    favoriteFood: '🦴',
                    sleepHours: '8',
                    playStyle: 'energetic',
                    sounds: ['bark', 'woof']
                });

            case 'rabbit':
                return new Pet(type, name, {
                    emoji: '🐰',
                    personality: 'timid',
                    favoriteFood: '🥕',
                    sleepHours: '20',
                    playStyle: 'gentel',
                    sounds: ['purr', 'squeak']
                });

                case 'cow':
                return new Pet(type, name, {
                    emoji: '🐮',
                    personality: 'magical',
                    favoriteFood: '🌾',
                    sleepHours: '6',
                    playStyle: 'normal',
                    sounds: ['moo', 'squeak']
                });

            default:
                return new Pet(type, name, {
                    emoji: '🐱',
                    personality: 'independent',
                    favoriteFood: '🐟',
                    sleepHours: '18',
                    playStyle: 'lazy',
                    sounds: ['purr', 'meow']
                });
        }
    }

    static getAvailableTypes(){
        return ['cat', 'dog', 'rabbit', 'cow'];
    }
}

export default PetFactory;