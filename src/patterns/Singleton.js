/**
 * Singleton Pattern - Game State Manager
 * Ensures only one instance of the game state exists throughout the app
 */
class GameStateManager {
    constructor() {
        if (GameStateManager.instance) {
            return GameStateManager.instance;
        }

        this.state = {
            score: 0,
            level: 1,
            achivemenets: [],
            settings: {
                soundEnabled: true,
                animationsEnabled: true
            }
        };

        GameStateManager.instance = this;
    }

    //get current game state
    getState() {
        return this.state;
    }

    //update game state
    updateState(newState) {
        this.state = { ...this.state, ...newState };
    }

    //add achievement
    addAchievment(achievement) {
        if (!this.state.achivemenets.includes(achievement)) {
            this.state.achivemenets.push(achievement);
        }
    }

    //reset game state
    reset() {
        this.state = {
            score: 0,
            level: 1,
            achievement: [],
            settings: this.state.settings
        }
    }
}

export default GameStateManager;