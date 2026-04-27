
import { PixelRatio, Dimensions } from 'react-native';



// Get screen width and height
const { width, height } = Dimensions.get('window');

// Base guideline for design (in terms of width or height in points)
const guidelineBaseWidth = 375; // Base width, iPhone 6 has 375 width
const guidelineBaseHeight = 667; // Base height, iPhone 6 height

// Normalize the pixel value
const normalizePixel = (size: number, basedOn: 'width' | 'height' = 'width'): number => {
  const scale = basedOn === 'width'
    ? width / guidelineBaseWidth
    : height / guidelineBaseHeight;

  // Normalize size based on the scale and pixel density
  const normalizedSize = size * scale;

  // Optional: Adjust the scaling based on device pixel density (e.g., retina display vs non-retina)
  return Math.round(PixelRatio.roundToNearestPixel(normalizedSize));
};

export default {
    normalizePixel
};