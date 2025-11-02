import { useState } from "react";
import PetCustomizationBuilder, { CustomizationOptions } from "../../patterns/Builder";

const PetCustomizer = ({ pet, onCutomize, onClose }) => {
    const [builder] = useState(() => new PetCustomizationBuilder());
    const [selectedTab, setSelectedTab] = useState('accessories');
    const [previewCustomization, setPreviewCustomization] = useState(null);

    const tabs = [
        { id: 'accessories', label: 'Accessories', emoji: '👒' },
        { id: 'colors', label: 'Colors', emoji: '🎨' },
        { id: 'animations', label: 'Effects', emoji: '🌟' },
        { id: 'backgrounds', label: 'Backgrounds', emoji: '🖼️' }
    ];

    const handleAccessorySelect = (accrssory) => {
        builder.addAccessory(accrssory.id);
        updatePreview();
    };

    const handleColorSelect = (colorType, color) => {
        builder.setColors({ [colorType]: color });
        updatePreview();
    };

    const handleAnimationSelect = (animation) => {
        builder.addAnimation(animation.id);
        updatePreview();
    };

    const handleBackgroundSelect = (background) => {
        builder.setBackground(background.id);
        updatePreview();
    }

    const updatePreview = () => {
        const customization = builder.build();
        setPreviewCustomization(customization);
    }

    // apply customizzation
    const handleApply = () => {
        const finalCustomization = builder.build();
        onCutomize(finalCustomization);
        onClose();
    }

    const handleReset = () => {
        builder.reset();
        setPreviewCustomization(null);
    }

    const renderAccessories = () => (
        <div className="customization-grid">
            {CustomizationOptions.accessories.map((accessory) => (
                <div
                    key={accessory.id}
                    className="customization-item"
                    onClick={() => handleAccessorySelect(accessory)}
                >
                    <div className="item-preview">
                        <span className="item-emoji">{accessory.emoji}</span>
                    </div>
                    <div className="item-info">
                        <h4>{accessory.name}</h4>
                        <p className="item-cost">{accessory.cost}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default PetCustomizer;