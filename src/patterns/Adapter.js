/**
 * Adapter Pattern - External API Integration
 * Adapt external weather API to work with pet system
 */

class WeatherAPI {
    static async getWeatherData() {
        // API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const weatherTypes = ['rainy', 'cloudy', 'sunny', 'stormy'];
        const randomWeather = weatherTypes[Math.floor(Math.random * weatherTypes.length)];

        return {
            condition: randomWeather,
            temperature: Math.floor(Math.random() * 30) + 10, //temp between 10-30
            humidity: Math.floor(Math.random() * 100),
            timestamp: new Date().toISOString()
        }
    }
}

//Adapter to convert weather data to pet effect
class WeatherToPetAdapter {
    constructor() {
        this.weatherEffets = {
            sunny: {
                emoji: '☀️',
                moodBonus: 10,
                energyBonus: 5,
                message: 'Beautiful sunny day! Your pet feels energized!',
                background: 'linear-gradient(135deg, #ffeaa7, #fab1a0)'
            },
            rainy: {
                emoji: '🌧️',
                moodBonus: -5,
                energyBonus: -3,
                message: 'Rainy day... Your pet feels a bit sleepy.',
                background: 'linear-gradient(135deg, #74b9ff, #0984e3)'
            },
            cloudy: {
                emoji: '☁️',
                moodBonus: 0,
                energyBonus: 0,
                message: 'Cloudy weather. Your pet feels neutral.',
                background: 'linear-gradient(135deg, #ddd, #bbb)'
            },
            snowy: {
                emoji: '❄️',
                moodBonus: 8,
                energyBonus: 3,
                message: 'Snow day! Your pet loves the winter wonderland!',
                background: 'linear-gradient(135deg, #e17055, #fdcb6e)'
            },
            stormy: {
                emoji: '⛈️',
                moodBonus: -8,
                energyBonus: -5,
                message: 'Stormy weather! Your pet is hiding indoors.',
                background: 'linear-gradient(135deg, #2d3436, #636e72)'
            }
        };
    }

    async adaptWeatherToPetEffect() {
        try {
            const weatherData = await WeatherAPI.getWeatherData();
            const effects = this.weatherEffets[weatherData.condition];

            return {
                wether: {
                    condition: weatherData.condition,
                    temperature: weatherData.temperature,
                    emoji: effects.emoji
                },
                petEffects: {
                    happinessChange: effects.moodBonus,
                    energyChange: effects.energyBonus,
                    message: effects.message,
                    backgroundStyle: effects.background
                },
                timestamp: weatherData.timestamp
            };

        } catch (error) {
            //fallback to default weather
            return {
                wether: {
                    condition: 'sunny',
                    temperature: 25,
                    emoji: '☀️'
                },
                petEffects: {
                    happinessChange: 5,
                    energyChange: 2,
                    message: 'Nice weather for pets',
                    backgroundStyle: 'linear-gradient(135deg, #ffeaa7, #fab1a0)'
                },
                timestamp: new Date().toISOString()
            };
        }
    }

    getWeatherEffect(condition) {
        return this.weatherEffets[condition] || this.weatherEffets.sunny;
    }
}

export { WeatherAPI }
export default WeatherToPetAdapter