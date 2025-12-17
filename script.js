document.addEventListener('DOMContentLoaded', () => {
    const textarea = document.getElementById('thought-input');
    const h1 = document.getElementById('prompt-text');
    const actions = document.getElementById('action-bar');
    const releaseBtn = document.getElementById('btn-release');
    const breatheBtn = document.getElementById('btn-breathe');
    const releaseMsg = document.getElementById('release-message');
    const breathingOverlay = document.getElementById('breathing-overlay');
    const breathingText = document.getElementById('breathing-text');
    const breathingCircle = document.querySelector('.breathing-circle');

    // Autofocus to show pointer immediately
    textarea.focus();

    let isReleasing = false;

    // Auto-expand textarea
    function adjustHeight() {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }

    // Handle typing state
    textarea.addEventListener('input', () => {
        adjustHeight();

        if (textarea.value.trim().length > 0) {
            document.body.classList.add('writing');
            document.body.classList.add('has-content');
        } else {
            document.body.classList.remove('writing');
            document.body.classList.remove('has-content');
        }
    });

    // Release Logic
    releaseBtn.addEventListener('click', () => {
        if (isReleasing) return;
        isReleasing = true;

        // 1. Hide buttons
        actions.style.opacity = '0';
        actions.style.pointerEvents = 'none';

        // 2. Prepare text for animation
        const text = textarea.value;
        const rect = textarea.getBoundingClientRect();

        // Hide original textarea
        textarea.style.opacity = '0';
        h1.style.opacity = '0';

        // Create animation container
        const floatingContainer = document.createElement('div');
        floatingContainer.style.position = 'absolute';
        floatingContainer.style.left = rect.left + 'px';
        floatingContainer.style.top = rect.top + 'px';
        floatingContainer.style.width = rect.width + 'px';
        floatingContainer.style.height = rect.height + 'px';
        floatingContainer.style.fontFamily = getComputedStyle(textarea).fontFamily;
        floatingContainer.style.fontSize = getComputedStyle(textarea).fontSize;
        floatingContainer.style.lineHeight = getComputedStyle(textarea).lineHeight;
        floatingContainer.style.color = getComputedStyle(textarea).color;
        floatingContainer.style.whiteSpace = 'pre-wrap';
        floatingContainer.style.textAlign = 'center';
        floatingContainer.style.pointerEvents = 'none';

        // Split text into words for animation
        const chars = text.split('');
        let html = '';

        // Randomize animation style for this release
        const animTypes = ['driftUp', 'driftDown', 'driftScatter'];
        const selectedAnim = animTypes[Math.floor(Math.random() * animTypes.length)];

        chars.forEach((char, i) => {
            const delay = Math.random() * 1.5;
            const rot = (Math.random() - 0.5) * 60; // Increased rotation

            // For scatter
            const tx = (Math.random() - 0.5) * 200 + 'px';
            const ty = (Math.random() - 0.5) * 200 + 'px';

            let animationStyle = '';
            if (selectedAnim === 'driftScatter') {
                animationStyle = `animation: ${selectedAnim} 2s forwards ease-in-out; --tx: ${tx}; --ty: ${ty};`;
            } else {
                animationStyle = `animation: ${selectedAnim} 2.5s forwards ease-in-out; --r:${rot}deg;`;
            }

            html += `<span style="opacity:1; display:inline-block; transition-delay: ${delay}s; transform: translateY(0); ${animationStyle} animation-delay: ${delay}s" class="drift-char">${char}</span>`;
        });
        floatingContainer.innerHTML = html;
        document.body.appendChild(floatingContainer);

        // 3. Show success message (Random Quote) after animation
        const quotes = [
            "You don’t have to carry this anymore.",
            "It is okay to let go.",
            "This moment is a new beginning.",
            "Breathe. You are here.",
            "Weightless.",
            "The heavy is gone.",
            "Peace is within you.",
            "You are enough, just as you are.",
            "Sent to the void.",
            "Drifting away..."
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        releaseMsg.textContent = randomQuote;

        setTimeout(() => {
            document.body.removeChild(floatingContainer);
            releaseMsg.classList.add('show-message');

            // 4. Transition to Breathing after quote
            setTimeout(() => {
                releaseMsg.classList.remove('show-message');
                startBreathingSession();
            }, 5000);
        }, 3500);
    });

    function resetState() {
        textarea.value = '';
        textarea.style.opacity = '1';
        textarea.style.height = 'auto'; // Reset height
        h1.style.opacity = ''; // Reset to CSS default
        document.body.classList.remove('writing');
        document.body.classList.remove('has-content');
        actions.style.opacity = '';
        actions.style.pointerEvents = '';
        isReleasing = false;
    }

    // Breathing Logic
    function startBreathingSession() {
        breathingOverlay.classList.add('visible');
        breathingCircle.classList.add('breathe-anim');

        let cycle = 'inhale';
        breathingText.textContent = 'Inhale...';
        breathingText.style.opacity = '1';

        let cycleCount = 0;
        const maxCycles = 3;

        // Update text cycles
        const textInterval = setInterval(() => {
            if (cycle === 'inhale') {
                breathingText.textContent = 'Exhale...';
                cycle = 'exhale';
            } else {
                cycleCount++;
                if (cycleCount >= maxCycles) {
                    clearInterval(textInterval);
                    endBreathingSession();
                    return;
                }
                breathingText.textContent = 'Inhale...';
                cycle = 'inhale';
            }
        }, 4000);
    }

    function endBreathingSession() {
        breathingCircle.classList.remove('breathe-anim');
        breathingCircle.style.transform = 'scale(1)'; // Reset scale smoothly
        breathingCircle.style.opacity = '0'; // Hide circle

        const endQuotes = [
            "Good vibes only.",
            "You did great.",
            "Carry this calm.",
            "You are safe.",
            "Lightness is yours."
        ];
        breathingText.textContent = endQuotes[Math.floor(Math.random() * endQuotes.length)];

        setTimeout(() => {
            breathingOverlay.classList.remove('visible');
            // Reset styles for next time
            setTimeout(() => {
                breathingCircle.style.opacity = '';
                resetState();
            }, 1000);
        }, 3000);
    }

    breatheBtn.addEventListener('click', () => {
        startBreathingSession();
    });

    // Help Modal Logic
    const helpBtn = document.getElementById('btn-help');
    const helpModal = document.getElementById('help-modal');
    const closeHelpBtn = document.getElementById('btn-close-help');

    helpBtn.addEventListener('click', () => {
        helpModal.classList.add('visible');
    });

    closeHelpBtn.addEventListener('click', () => {
        helpModal.classList.remove('visible');
    });

    // Close on outside click
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) {
            helpModal.classList.remove('visible');
        }
    });
});
