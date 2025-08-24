import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';

interface SubButtonType {
  title: string;
  buttonStyle?: {
    flex?: number,
    backgroundColor?: string,
    marginRight?: number,
    borderRadius?: number,
  }
  textStyle?: {
    color?: string,
    fontSize?: number,
    paddingVertical?: number,
  }
}

export function SubButton({title, buttonStyle, textStyle}: SubButtonType) {
  return (
  <TouchableOpacity style={[styles.button, buttonStyle]}>
    <Text style={[styles.text, textStyle]}>{title}</Text>
  </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex:1,
    backgroundColor: PrimaryColor.PRIMARY_LIGHT,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  text: {
    color: PrimaryColor.PRIMARY,
    fontWeight: 'bold',
    fontSize: 16,
    paddingVertical: 8,
  },
});

