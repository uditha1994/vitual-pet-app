/**
 * Manages diffrent states of the pet (Happy, Hungry, Tired, Sick)
 */

class PetState {
    constructor(name) {
        this.name = name;
    }

    //abstract methods to be implemented by concrete states class
    getEmoji() { throw new Error('getEmoji must be implemented'); }

    getAnimation() { throw new Error('getAnimation must be implemented'); }

    getStatusText() { throw new Error('getStatusText must be implemented'); }

    getAvalilableActions() { throw new Error('getAvalilableActions must be implemented'); }
}

class HappyState extends PetState {
    constructor() {
        super('Happy')
    }

    getEmoji() {
        return '😀';
    }

    getAnimation() {
        return 'bounce';
    }

    getStatusText() {
        return 'Your pet is happy!!';
    }

    getAvalilableActions() {
        return ['play', 'sleep', 'feed', 'special'];
    }
}

class TiredState extends PetState {
    constructor() {
        super('Tired');
    }

    getEmoji() {
        return '😮‍💨';
    }

    getAnimation() {
        return 'slow';
    }

    getStatusText() {
        return 'Your pet is tired and need to rest!!';
    }

    getAvalilableActions() {
        return ['sleep', 'feed'];
    }
}

class HungryState extends PetState {
    constructor() {
        super('Hungry');
    }

    getEmoji() {
        return '🤤';
    }

    getAnimation() {
        return 'shake';
    }

    getStatusText() {
        return 'Your pet is hungry and needs foods';
    }

    getAvalilableActions() {
        return ['feed', 'play'];
    }
}

class SickState extends PetState {
    constructor() {
        super('Sick');
    }

    getEmoji() {
        return '😰';
    }

    getAnimation() {
        return 'wobble';
    }

    getStatusText() {
        return 'Your pet is not feeling weel and need care!!';
    }

    getAvalilableActions() {
        return ['sleep', 'feed', 'heal'];
    }
}

//State Context - manage state trasitions
class PetStateContext {
    constructor() {
        this.states = {
            happy: new HappyState(),
            hungry: new HungryState(),
            tired: new TiredState(),
            sick: new SickState()
        }
        this.currentState = this.states.happy;
    }

    getCurrentState() {
        return this.currentState;
    }

    getStateInfo() {
        return {
            name: this.currentState.name,
            emoji: this.currentState.getEmoji(),
            animation: this.currentState.getAnimation(),
            message: this.currentState.getStatusText(),
            actions: this.currentState.getAvalilableActions()
        };
    }

    updateState(pet) {
        const { hunger, energy, health, happiness } = pet;

        if (health < 30) {
            this.currentState = this.states.sick;
        } else if (hunger < 25) {
            this.currentState = this.states.hungry;
        } else if (energy < 30) {
            this.currentState = this.states.tired;
        } else if (happiness > 70 && energy > 60) {

        } else {
            this.currentState = this.states.happy;
        }
    }
}

export default PetStateContext;
export { HappyState, HungryState, TiredState, SickState };
