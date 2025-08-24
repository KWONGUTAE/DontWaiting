import { StyleSheet } from 'react-native';
import { PrimaryColor } from './Colors/Primary';

export const ShadowStyle = StyleSheet.create({
  container: {
    // iOS
    shadowColor: PrimaryColor.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    // Android
    elevation: 5,
  },
});

