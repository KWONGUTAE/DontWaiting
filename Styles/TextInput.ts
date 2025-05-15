import { StyleSheet } from 'react-native';
import { PrimaryColor } from './Colors/Primary';

export const TextInputStyle = StyleSheet.create({
  TextInput: {
    height: 55,
    borderRadius: 20,
    marginBottom: 8,
    width: '100%',
    paddingHorizontal: 15,
    fontSize: 17,
    backgroundColor: PrimaryColor.GRAY,
  },
  TextInputLast: {
    height: 55,
    borderRadius: 20,
    marginBottom: 16,
    width: '100%',
    paddingHorizontal: 15,
    fontSize: 17,
    borderColor: 'gray',
    backgroundColor: PrimaryColor.GRAY,
  },
});
