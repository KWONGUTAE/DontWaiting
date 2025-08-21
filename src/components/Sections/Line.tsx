import { View } from 'react-native';
import { Gray } from '../../../Styles/Colors/Primary';
import { StyleSheet } from 'react-native';

export function Line({}) {
  return (
    <View style={styles.block}/>
  );
}

const styles = StyleSheet.create({
  block: {
    marginVertical: 32,
    height: 1,
    backgroundColor: Gray.GRAY4,
  },
});

