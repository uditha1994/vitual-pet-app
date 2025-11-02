import { useState } from "react";

import GameStateManager from './patterns/Singleton';
import PetFactory from './patterns/Factory';
import PetCustomizationBuilder from './patterns/Builder';
import { BasePet, TrainingDecorator, SpeedTrainingDecorator, StrengthTrainingDecorator, SmartTrainingDecorator, MagicTrainingDecorator } from './patterns/Decorator'
import PetStateContext from './patterns/State';
import PetProrotypeRegistry from './patterns/Prototype';
import WeatherToPetAdapter from "./patterns/Adapter";

function App() {
    //Initialize singleton and managers
    const [gameManager] = useState(() => new GameStateManager());
    const [stateManager] = useState(()=> new PetStateContext());
    const [weatherAdapter] = useState(()=> new WeatherToPetAdapter());
    const [prototypeRegistry] = useState(()=> new PetProrotypeRegistry());

    const [pet, setPet] = useState(()=>PetFactory.createPet('cat', 'Bella'));
    const [petBehavior, setPetBehavior] = useState(null);
    const [currentMood, setCurrentMood] = useState(null);
    const [customization, setCustomization] = useState(null);
    const [weather, setWeather] = useState(null);
}

export default App;