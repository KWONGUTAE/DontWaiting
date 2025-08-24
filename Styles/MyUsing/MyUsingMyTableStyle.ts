import { StyleSheet } from 'react-native';
import { Gray, PrimaryColor } from '../Colors/Primary';
import { screenHeight } from '../../src/values/ScreenHeightWidth';

export const MyUsingMyTableStyle = StyleSheet.create({
  switchButtonContainer: {
    paddingHorizontal: 16,
    backgroundColor: PrimaryColor.WHITE,
  },
  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    borderRadius: 20,
    height: screenHeight - 320,
    backgroundColor: PrimaryColor.WHITE,
  },
  emptyText: {
    color: Gray.GRAY5,
    fontSize: 16,
  },
  usingView: {
    height: screenHeight - 320,
  },
  usingScrollView: {
    marginHorizontal: 16,
    padding: 24,
    backgroundColor: PrimaryColor.WHITE,
    marginTop: 20,
    borderRadius: 20,
  },
  callButtonView: {
    marginHorizontal: 16,
    backgroundColor: Gray.GRAY2,
    alignItems: 'center',
  },
  callButtonText: {
    color: Gray.GRAY4,
    marginVertical: 10,
  },
  shopNameContainer: {
    flexDirection: 'row',
    alignItems:'baseline',
    marginBottom: 8,
  },
  shopNameTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    marginRight: 8,
  },
  category: {
    fontSize: 13,
    color: Gray.GRAY4,
  },
  text: {
    marginVertical: 4,
  },
  timerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  timerTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginRight: 4,
  },
  timerSubTitle: {
    color: Gray.GRAY4,
    fontSize: 12,
  },
  timer: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 25,
    paddingVertical: 24,
    justifyContent:'center',
    alignItems: 'center',
    marginVertical: 16,
    borderColor: Gray.GRAY4,
  },
  timerNumber: {
    fontWeight: 'bold',
    fontSize: 96,
  },
  orderDetailContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  orderDetailText: {
    fontWeight: 'bold',
    fontSize: 18,
    marginRight: 4,
  },
  padding48: {
    padding: 48,
  },
  padding32: {
    padding: 32,
  },
  padding16: {
    padding: 16,
  },
  padding8: {
    padding: 8,
  },
});
