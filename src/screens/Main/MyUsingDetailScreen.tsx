import React, { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../navigations/types';
import { SafeAreaHeaderView } from '../../components/Headers/SafeAreaHeaderView';
import { ScrollView } from 'react-native-gesture-handler';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { SwitchButton } from '../../components/Buttons/SwitchButton';
import { screenHeight } from '../../values/ScreenHeightWidth';
import { MainButton } from '../../components/Buttons/MainButton';
import { MenuItem } from '../../type/shop/inputInformationOfShopType';
import { doRequest } from '../../hooks/network/serverApi';
import { loadCredential } from '../../storages/auth';
import { MenuRenderItem } from '../../components/RenderItem/MenuItem';
import { Line } from '../../components/Sections/Line';


type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;

interface ReservationResponse {
  id: number,
  using: string,
  shop_name: string,
  shop_district: string,
  shop_category: string,
  date: Date,
  time: number,
  table_number: number,
  stay_time: number,
  members: number,
  menus: [MenuItem],
}

interface Reservation {
  using: string,
  shopName: string,
  shopDistrict: string,
  shopCategory: string,
  date: Date,
  time: number,
  tableNumber: number,
  stayTime: number,
  members: number,
  menus: [MenuItem],
}

function MyUsingDetailScreen({}: MyUsingDetailProps) {
  const [myTable, setMyTable] = useState(true);
  const [myPayment, setMyPayment] = useState(false);
  const [contents, setContent] = useState('');
  const [reservationFetched, setReservationFetched] = useState(false);
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [mins, setMins] = useState(0);
  const [startTimer, setStartTimer] = useState(false);


  const myTableButton = () => {
    setMyTable(true);
    setMyPayment(false);
  };
  const myPaymentButton = () => {
    setMyTable(false);
    setMyPayment(true);
  };

  const fetchReservation = async () => {
    const onFetchProfileSuccess = (response: ReservationResponse) => {
      setReservation({
        using: response.using,
        shopName: response.shop_name,
        shopDistrict: response.shop_district,
        shopCategory: response.shop_category,
        date: response.date,
        time: response.time,
        tableNumber: response.table_number,
        stayTime: response.stay_time,
        members: response.members,
        menus: response.menus,
      });
      setReservationFetched(true);
      setMins(response.time);
    };

    const onFetchProfileFail = (result: object) => {
      Alert.alert('예약 정보 확인 실패');
      // setProfileFetched(false);
    };

    const sessionToken = await loadCredential('session-token');
    if (sessionToken !== null) {
      doRequest('GET', '/api/customer/me/', sessionToken, null, onFetchProfileSuccess, onFetchProfileFail);
    }
  };

  if (!reservationFetched) {
    fetchReservation();
    setReservationFetched(true);
  }

  useEffect(() => {
    const checkStart = () => {
      const now = new Date();

      // 서버 응답의 Date 객체인지, 문자열인지 확인해야 함.
      // 문자열이라면 new Date(reservation?.date)해야 함.
      const targetDateTime = new Date();
      targetDateTime.setHours(new Date().getHours());
      targetDateTime.setMinutes(new Date().getMinutes());
      targetDateTime.setSeconds(new Date().getSeconds());

      // 현재 시간이 target과 "같거나 지났으면" 타이머 시작
      if (now >= targetDateTime) {
        // 지난 시간 계산 (초단위)
        const diffSeconds = Math.floor((now.getTime() - targetDateTime.getTime()));

        // 시작 시점에 지난 시간만큼 빼고 세팅
        setMins(prev => Math.max(prev - diffSeconds, 0));
        setStartTimer(true);
      }
    };

    const interval = setInterval(checkStart, 1000);
    return () => clearInterval(interval);
  }, [reservation]);

  useEffect(() => {
    if (!startTimer || mins === 0) {return;}

    const timer = setInterval(() => {
      setMins(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [startTimer, mins]);

  const displayHour = Math.floor(mins / 360);
  const displayMinutes = Math.floor(mins / 60);


  const dummyMenu = [
    {
      id: '1',
      image: 'https://reactnative.dev/img/tiny_logo.png',
      name: '팟타이',
      description: '쌀국수를 각종 채소, 단백질, 계란과 함께 볶아 달콤·짭짤·새콤·고소한 맛을 낸 태국 대표 요리', 
      price: '13000',
    },
    {
      id: '2',
      image: 'https://reactnative.dev/img/tiny_logo.png',
      name: '팟타이',
      description: '쌀국수를 각종 채소, 단백질, 계란과 함께 볶아 달콤·짭짤·새콤·고소한 맛을 낸 태국 대표 요리', 
      price: '13000',
    },
    {
      id: '3',
      image: 'https://reactnative.dev/img/tiny_logo.png',
      name: '팟타이',
      description: '쌀국수를 각종 채소, 단백질, 계란과 함께 볶아 달콤·짭짤·새콤·고소한 맛을 낸 태국 대표 요리', 
      price: '13000',
    },
  ];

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
            onPress={[myTableButton, myPaymentButton]}/>
        </View>
          {
            contents /* reservation.using으로 바꿔야 함 */ === 'dd' ? (
              <View style={styles.emptyView}>
                <Text style={styles.emptyText}>현재 이용중인 테이블이 없습니다.</Text>
              </View>
            ) : contents === '' ? (
              <>
                <View style={styles.usingView}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={styles.usingScrollView}
                    >
                    <> {/* reservation detail */}
                      <View style={styles.shopNameContainer}>
                        <Text style={styles.shopNameTitle}>스아게 강남점{reservation?.shopName}</Text>
                        <Text style={styles.category}>강남{reservation?.shopDistrict} · 일식{reservation?.shopCategory}</Text>
                      </View>
                      <Text style={styles.text}>- 예약 날짜 : 2025-01-13(일){reservation?.date?.toString()}</Text>
                      <Text style={styles.text}>- 예약 시간 : 오전 09:00{reservation?.date?.toString()}</Text>
                      <Text style={styles.text}>- 테이블 번호 : {reservation?.tableNumber}번</Text>
                      <Text style={styles.text}>- 머무르는 시간 : {reservation?.stayTime}분</Text>
                      <Text style={styles.text}>- 인원 : {reservation?.members}명</Text>
                    </>

                    <Line />

                    <> {/* timer */}
                      <View style={styles.timerTitleContainer}>
                        <Text style={styles.timerTitle}>남은시간</Text>
                        <Text style={styles.timerSubTitle}>(시:분)</Text>
                      </View>

                      <View style={styles.timer}>
                        <Text style={styles.timerNumber}>{displayHour}:{displayMinutes}</Text>
                      </View>
                    </>

                    <Line />

                    <View> {/* order detail */}
                      <View style={styles.orderDetailContainer}>
                        <Text style={styles.orderDetailText}>주문내역</Text>
                      </View>
                      {reservation?.menus.map((item, ) => (
                        <MenuRenderItem index={item.id} menu={item}/>

                      ))}
                      {dummyMenu.map((item, ) => (
                        <MenuRenderItem index={item.id} menu={item}/>
                      ))}
                      <View style={styles.paddingView}/>
                    </View>

                  </ScrollView>
                </View>
                <View style={styles.callButtonView}>
                  <Text style={styles.callButtonText}>시간 추가 및 메뉴 추가 주문은 가게와 협의 바랍니다.</Text>
                  <MainButton title="직원호출"/>
                </View>
              </>
            ) : null
          }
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
