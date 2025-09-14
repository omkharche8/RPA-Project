# 🏗️ Minecraft Test World - RPA Testing Website

A beautifully designed, Minecraft-themed website created specifically for RPA (Robotic Process Automation) testing with UI Path bots. Features both working and intentionally broken elements to test comprehensive automation scenarios.

## 🎨 Features

### 🟢 Working Elements Section:

- **Navigation Links**: Home, Login, Register
- **Search Bar**: Text input with search functionality
- **Action Buttons**: Craft Item, Mine Block, Build Structure, Explore World
- **Checkboxes**: Creative Mode, Hardcore Mode, Peaceful Mode
- **Dropdown Menu**: World Type selection (Survival, Creative, Hardcore, Superflat)
- **Text Input**: Player name input with submit button
- **Action Links**: Inventory, Crafting Table, Game Settings

### 🔴 Broken Elements Section:

- **Broken Search**: Appears functional but doesn't work
- **Broken Buttons**: Craft, Mine, Build, Explore (visually identical but non-functional)
- **Broken Checkboxes**: Creative, Hardcore, Peaceful (reset automatically)
- **Broken Dropdown**: World Type selection (resets after selection)
- **Broken Input**: Player name field (clears text automatically)
- **Broken Links**: Inventory, Crafting Table, Settings (non-functional)

### 📝 Activity Logs:

- **Centralized Logging**: All interactions logged in real-time
- **Status Indicators**: ✅ Success, ❌ Error, ⚠️ Warning
- **Timestamped Entries**: Every action is timestamped
- **Scrollable Display**: Terminal-style log viewer with blinking cursor
- **Clear Function**: One-click log clearing

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Minecraft-themed CSS
├── script.js       # JavaScript interactions
└── README.md       # This documentation
```

## 🤖 RPA Testing Guide

### 🟢 Working Element Selectors (IDs):

**Navigation:**

- `#home-link` - Home navigation link
- `#login-link` - Login navigation link
- `#register-link` - Register navigation link

**Search:**

- `#search-input` - Search text input
- `#search-button` - Search button

**Buttons:**

- `#craft-button` - Craft Item button
- `#mine-button` - Mine Block button
- `#build-button` - Build Structure button
- `#explore-button` - Explore World button

**Checkboxes:**

- `#creative-mode` - Creative Mode checkbox
- `#hardcore-mode` - Hardcore Mode checkbox
- `#peaceful-mode` - Peaceful Mode checkbox

**Forms:**

- `#world-type` - World Type dropdown
- `#player-name` - Player name input
- `#submit-name` - Submit Name button

**Links:**

- `#inventory-link` - Inventory link
- `#crafting-link` - Crafting Table link
- `#settings-link` - Settings link

### 🔴 Broken Element Selectors (IDs):

**Broken Search:**

- `#broken-search-input` - Broken search input
- `#broken-search-button` - Broken search button

**Broken Buttons:**

- `#broken-craft-button` - Broken craft button
- `#broken-mine-button` - Broken mine button
- `#broken-build-button` - Broken build button
- `#broken-explore-button` - Broken explore button

**Broken Checkboxes:**

- `#broken-checkbox-1` - Broken Creative checkbox
- `#broken-checkbox-2` - Broken Hardcore checkbox
- `#broken-checkbox-3` - Broken Peaceful checkbox

**Broken Forms:**

- `#broken-world-type` - Broken world type dropdown
- `#broken-player-name` - Broken player name input
- `#broken-submit-name` - Broken submit button

**Broken Links:**

- `#broken-inventory-link` - Broken inventory link
- `#broken-crafting-link` - Broken crafting link
- `#broken-settings-link` - Broken settings link

**Activity Logs:**

- `#output-display` - Activity logs display
- `#clear-output` - Clear logs button

### 🎯 Comprehensive Testing Scenarios:

1. **✅ Success Testing**: Test all working elements (should log ✅ SUCCESS)
2. **❌ Error Testing**: Test broken elements (should log ❌ ERROR and show failures)
3. **⚠️ Warning Testing**: Test empty inputs (should log ⚠️ WARNING)
4. **🔄 State Testing**: Check/uncheck boxes, select dropdowns
5. **📝 Input Testing**: Fill forms, submit data, search functionality
6. **🔗 Navigation Testing**: Click links and test navigation
7. **📊 Log Verification**: Monitor all interactions in the logs display
8. **🧹 Cleanup Testing**: Use clear logs button to reset activity logs

### 🎨 Design Features:

- **Authentic Minecraft Theme**: Block-style design with pixelated fonts
- **Beautiful Gradients**: Sky-blue background with grass accents and light overlays
- **Visual Distinction**: 🟢 Green borders for working elements, 🔴 Red for broken ones
- **Smooth Animations**: Hover effects with shine animations and transforms
- **Professional Shadows**: 3D block shadows and glow effects
- **Responsive Layout**: Optimized for desktop and mobile RPA testing
- **Terminal-Style Logs**: Dark terminal with blinking cursor and syntax highlighting
- **Accessibility**: Clear visual feedback for automation tools and humans

## 🚀 Usage

1. Open `index.html` in your browser
2. **🟢 Test Working Elements**: All green-bordered elements function normally
3. **🔴 Test Broken Elements**: All red-bordered elements will show error logs
4. **📝 Monitor Activity Logs**: Watch real-time logs with status indicators
5. **📊 Export Results**: Your RPA bot can capture the logs for Excel export

## 🌐 Browser Compatibility

- ✅ Chrome/Chromium-based browsers
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ All modern browsers with CSS Grid support

## ⚙️ Perfect for RPA Testing

This website provides the ultimate testing ground for your UI Path automation:

- **Error Handling**: Test how your bot handles broken/non-responsive elements
- **Visual Validation**: Clear color coding helps identify element types
- **Comprehensive Logging**: Every interaction is timestamped and categorized
- **Real-world Scenarios**: Mix of working and broken elements simulates production environments
- **Easy Element Selection**: Unique IDs make automation straightforward

## 🛠️ Customization

Feel free to modify the HTML, CSS, or JavaScript to add more testing elements or change the theme as needed for your RPA testing requirements.
