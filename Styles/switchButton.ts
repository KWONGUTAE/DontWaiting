import { StyleSheet } from 'react-native';
import { Gray } from './Colors/Primary';

export const switchButtonStyles = StyleSheet.create({
  switchButtonContainer: {
    backgroundColor: Gray.GRAY2,
    borderRadius: 20,
    height: 54,
    marginVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  my_switch_button: {
    height: 48,
    borderRadius: 18,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  my_table_right_button: {
    marginRight: 3,
  },
  my_table_left_button: {
    marginLeft: 3,
  },
  switch_button_title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
