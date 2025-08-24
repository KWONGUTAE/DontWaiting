import { StyleSheet } from 'react-native';
import { PrimaryColor } from '../Colors/Primary';

export const MyPaymentDetailStyle = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  payDetailComponentContainer: {
    backgroundColor: PrimaryColor.WHITE,
    borderRadius: 16,
    marginBottom: 12,
    padding: 16,
  },
  payDetailComponentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  payDetailComponentHeaderTitle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  payDetailComponentBottomButtonContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
});
