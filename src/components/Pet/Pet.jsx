import { useEffect, useState } from "react";

const Pet = ({ pet, stateInfo, customization, mood, isLoading }) => {
    const [isAnimation, setIsAnimation] = useState(false);
    const [currentAnimation, setCurrentAnimation] = useState('idle');

    useEffect(() => {
        if (stateInfo.animation) {
            setCurrentAnimation(stateInfo.animation);
            setIsAnimation(true);

            //reset animation after timeout
            const timer = setTimeout(() => {
                setIsAnimation(false);
                setCurrentAnimation('idle');
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [stateInfo.animation]);

    const handlePetClick = () => {
        setIsAnimation(true);
        setCurrentAnimation('bounce');

        setTimeout(() => {
            setIsAnimation(false);
            setCurrentAnimation('idle');
        }, 2000);
    };

    const getPetDisplay = () => {
        let display = pet.characteristics.emoji;

        if (customization?.accessories?.length > 0) {
            const accessory = customization.accessories[0];
            const accessoryEmoji = {
                'hat': '👒',
                'glasses': '👓',
                'bow': '🎀',
                'crown': '👑'
            };
            display = accessoryEmoji[accessory] || display;
        }

        return display;
    };

    const getAnimationClasses = () => {
        const classes = ['pet-sprite'];

        if (isAnimation) {
            classes.push(`animate-${currentAnimation}`);
        }

        if (customization?.animations?.length > 0) {
            classes.push(`effect-${customization.animations[0]}`);
        }

        return classes.join(' ');
    }

    const getPetStyle = () => {
        const style = {};

        if (customization?.colors?.primary) {
            style.filter = ``;
        }

        return style;
    }

    return (
        <div className="pet-display">
            {/* Pet name and state */}
            <div className="pet-info">
                <h2 className="pet-name">{pet.name}</h2>
                <div className="pet-state">
                    <span className="state-emoji">{stateInfo.emoji}</span>
                    <span className="state-name">{stateInfo.name}</span>
                    <span className="mood-emoji">{mood.emoji}</span>
                </div>
            </div>

            {/* Pet sprite */}
            <div
                className="pet-container"
                style={getPetStyle()}
                onClick={handlePetClick}
            >
                <div className={getAnimationClasses()}>
                    <span className="pet-emoji">{getPetDisplay()}</span>
                </div>
            </div>

            {/* ststus message */}
            <div className="pet-status-message">
                <p>{stateInfo.message}</p>
                <p>Mood: {mood.name} - {mood.description}</p>
            </div>

            {/* Pet type info */}
            <div className="pet-details">
                <div className="detail-item">
                    <span className="detail-label">Type:</span>
                    <span className="detail-value">{pet.type}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Personality:</span>
                    <span className="detail-value">{pet.characteristics.personality}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Favorite Food:</span>
                    <span className="detail-value">{pet.characteristics.favoriteFood}</span>
                </div>
            </div>
        </div>
    )
}

export default Pet;