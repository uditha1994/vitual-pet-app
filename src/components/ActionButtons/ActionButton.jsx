import { useState } from "react";

const ActionButton = (stateInfo, onFeed, onPlay, onSleep, onHeal, onSpecial, pet) => {

    const [cooldowns, setCooldown] = useState({});

    // Action button conguration
    const actions = [
        {
            id: 'feed',
            label: 'Feed',
            emoji: '🍲',
            desription: `Give ${pet.name} some ${pet.characteristics.favoriteFood}`,
            action: onFeed,
            available: stateInfo.actions.includes('feed'),
            color: '#e74c3c',
            disabled: pet.hunger > 90,
            cooldown: 2000
        },
        {
            id: 'play',
            label: 'Play',
            emoji: '🤾‍♂️',
            desription: `Play with ${pet.name}`,
            action: onPlay,
            available: stateInfo.actions.includes('play'),
            color: '#f39c12',
            disabled: pet.energy > 15,
            cooldown: 3000
        },
        {
            id: 'sleep',
            label: 'Sleep',
            emoji: '😴',
            desription: `Let ${pet.name} sleep and rest`,
            action: onSleep,
            available: stateInfo.actions.includes('sleep'),
            color: '#3498db',
            disabled: pet.energy > 80,
            cooldown: 2000
        },
        {
            id: 'special',
            label: 'Special',
            emoji: '🚀',
            desription: `Get ${pet.name} special training`,
            action: onSpecial,
            available: stateInfo.actions.includes('special'),
            color: '#9b59b6',
            disabled: pet.energy > 30,
            cooldown: 8000
        },
        {
            id: 'heal',
            label: 'Heal',
            emoji: '💊',
            desription: `Healing ${pet.name}`,
            action: onHeal,
            available: stateInfo.actions.includes('heal'),
            color: '#e91e63',
            disabled: pet.heal > 90,
            cooldown: 10000
        }
    ];

    const handleActionwithCooldown = (action, actionFn, cooldownTime = 2000) => {
        if (cooldowns[action]) return;

        actionFn();

        setCooldown(prev => ({ ...prev, [action]: true }));

        setTimeout(() => {
            setCooldown(prev => ({ ...prev, [action]: false }));
        }, cooldownTime);
    };

    const getButtonClass = (action) => {
        const classes = ['action-button'];

        if (!action.available) classes.push('unavailable');
        if (action.disabled) classes.push('disabled');
        if (cooldowns[action.id]) classes.push('cooldown');

        return classes.join(' ');
    }

    return (
        <div className="action-buttons">
            <h3 className="actions-title">Actions</h3>

            <div className="button-grid">
                {actions.map((action) => (
                    <div key={action.id} className="button-container">
                        <button
                            className={getButtonClass(action)}
                            onClick={() => handleActionwithCooldown(action.id, action.action, action.cooldown)}
                            style={{
                                '--button-color': action.color,
                            }}
                        >
                            <span className="button-emoji">{action.emoji}</span>
                            <span className="button-label">{action.label}</span>

                            {cooldowns[action.id] && (
                                <div className="cooldown-overlay">
                                    <div className="cooldown-spinner"></div>
                                </div>
                            )}
                        </button>

                        <div className="button-tooltip">
                            {action.desription}
                            {action.disabled && (
                                <div className="tooltip-warning">
                                    {action.id === 'feed' && 'Pet is not hungry'}
                                    {action.id === 'play' && 'Pet is too tired'}
                                    {action.id === 'sleep' && 'Pet is not tired'}
                                    {action.id === 'heal' && 'Pet is very healthy'}
                                    {action.id === 'special' && 'Pet is not enough energy'}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Action history */}
            <div className="action-info">
                <p className="state-message">{stateInfo.message}</p>
                <div className="available-actions">
                    Available actions: {stateInfo.actions.join(', ')}
                </div>
            </div>
        </div>
    )
};

export default ActionButton;