import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../navigations/types';
import { SafeAreaHeaderView } from '../../components/Headers/SafeAreaHeaderView';
import {  StyleSheet, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { SwitchButton } from '../../components/Buttons/SwitchButton';
import { screenHeight } from '../../values/ScreenHeightWidth';
import { MyTable } from '../../components/MyUsing/MyTable';
import { MyPayment } from '../../components/MyUsing/MyPayment';

type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;


function MyUsingDetailScreen({}: MyUsingDetailProps) {
  const [myTable, setMyTable] = useState(true);
  const [myPayment, setMyPayment] = useState(false);

  const myTableButton = () => {
    setMyTable(true);
    setMyPayment(false);
  };
  const myPaymentButton = () => {
    setMyTable(false);
    setMyPayment(true);
  };

  // 이용중인 테이블 있는지 체크하는 함수
  /*
    우선 순위
    1. 이용중
    2. 예약 중 -> 여러개 가능
    3. 암것도 X
  */

  return (
    <>
      <SafeAreaHeaderView white={true}/>
        <View style={styles.switchButtonContainer}>
          <SwitchButton
            title1="나의 테이블"
            title2="결제 내역"
            title1Button={myTable}
            title2Button={myPayment}
            onPress={[myTableButton, myPaymentButton]}
          />
        </View>
        {myTable && <MyTable />}
        {myPayment && <MyPayment />}
    </>
  );
}

const styles = StyleSheet.create({
  switchButtonContainer: {
    paddingHorizontal: 16,
    backgroundColor: PrimaryColor.WHITE,
  },
  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20, borderRadius: 20,
    height: screenHeight - 320,
    backgroundColor: Gray.GRAY2,
  },
  emptyText: {
    color: Gray.GRAY4,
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
  paddingView: {
    padding: 32,
  },
});

export default MyUsingDetailScreen;
