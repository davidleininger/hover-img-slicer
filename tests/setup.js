// Simplified Jest setup file without async operations

// Mock basic CSS properties
Object.defineProperty(window.HTMLElement.prototype, "offsetWidth", {
  get() {
    return parseFloat(this.style.width) || 200;
  }
});

Object.defineProperty(window.HTMLElement.prototype, "offsetHeight", {
  get() {
    return parseFloat(this.style.height) || 150;
  }
});

// Simplified Image mock - no setTimeout
global.Image = class Image {
  constructor() {
    this.naturalWidth = 400;
    this.naturalHeight = 300;
    this.complete = true; // Always complete immediately
    this._src = "";
  }

  get src() {
    return this._src;
  }

  set src(value) {
    this._src = value;
    this.complete = true;
    this.naturalWidth = 400; // Ensure naturalWidth is set
    this.naturalHeight = 300;
    // Call onload immediately if it exists
    setTimeout(() => {
      if (this.onload) {
        this.onload();
      }
    }, 0);
  }
};

// Also mock HTMLImageElement for DOM images
Object.defineProperty(window.HTMLImageElement.prototype, "complete", {
  get() {
    return true;
  }
});

Object.defineProperty(window.HTMLImageElement.prototype, "naturalWidth", {
  get() {
    return 400;
  }
});

Object.defineProperty(window.HTMLImageElement.prototype, "naturalHeight", {
  get() {
    return 300;
  }
});

// Mock CSS custom properties
const originalSetProperty = CSSStyleDeclaration.prototype.setProperty;
CSSStyleDeclaration.prototype.setProperty = function(
  property,
  value,
  priority
) {
  this[property] = value;
  return originalSetProperty.call(this, property, value, priority);
};

// Helper to create test images
let testImageCounter = 0;
global.createTestImage = (src = "test.jpg", className = "img-slicer") => {
  const container = document.createElement("div");
  container.id = `test-container-${++testImageCounter}`;
  const img = document.createElement("img");
  img.src = src;
  img.className = className;
  img.alt = "Test image";
  container.appendChild(img);
  document.body.appendChild(container);
  return { container, img };
};

// Clean up after each test
afterEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
});
