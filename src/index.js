/**
 * Image Slicer Hover - A lightweight library for creating animated column slicing effects on images
 */

/**
 * Default configuration options
 */
const defaultOptions = {
  slices: null, // Auto-generate random slices if null
  minSlices: 5,
  maxSlices: 10,
  translateRange: [-50, 50], // Y translation range in pixels
  transitionDuration: [0.2, 0.4], // Duration range in seconds
  transitionDelay: [0, 0.3], // Delay range in seconds
  selector: ".img-slicer, [data-slices]",
  autoInit: true
};

/**
 * Generate random value between min and max
 */
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Generate CSS hover styles for slices
 */
function generateHoverStyles(numColumns, containerId, options = {}) {
  const opts = { ...defaultOptions, ...options };
  const styles = [];

  for (let i = 0; i < numColumns; i++) {
    const translateY = Math.floor(
      randomBetween(opts.translateRange[0], opts.translateRange[1])
    );
    const transitionDuration = randomBetween(
      opts.transitionDuration[0],
      opts.transitionDuration[1]
    );
    const transitionDelay = randomBetween(
      opts.transitionDelay[0],
      opts.transitionDelay[1]
    );

    styles.push(`
      #${containerId} .slice:nth-child(${i + 1}) {
        transition: transform ${transitionDuration.toFixed(
          2
        )}s ease-in-out ${transitionDelay.toFixed(2)}s !important;
      }
      #${containerId}:hover .slice:nth-child(${i + 1}) {
        transform: translateY(${translateY}px) !important;
      }
    `);
  }

  return styles.join("\n");
}

/**
 * Create slice elements and apply styles
 */
function createSlicesForImage(
  imageElement,
  columns,
  containerId,
  options = {}
) {
  const container = imageElement.parentElement;

  function buildSlices() {
    // Create .slices wrapper
    const slicesWrapper = document.createElement("div");
    slicesWrapper.className = "slices";
    slicesWrapper.style.backgroundImage = `url(${imageElement.src})`;
    slicesWrapper.style.setProperty("--col-total", columns);
    slicesWrapper.setAttribute("aria-hidden", "true");

    // Create individual slices
    for (let i = 0; i < columns; i++) {
      const slice = document.createElement("div");
      slice.className = "slice";
      slice.style.setProperty("--col-index", i);

      // Create slice-inner element
      const sliceInner = document.createElement("div");
      sliceInner.className = "slice-inner";
      slice.appendChild(sliceInner);
      slicesWrapper.appendChild(slice);
    }

    container.appendChild(slicesWrapper);
    container.style.position = "relative";
    container.style.display = "block";

    // Hide original image accessibly
    imageElement.style.opacity = "0";
    imageElement.style.position = "relative";
    imageElement.style.zIndex = "-1";

    // Generate and inject hover styles
    const hoverStyles = generateHoverStyles(columns, containerId, options);
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = hoverStyles;
    document.head.appendChild(styleSheet);

    return slicesWrapper;
  }

  // Wait for image to load
  return new Promise(resolve => {
    if (imageElement.complete && imageElement.naturalWidth !== 0) {
      setTimeout(() => resolve(buildSlices()), 10);
    } else {
      imageElement.onload = () => {
        setTimeout(() => resolve(buildSlices()), 10);
      };
    }
  });
}

/**
 * Main ImageSlicer class
 */
class ImageSlicer {
  constructor(options = {}) {
    this.options = { ...defaultOptions, ...options };
    this.instances = new Map();

    if (this.options.autoInit && typeof document !== "undefined") {
      this.init();
    }
  }

  /**
   * Initialize slicer on all matching images
   */
  init(customSelector = null) {
    const selector = customSelector || this.options.selector;
    const images = document.querySelectorAll(selector);

    const promises = Array.from(images).map((image, index) => {
      return this.sliceImage(image, index);
    });

    return Promise.all(promises);
  }

  /**
   * Slice a single image
   */
  async sliceImage(imageElement, index = 0) {
    const numColumns = this.getSliceCount(imageElement);
    const containerId = this.getOrCreateContainerId(imageElement, index);

    try {
      const slicesWrapper = await createSlicesForImage(
        imageElement,
        numColumns,
        containerId,
        this.options
      );

      this.instances.set(containerId, {
        image: imageElement,
        slices: slicesWrapper,
        columns: numColumns
      });

      return { containerId, columns: numColumns, element: slicesWrapper };
    } catch (error) {
      console.error("Failed to slice image:", error);
      throw error;
    }
  }

  /**
   * Get number of slices for an image
   */
  getSliceCount(imageElement) {
    const dataSlices = imageElement.getAttribute("data-slices");
    if (dataSlices) {
      return parseInt(dataSlices, 10);
    }

    if (this.options.slices) {
      return this.options.slices;
    }

    return Math.floor(
      randomBetween(this.options.minSlices, this.options.maxSlices + 1)
    );
  }

  /**
   * Get or create container ID
   */
  getOrCreateContainerId(imageElement, index) {
    const container = imageElement.parentElement;

    if (container.id) {
      return container.id;
    }

    const containerId = `image-slicer-${index + 1}`;
    container.id = containerId;
    return containerId;
  }

  /**
   * Destroy slicer instance
   */
  destroy(containerId) {
    const instance = this.instances.get(containerId);
    if (!instance) return false;

    // Remove slices wrapper
    if (instance.slices && instance.slices.parentElement) {
      instance.slices.parentElement.removeChild(instance.slices);
    }

    // Restore original image
    instance.image.style.opacity = "1";
    instance.image.style.position = "static";
    instance.image.style.zIndex = "auto";

    this.instances.delete(containerId);
    return true;
  }

  /**
   * Destroy all instances
   */
  destroyAll() {
    const containerIds = Array.from(this.instances.keys());
    containerIds.forEach(id => this.destroy(id));
  }

  /**
   * Get instance info
   */
  getInstance(containerId) {
    return this.instances.get(containerId);
  }

  /**
   * Get all instances
   */
  getAllInstances() {
    return this.instances;
  }
}

/**
 * Create default CSS styles
 */
function injectDefaultStyles() {
  if (typeof document === "undefined") return;

  const styleId = "image-slicer-default-styles";
  if (document.getElementById(styleId)) return;

  const css = `
    .slices {
      background-size: cover;
      background-repeat: no-repeat;
      display: grid;
      gap: 0;
      grid-template-columns: repeat(var(--col-total), 1fr);
      inset: 0;
      position: absolute;
      visibility: hidden;
    }

    .slice {
      background: inherit;
      overflow: hidden;
      position: relative;
    }

    .slice-inner {
      background: inherit;
      height: 100%;
      left: calc(-100% * var(--col-index));
      position: absolute;
      top: 0%;
      visibility: visible;
      width: calc(100% * var(--col-total));
    }
  `;

  const style = document.createElement("style");
  style.id = styleId;
  style.textContent = css;
  document.head.appendChild(style);
}

// Auto-inject styles when imported
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectDefaultStyles);
  } else {
    injectDefaultStyles();
  }
}

// Export for different module systems
export default ImageSlicer;
export { ImageSlicer, injectDefaultStyles, defaultOptions };

// Global export for script tags
if (typeof window !== "undefined") {
  window.ImageSlicer = ImageSlicer;
}
