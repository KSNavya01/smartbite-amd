// --- Daily Health Tips Array ---
const healthTips = [
    "Drink at least 8 glasses of water a day to stay hydrated. 💧",
    "Eating a balanced breakfast sets the tone for your entire day. 🍳",
    "Include a source of protein in every meal to keep you full longer. 🍗",
    "A handful of mixed nuts is a great brain-boosting snack. 🥜",
    "Don't skip meals; it can lead to overeating later in the day. 🍽️",
    "Try to eat a rainbow of fruits and vegetables for diverse nutrients. 🌈",
    "Take short walks after meals to aid digestion and blood sugar levels. 🚶‍♀️"
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Set a random daily tip on load
    const tipElement = document.getElementById('daily-tip-text');
    const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
    tipElement.textContent = randomTip;

    // Attach event listener to the recommendation button
    const btn = document.getElementById('get-recommendation-btn');
    btn.addEventListener('click', handleRecommendationClick);
});

// --- Event Handlers ---
function handleRecommendationClick() {
    const moodSelect = document.getElementById('mood');
    const timeSelect = document.getElementById('time');
    const weatherSelect = document.getElementById('weather');
    const errorMsg = document.getElementById('error-message');
    const resultSection = document.getElementById('result-section');

    const mood = moodSelect.value;
    const time = timeSelect.value;
    const weather = weatherSelect.value;

    // Input Validation
    if (!mood || !time || !weather) {
        errorMsg.classList.remove('hidden');
        resultSection.classList.add('hidden');
        return;
    }

    // Hide error if validation passes
    errorMsg.classList.add('hidden');

    // Get recommendation based on context
    const recommendation = getSmartRecommendation(mood, time, weather);

    // Update UI with recommendation
    document.getElementById('food-suggestion').textContent = recommendation.food;
    document.getElementById('health-benefit').textContent = recommendation.benefit;

    // Show result section with smooth animation
    // Removing and re-adding class to trigger animation if clicked multiple times
    resultSection.classList.remove('hidden');
    resultSection.style.animation = 'none';
    resultSection.offsetHeight; /* trigger reflow */
    resultSection.style.animation = null;
}

// --- Smart Recommendation Engine ---
function getSmartRecommendation(mood, time, weather) {
    // This function mimics an AI decision engine using structured logic.
    // Priorities: Sickness > Mood > Time/Weather combos

    // Priority 1: Sickness
    if (mood === 'sick') {
        if (weather === 'hot') {
            return {
                food: "🥥 Chilled Coconut Water & Fresh Fruit",
                benefit: "Hydrates your body and provides essential vitamins without feeling heavy on the stomach."
            };
        } else {
            return {
                food: "🥣 Warm Chicken or Veggie Broth",
                benefit: "Soothing for the throat, easy to digest, and packed with healing nutrients."
            };
        }
    }

    // Priority 2: Tiredness
    if (mood === 'tired') {
        if (time === 'morning') {
            return {
                food: "🥑 Avocado Toast with a Poached Egg",
                benefit: "Provides healthy fats and protein for a sustained, slow-release energy boost."
            };
        } else if (time === 'afternoon') {
            return {
                food: "🍎 Apple Slices with Almond Butter",
                benefit: "A natural sugar kick balanced with healthy fats to conquer the midday slump without a crash."
            };
        } else { // Night
            return {
                food: "🍌 Banana & Chamomile Tea",
                benefit: "Bananas contain magnesium to relax muscles, while chamomile promotes deep, restful sleep."
            };
        }
    }

    // Priority 3: Stress
    if (mood === 'stressed') {
        return {
            food: "🍫 Dark Chocolate & Mixed Nuts",
            benefit: "Dark chocolate can reduce stress hormones, while nuts provide magnesium to calm the nervous system."
        };
    }

    // Priority 4: Energetic & General
    if (mood === 'energetic') {
        if (weather === 'hot') {
            return {
                food: "🥗 Fresh Quinoa Salad with Lemon Dressing",
                benefit: "Light, refreshing, and packed with complex carbs to maintain your high energy levels."
            };
        } else if (weather === 'cold' || weather === 'rainy') {
            if (time === 'morning') {
                return {
                    food: "🥣 Warm Oatmeal with Berries",
                    benefit: "Hearty and warming, giving you the solid fuel needed for an active day."
                };
            } else {
                return {
                    food: "🍛 Spicy Sweet Potato Curry",
                    benefit: "Warming spices boost metabolism and sweet potatoes provide excellent lasting energy."
                };
            }
        }
    }

    // Fallback recommendation
    return {
        food: "🥪 Balanced Turkey or Hummus Wrap",
        benefit: "A highly versatile option providing a good mix of carbs, lean protein, and greens."
    };
}
