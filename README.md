# Image Slicer Hover

[![npm version](https://badge.fury.io/js/hover-img-slicer.svg)](https://badge.fury.io/js/hover-img-slicer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight JavaScript library that creates animated column slicing effects on images with customizable hover animations. Built with modern CSS Grid and accessible by default.

## ✨ Features

- **Zero dependencies** - Lightweight and fast
- **CSS Grid based** - Modern, responsive layouts
- **Fully customizable** - Control slices, animations, and timing
- **Accessible** - ARIA attributes and screen reader friendly
- **Multiple formats** - ES modules, CommonJS, and UMD builds
- **TypeScript ready** - Full type definitions included
- **Responsive** - Works at any image size

## 📦 Installation

```bash
npm install hover-img-slicer
```

```bash
yarn add hover-img-slicer
```

## 🚀 Quick Start

### HTML

```html
<div>
  <img src="your-image.jpg" alt="Description" class="img-slicer" />
</div>

<!-- Or with specific slice count -->
<div>
  <img src="your-image.jpg" alt="Description" data-slices="6" />
</div>
```

### JavaScript

#### ES Modules

```javascript
import ImageSlicer from 'hover-img-slicer';

// Auto-initialize with defaults
const slicer = new ImageSlicer();

// Or with custom options
const slicer = new ImageSlicer({
  slices: 7,
  translateRange: [-80, 80],
  transitionDuration: [0.3, 0.6]
});
```

#### CommonJS

```javascript
const ImageSlicer = require('hover-img-slicer');

const slicer = new ImageSlicer();
```

#### Browser (UMD)

```html
<script src="https://unpkg.com/hover-img-slicer/dist/hover-img-slicer.umd.min.js"></script>
<script>
  const slicer = new ImageSlicer();
</script>
```

## ⚙️ Configuration Options

```javascript
const options = {
  // Number of slices (null = auto-generate random)
  slices: null,

  // Random slice range when slices is null
  minSlices: 5,
  maxSlices: 10,

  // Y translation range in pixels [min, max]
  translateRange: [-50, 50],

  // Animation duration range in seconds [min, max]
  transitionDuration: [0.2, 0.4],

  // Animation delay range in seconds [min, max]
  transitionDelay: [0, 0.3],

  // CSS selector for target images
  selector: '.img-slicer, [data-slices]',

  // Auto-initialize on instantiation
  autoInit: true
};
```

## 🎯 Usage Examples

### Basic Usage

```javascript
// Simple initialization
const slicer = new ImageSlicer();
```

### Custom Configuration

```javascript
const slicer = new ImageSlicer({
  slices: 8,
  translateRange: [-100, 100],
  transitionDuration: [0.1, 0.3],
  transitionDelay: [0, 0.1],
  autoInit: false
});

// Manual initialization
await slicer.init();
```

### Specific Images

```javascript
const slicer = new ImageSlicer({ autoInit: false });

// Slice a specific image
const img = document.querySelector('#my-image img');
await slicer.sliceImage(img);

// Use custom selector
await slicer.init('.custom-image-class');
```

### Data Attributes

```html
<!-- Set specific slice count -->
<img src="image.jpg" data-slices="6" alt="6 slices" />

<!-- Use class selector -->
<img src="image.jpg" class="img-slicer" alt="Random slices" />
```

## 🔧 API Reference

### Constructor

```javascript
new ImageSlicer(options)
```

### Methods

#### `init(selector?): Promise<Array>`
Initialize slicer on all matching images.

```javascript
await slicer.init(); // Use default selector
await slicer.init('.custom-selector'); // Custom selector
```

#### `sliceImage(imageElement, index?): Promise<Object>`
Slice a specific image element.

```javascript
const result = await slicer.sliceImage(imgElement);
// Returns: { containerId, columns, element }
```

#### `destroy(containerId): boolean`
Remove slicing effect and restore original image.

```javascript
const destroyed = slicer.destroy('image-slicer-1');
```

#### `destroyAll(): void`
Remove all slicing effects.

```javascript
slicer.destroyAll();
```

#### `getInstance(containerId): Object|undefined`
Get instance data for a specific container.

```javascript
const instance = slicer.getInstance('image-slicer-1');
// Returns: { image, slices, columns }
```

#### `getAllInstances(): Map`
Get all active instances.

```javascript
const instances = slicer.getAllInstances();
```

## 🎨 Styling

The library automatically injects minimal CSS. You can customize the appearance:

```css
.slices {
  /* Container for all slices */
}

.slice {
  /* Individual slice containers */
  transition: transform 0.2s ease;
}

.slice-inner {
  /* Inner slice content */
}

/* Custom hover effects */
.my-container:hover .slice {
  filter: brightness(1.1);
}
```

## ♿ Accessibility

The library is built with accessibility in mind:

- Original images remain available to screen readers
- Slice elements have `aria-hidden="true"`
- Images should always include descriptive `alt` attributes
- No interference with keyboard navigation

## 🧪 Testing

```bash
npm test           # Run tests
npm run test:watch # Watch mode
npm run test:coverage # With coverage
```

## 📱 Browser Support

- Modern browsers (ES6+ features)
- IE11+ (with polyfills)
- CSS Grid support required

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [npm package](https://www.npmjs.com/package/hover-img-slicer)
- [GitHub repository](https://github.com/yourusername/hover-img-slicer)
- [Issue tracker](https://github.com/yourusername/hover-img-slicer/issues)
