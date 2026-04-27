import { RFValue } from "react-native-responsive-fontsize";

const colors = {
  background: '#FFFFFF',
  surface: '#fff8f6',
  surfaceCard: '#FFFFFF',
  surfaceContainer: '#fff1eb',
  primary: '#FF6B00',
  primaryDark: '#A04100',
  textPrimary: '#261812',
  textSecondary: '#5A4136',
  onSurfaceVariant: '#6B5146',
  outline: '#E8D9D2',
  outlineStrong: '#D9C7BF',
  muted: '#A7A1A5',
  shadow: '#32140A',
  success: '#20C063',
  tag: "#ECBCA7",
  modalHandle: "#E3E1E2"
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};


const fontSizes = {
  xxs: RFValue(9),
  xs: RFValue(11),
  sm: RFValue(13),
  md: RFValue(16),
  lg: RFValue(20),
  xl: RFValue(28),
  xxl: RFValue(30),
}


const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 28,
  full: 999,
};


export default {
  colors,
  spacing,
  fontSizes,
  radius,
};