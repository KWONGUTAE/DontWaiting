import { StyleSheet } from 'react-native';
import { Gray, PrimaryColor } from './Colors/Primary';

export const WritePageStyles = StyleSheet.create({
  container: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: PrimaryColor.WHITE,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: Gray.GRAY5,
  },
  subTitle: {
    marginBottom: 10,
    marginTop: 40,
  },
  button: {
    flex: 1,
    margin: 5,
    paddingVertical: 16,
    backgroundColor: Gray.GRAY3,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
  },
});