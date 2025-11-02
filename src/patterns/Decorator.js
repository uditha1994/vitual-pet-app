/**
 * Pet Training system
 * Adds additional training abilities to pets
 */

class BasePet {
    constructor(pet) {
        this.pet = pet;
    }

    //Base pet method
    eat() {
        this.pet.hunger = Math.min(100, this.pet.hunger + 20);
        return `${this.pet.name} is eating ${this.pet.characteristics.favoriteFood}`;
    }

    play() {
        this.pet.happiness = Math.min(100, this.pet.happiness + 15);
        this.pet.enery = Math.max(0, this.pet.enery - 10);
        return `${this.pet.name} is playing!`;
    }

    sleep() {
        this.pet.enery = Math.min(100, this.pet.enery + 30);
        return `${this.pet.name} is sleeping peacefully`;
    }

    //get training informations
    getTraining() {
        return [];
    }
}

//Base Traning Decorator
class TrainingDecorator extends BasePet {
    constructor(pet, trainingName) {
        super(pet);
        this.trainingName = trainingName;
    }
    getTraing() {
        const baseTraining = this.pet.getTraining ? this.pet.getTraining() : [];
        return [...baseTraining, this.trainingName];
    }
}

//Speed training
class SpeedTrainingDecorator extends TrainingDecorator {
    constructor(pet) {
        super(pet, 'Speed Training');
    }

    play() {
        this.pet.happiness = Math.min(100, this.pet.happiness + 20);
        this.pet.energy = Math.max(0, this.pet.energy - 7);
        return `${this.pet.name} plays with super speed!!!`;
    }

    sprint() {
        if (this.pet.energy > 15) {
            this.pet.energy -= 15;
            this.pet.happiness = Math.min(this.pet.happiness + 25);
            return `${this.pet.name} runs super fast around the ground...`;
        }
        return `${this.pet.name} is too tired to sprint`;;
    }
}

class StrengthTrainingDecorator extends TrainingDecorator {
    constructor(pet) {
        super(pet, 'Strength Training');
    }

    eat() {
        const result = super.eat();
        this.pet.health = Math.min(100, this.pet.health + 5);//health bonus
        return `${result} Strong helth!!`;
    }

    sleep() {
        this.pet.energy = Math.min(100, this.pet.energy + 35);
        this.pet.health = Math.min(100, this.pet.health + 5);
        return `${this.pet.name} sleeps deeply, become stronger!!`;
    }

    showStrength() {
        if (this.pet.energy >= 20) {
            this.pet.energy -= 20;
            this.pet.happiness = Math.min(100, this.pet.happiness + 30);
            return `${this.pet.name} lifts heavy objects...`;
        }
        return `${this.pet.name} need more energy to show strength`;;
    }
}

class SmartTrainingDecorator extends TrainingDecorator {
    constructor(pet) {
        super(pet, "Smart Training");
    }

    play() {
        this.pet.happiness = Math.min(100, this.pet.happiness + 25);
        this.pet.energy = Math.max(0, this.pet.energy - 5);
        return `${this.pet.name} solves puzzles !!`;
    }

    solvePuzzel() {
        if (this.pet.energy > 10) {
            this.pet.energy -= 10;
            this.pet.happiness = Math.min(100, this.pet.happiness + 35);
            return `${this.pet.name} diffrent puzzle solve quickly`
        }
        return `${this.pet.name} needs to rest for mind game`;
    }
}

class MagicTrainingDecorator extends TrainingDecorator {
    constructor(pet) {
        super(pet, 'Magic Training');
    }

    eat() {
        // Magic pets can enhance their food
        const result = super.eat();
        this.pet.happiness = Math.min(100, this.pet.happiness + 10); // Magic makes food taste better
        return `${result} ✨ The food sparkles with magic!`;
    }

    sleep() {
        // Magical rest is more restorative
        this.pet.energy = Math.min(100, this.pet.energy + 40); // +10 bonus
        this.pet.health = Math.min(100, this.pet.health + 10);
        return `${this.pet.name} sleeps in a magical dream! 🌙✨`;
    }

    // Special magic ability
    castSpell() {
        if (this.pet.energy >= 25) {
            this.pet.energy -= 25;
            this.pet.happiness = Math.min(100, this.pet.happiness + 40);
            const spells = [
                `${this.pet.name} creates beautiful sparkles! ✨`,
                `${this.pet.name} makes flowers appear! 🌸`,
                `${this.pet.name} summons a rainbow! 🌈`
            ];
            return spells[Math.floor(Math.random() * spells.length)];
        }
        return `${this.pet.name} needs more energy for magic...`;
    }
}

//Available traning types
export const TrainingTypes = {
    speed: {
        name: 'Speed Training',
        description: 'Makes your pet faster and energitic',
        emoji: '⚡️',
        decorator: SpeedTrainingDecorator
    },
    strength: {
        name: 'Strength Training',
        description: 'Makes your pet stronger',
        emoji: '💪🏻',
        decorator: StrengthTrainingDecorator
    },
    smart: {
        name: 'Smart Training',
        description: 'Makes your pet more intelligent',
        emoji: '🧠',
        decorator: SmartTrainingDecorator
    },
    magic: {
        name: 'Magic Training',
        description: 'Makes your pet magical',
        emoji: '🪄',
        decorator: MagicTrainingDecorator
    }
}

export const TrainingCompatability = {
    cat: ['speed'],
    dog: ['speed', 'smart', 'strength'],
    rabbit: ['speed', 'smart'],
    cow: ['strength', 'magic']
}

export function applyTraining(pet, trainingType) {
    const training = TrainingTypes[trainingType];
    if (!training) {
        throw new Error(`Unknown training: ${trainingType}`);
    }

    //check if pets can apply this training
    const canLearn = TrainingCompatability[pet.type]?.includes(trainingType);
    if (!canLearn) throw new Error(`${pet.type} can't learn ${trainingType}`);

    return new training.decorator(pet);
}

export function getAvailableTrainings(petType) {
    const available = TrainingCompatability[petType] || [];
    return available.map(type => ({
        type,
        ...TrainingTypes[type]
    }));
}

export function hasTraining(pet, trainigType) {
    const trainings = pet.getTraining ? pet.getTraining() : [];
    const trainingName = TrainingCompatability[trainigType]?.name;
    return trainings.includes(trainingName);
}

export { BasePet, TrainingDecorator, SpeedTrainingDecorator, StrengthTrainingDecorator, SmartTrainingDecorator, MagicTrainingDecorator };

export default {
    BasePet,
    TrainingTypes, applyTraining, getAvailableTrainings, hasTraining
}