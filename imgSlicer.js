// Function to generate hover styles
function generateHoverStyles(numColumns, containerId) {
  const styles = [];

  // Generate hover styles for all columns
  for (let i = 0; i < numColumns; i++) {
    const translateY = Math.floor(Math.random() * 101) + -50; // Random value between -50 and 50
    const transitionDuration = Math.random() * (0.4 - 0.2) + 0.2; // Random duration between 0.2s and 0.4s
    const transitionDelay = Math.random() * (0.3 - 0) + 0; // Random delay between 0s and 0.3s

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

function initSlicer() {
  // get the images with class 'img-slicer' or 'data-slices' attribute
  const images = document.querySelectorAll(".img-slicer, [data-slices]");

  images.forEach((image, index) => {
    // use data-slices attribute or default to a random number of columns
    const numColumns =
      image.getAttribute("data-slices") || Math.floor(Math.random() * 6) + 5;
    const containerId =
      image.parentElement.id || `image-container-${index + 1}`;

    // Assign an ID if not present
    if (!image.parentElement.id) {
      image.parentElement.id = containerId;
    }

    // Make slices and generate styles
    sliceImgAndGenerateStyles(image, numColumns, containerId);
  });
}

function sliceImgAndGenerateStyles(imageElement, columns, containerId) {
  const container = imageElement.parentElement;

  function createSlices() {
    // Create .slices wrapper
    const slicesWrapper = document.createElement("div");

    slicesWrapper.className = "slices";
    slicesWrapper.style.backgroundImage = `url(${imageElement.src})`;
    slicesWrapper.style.setProperty("--col-total", columns);
    slicesWrapper.setAttribute("aria-hidden", "true");

    // Create slices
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

    // For accessibility, hide the original image with opa
    imageElement.style.opacity = "0";
    imageElement.style.position = "relative";
    imageElement.style.zIndex = "-1";

    // Generate and inject hover styles for the slices
    const hoverStyles = generateHoverStyles(columns, containerId);
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = hoverStyles;
    document.head.appendChild(styleSheet);
  }

  // Wait for image to load to get proper dimensions
  if (imageElement.complete && imageElement.naturalWidth !== 0) {
    // Use setTimeout to ensure the image is properly rendered with CSS
    setTimeout(createSlices, 10);
  } else {
    imageElement.onload = function() {
      // Use setTimeout to ensure the image is properly rendered with CSS
      setTimeout(createSlices, 10);
    };
  }
}

// Init Slicer after the DOM content is fully loaded
document.addEventListener("DOMContentLoaded", initSlicer);
