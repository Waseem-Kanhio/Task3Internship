/**
 * ============================================================
 * PROJECT 3: INTERACTIVE WEB ELEMENTS
 * DecodeLabs | Batch 2026
 *
 * Engineering the Client-Side Nervous System
 * ============================================================
 *
 * Architecture:
 *   1. DOM References  (const — immutable bindings)
 *   2. State           (let — mutable values)
 *   3. Functions       (single-purpose logic)
 *   4. Event Listeners (glue between user input and state)
 * ============================================================
 */

'use strict';

// ============================================================
// 1. DOM REFERENCES (const — never reassigned)
// ============================================================

// --- Header Theme Toggle ---
const themeToggleHeader = document.querySelector('.js-theme-toggle');

// --- Counter ---
const counterValueEl = document.querySelector('.js-counter-value');
const counterDecrementBtn = document.querySelector('.js-counter-decrement');
const counterIncrementBtn = document.querySelector('.js-counter-increment');
const counterResetBtn = document.querySelector('.js-counter-reset');
const counterFeedback = document.querySelector('.js-counter-feedback');

// --- Theme Toggle (card) ---
const themeToggleCard = document.querySelector('.js-theme-toggle-card');
const themeLabel = document.querySelector('.js-theme-label');
const themeStatus = document.querySelector('.js-theme-status');

// --- Dynamic List ---
const itemInput = document.querySelector('.js-item-input');
const addItemBtn = document.querySelector('.js-add-item');
const itemList = document.querySelector('.js-item-list');
const emptyMessage = document.querySelector('.js-empty-message');
const clearItemsBtn = document.querySelector('.js-clear-items');
const itemCountEl = document.querySelector('.js-item-count');

// --- Toggle Switch ---
const toggleSwitch = document.querySelector('.js-toggle-switch');
const toggleStatus = document.querySelector('.js-toggle-status');
const toggleFeedback = document.querySelector('.js-toggle-feedback');

// ============================================================
// 2. STATE (let — values that mutate)
// ============================================================

let counter = 0;
let items = []; // Array of strings (each item's text)

// ============================================================
// 3. FUNCTIONS (single-purpose logic)
// ============================================================

// ---------- THEME ----------

/**
 * Get the current theme from localStorage or default to 'light'
 * @returns {string} 'light' or 'dark'
 */
function getStoredTheme() {
    return localStorage.getItem('dl-theme') || 'light';
}

/**
 * Apply the given theme to the body and update UI elements
 * @param {string} theme - 'light' or 'dark'
 */
function applyTheme(theme) {
    const isDark = theme === 'dark';

    // Toggle class on <body>
    document.body.classList.toggle('dark-mode', isDark);

    // Update header toggle button
    if (themeToggleHeader) {
        const icon = themeToggleHeader.querySelector('.theme-toggle__icon');
        const label = themeToggleHeader.querySelector('.theme-toggle__label');
        if (icon) icon.textContent = isDark ? '☀️' : '🌙';
        if (label) label.textContent = isDark ? 'Light' : 'Dark';
    }

    // Update card preview
    if (themeLabel) {
        themeLabel.textContent = isDark ? 'Dark Mode' : 'Light Mode';
        const emoji = document.querySelector('.theme-preview__emoji');
        if (emoji) emoji.textContent = isDark ? '🌙' : '☀️';
    }

    // Update status text
    if (themeStatus) {
        themeStatus.innerHTML =
            `Current theme: <strong>${isDark ? 'dark' : 'light'}</strong>`;
    }

    // Store preference
    localStorage.setItem('dl-theme', theme);
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    const current = getStoredTheme();
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
}

// ---------- COUNTER ----------

/**
 * Update the counter display and feedback
 */
function renderCounter() {
    if (counterValueEl) {
        counterValueEl.textContent = counter;
    }

    // Provide contextual feedback
    let feedback = '';
    if (counter === 0) {
        feedback = '✨ Counter is at zero.';
    } else if (counter > 0) {
        feedback = `📈 Count is ${counter} (positive).`;
    } else {
        feedback = `📉 Count is ${counter} (negative).`;
    }

    if (counterFeedback) {
        counterFeedback.textContent = feedback;
        counterFeedback.className = 'counter-feedback counter-feedback--highlight';
    }
}

/**
 * Increment counter by 1
 */
function incrementCounter() {
    counter += 1;
    renderCounter();
}

/**
 * Decrement counter by 1
 */
function decrementCounter() {
    counter -= 1;
    renderCounter();
}

/**
 * Reset counter to 0
 */
function resetCounter() {
    counter = 0;
    renderCounter();
}

// ---------- DYNAMIC LIST ----------

/**
 * Render the list of items from the `items` array
 */
function renderList() {
    // Clear all children except the empty message placeholder
    while (itemList.firstChild) {
        itemList.removeChild(itemList.firstChild);
    }

    if (items.length === 0) {
        // Show empty message
        const emptyLi = document.createElement('li');
        emptyLi.className = 'item-list__empty';
        emptyLi.textContent = 'No items yet. Add one above!';
        emptyLi.dataset.empty = 'true';
        itemList.appendChild(emptyLi);
    } else {
        // Create a list item for each item in the array
        items.forEach((text, index) => {
            const li = document.createElement('li');
            li.dataset.index = index;

            // Text span
            const textSpan = document.createElement('span');
            textSpan.className = 'item-text';
            textSpan.textContent = text;
            li.appendChild(textSpan);

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'item-delete';
            deleteBtn.setAttribute('aria-label', `Delete "${text}"`);
            deleteBtn.innerHTML = '&times;';
            deleteBtn.addEventListener('click', () => {
                deleteItem(index);
            });
            li.appendChild(deleteBtn);

            itemList.appendChild(li);
        });
    }

    updateItemCount();
}

/**
 * Add a new item to the list
 */
function addItem() {
    const text = itemInput.value.trim();
    if (text === '') {
        // Shake or highlight feedback can be added here
        itemInput.focus();
        itemInput.style.borderColor = 'var(--color-danger)';
        setTimeout(() => {
            itemInput.style.borderColor = '';
        }, 600);
        return;
    }

    items.push(text);
    itemInput.value = '';
    itemInput.focus();
    renderList();
}

/**
 * Delete an item by index
 * @param {number} index - Index of the item to remove
 */
function deleteItem(index) {
    if (index >= 0 && index < items.length) {
        items.splice(index, 1);
        renderList();
    }
}

/**
 * Clear all items
 */
function clearItems() {
    if (items.length === 0) return;
    items = [];
    renderList();
}

/**
 * Update the item count display
 */
function updateItemCount() {
    if (itemCountEl) {
        const count = items.length;
        itemCountEl.textContent = `${count} item${count !== 1 ? 's' : ''}`;
    }
}

// ---------- TOGGLE SWITCH ----------

/**
 * Update the toggle switch UI and feedback
 * @param {boolean} isActive - Whether the switch is active (ON)
 */
function renderToggle(isActive) {
    // Toggle the is-active class on the switch
    toggleSwitch.classList.toggle('is-active', isActive);
    toggleSwitch.setAttribute('aria-checked', isActive ? 'true' : 'false');

    const statusText = isActive ? 'On' : 'Off';
    if (toggleStatus) toggleStatus.textContent = statusText;

    if (toggleFeedback) {
        toggleFeedback.innerHTML =
            `Notifications are <strong>${isActive ? 'on' : 'off'}</strong>.`;
    }
}

/**
 * Toggle the switch state
 */
function toggleSwitchState() {
    const isCurrentlyActive = toggleSwitch.classList.contains('is-active');
    renderToggle(!isCurrentlyActive);
}

// ============================================================
// 4. INITIALIZATION
// ============================================================

/**
 * Set up the initial state of the application
 */
function init() {
    // --- Theme ---
    const storedTheme = getStoredTheme();
    applyTheme(storedTheme);

    // --- Counter ---
    renderCounter();

    // --- Dynamic List ---
    // Start with some sample items
    items = ['Learn JavaScript', 'Master DOM manipulation', 'Build interactive UIs'];
    renderList();

    // --- Toggle Switch ---
    // Default to OFF (false)
    renderToggle(false);

    console.log('✅ Project 3 initialized.');
    console.log('📦 State:', { counter, items, theme: getStoredTheme() });
}

// ============================================================
// 5. EVENT LISTENERS
// ============================================================

// ---------- Theme ----------
if (themeToggleHeader) {
    themeToggleHeader.addEventListener('click', toggleTheme);
}
if (themeToggleCard) {
    themeToggleCard.addEventListener('click', toggleTheme);
}

// ---------- Counter ----------
if (counterIncrementBtn) {
    counterIncrementBtn.addEventListener('click', incrementCounter);
}
if (counterDecrementBtn) {
    counterDecrementBtn.addEventListener('click', decrementCounter);
}
if (counterResetBtn) {
    counterResetBtn.addEventListener('click', resetCounter);
}

// ---------- Dynamic List ----------
if (addItemBtn) {
    addItemBtn.addEventListener('click', addItem);
}
if (itemInput) {
    itemInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addItem();
        }
    });
}
if (clearItemsBtn) {
    clearItemsBtn.addEventListener('click', clearItems);
}

// ---------- Toggle Switch ----------
if (toggleSwitch) {
    toggleSwitch.addEventListener('click', toggleSwitchState);

    // Also allow keyboard activation (Space / Enter)
    toggleSwitch.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
            e.preventDefault();
            toggleSwitchState();
        }
    });
}

// ============================================================
// 6. BOOT
// ============================================================

// Wait for DOM to be fully loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================================
// 7. KEYBOARD SHORTCUT (optional extra)
// ============================================================

// Press 'r' to reset counter, 'd' to toggle dark mode
document.addEventListener('keydown', (e) => {
    // Ignore if typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'r' || e.key === 'R') {
        resetCounter();
        e.preventDefault();
    }
    if (e.key === 'd' || e.key === 'D') {
        toggleTheme();
        e.preventDefault();
    }
});

// ============================================================
// END
// ============================================================