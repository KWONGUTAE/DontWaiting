import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../navigations/types';
import { SafeAreaHeaderView } from '../../components/Headers/SafeAreaHeaderView';
import { ScrollView } from 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { SwitchButton } from '../../components/Buttons/SwitchButton';
import { screenHeight } from '../../values/ScreenHeightWidth';


type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;

function MyUsingDetailScreen({}: MyUsingDetailProps) {
  const [myTable, setMyTable] = useState(true);
  const [myPayment, setMyPayment] = useState(false);
  const [contents, setContent] = useState('');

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
      <ScrollView style={styles.scrollContainer}>
        <SwitchButton
          title1="나의 테이블"
          title2="결제 내역"
          title1Button={myTable}
          title2Button={myPayment}
          onPress={[myTableButton, myPaymentButton]}/>
        {
          contents === '' ? (
            <View style={{alignItems: 'center', justifyContent: 'center', marginTop: 20, borderRadius: 20, height: screenHeight / 3 * 2, backgroundColor: Gray.GRAY2}}>
              <Text style={{color: Gray.GRAY4, fontSize: 16}}>현재 이용중인 테이블이 없습니다.</Text>
            </View>
          ) : contents === '이용중' ? (
            <View style={{alignItems: 'center', justifyContent: 'center', marginTop: 20, borderRadius: 20, height: screenHeight / 3 * 2, backgroundColor: PrimaryColor.GREEN}}>
              <Text style={{color: PrimaryColor.WHITE, fontSize: 16}}>테이블 이용중입니다.</Text>
            </View>
          ) : contents === '예약중' ? (
            <View style={{alignItems: 'center', justifyContent: 'center', marginTop: 20, borderRadius: 20, height: screenHeight / 3 * 2, backgroundColor: PrimaryColor.YELLOW}}>
              <Text style={{color: PrimaryColor.BLACK, fontSize: 16}}>테이블 예약중입니다.</Text>
            </View>
          ) : null
        }

      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: PrimaryColor.WHITE,
    flex: 1,
    paddingHorizontal: 16,
  },
});

export default MyUsingDetailScreen;
