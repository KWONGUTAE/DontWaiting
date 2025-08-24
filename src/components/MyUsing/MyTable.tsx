import React, { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Line } from '../Sections/Line';
import { MainButton } from '../Buttons/MainButton';
import { MyUsingMyTableStyle } from '../../../Styles/MyUsing/MyUsingMyTableStyle';
import { loadCredential } from '../../storages/auth';
import { doRequest } from '../../hooks/network/serverApi';
import { Reservation, ReservationResponse } from '../../type/MyUsing';
import { ShadowStyle } from '../../../Styles/Shadow';
import { MenuOrPaymentDetailRenderItem } from '../RenderItem/MenuOrPaymentDetailRenderItem';


export function MyTable() {
  const [reservationFetched, setReservationFetched] = useState(false);
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [mins, setMins] = useState(0);
  const [startTimer, setStartTimer] = useState(false);
  const [reserving, setReserving] = useState(false);

  const fetchReservation = async () => {
    const onFetchReservationSuccess = (response: ReservationResponse) => {
      setReservation({
        shopName: response.shop_name,
        shopDistrict: response.shop_district,
        shopCategory: response.shop_category,
        date: response.date,
        tableNumber: response.table_number,
        stayTime: response.stay_time,
        members: response.members,
        menus: response.menus,
      });
      setReservationFetched(true);
      setMins(response.stay_time);
    };

    const onFetchReservationFail = (result: object) => {
      Alert.alert('예약 정보 확인 실패');
      // setProfileFetched(false);
    };

    const sessionToken = await loadCredential('session-token');
    if (sessionToken !== null) {
      doRequest('GET', '/api/customer/me/', sessionToken, null, onFetchReservationSuccess, onFetchReservationFail);
    }
  };

  if (!reservationFetched) {
    fetchReservation();
    setReservationFetched(true);
  }

  // 타이머 시작해도 될지 체크
  useEffect(() => {
    const checkStart = () => {
      if (reservation) {
        if (reservation) {
          const now = new Date();

          // 예약 시간과 현재 시간 차이
          const diffMs = now.getTime() - reservation.date.getTime();
          const diffHour = Math.floor(diffMs / (1000 * 60 * 60));

          // 예약 3시간 전부터만 예약중인 사항 공개
          if (diffHour <= 3) {
            setReserving(true);
          }

          // 예약 시간 도달했거나 지났으면 타이머 시작
          if (now >= reservation.date) {
            const diffMins = Math.floor(diffMs / (1000 * 60)); // 지난 초 계산

            // 지난 만큼 빼고 세팅
            setMins(prev => Math.max(prev - diffMins, 0));
            setStartTimer(true);
          }
        }
      }
    };

    const interval = setInterval(checkStart, 1000);
    return () => clearInterval(interval);
  }, [reservation]);

  // 타이머 째깍째깍
  useEffect(() => {
    if (!startTimer || mins === 0) {return;}

    const timer = setInterval(() => {
      setMins(prev => Math.max(prev - 1, 0));
    }, 1000 * 60);

    return () => clearInterval(timer);
  }, [startTimer, mins]);

  const formatTime = (num: number) => String(num).padStart(2, '0');

  const displayHour = formatTime(Math.floor(mins / 60));
  const displayMinutes = formatTime(mins % 60);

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

  return (
    <>
      {
        !reserving ? (
          <View style={[MyUsingMyTableStyle.emptyView, ShadowStyle.container]}>
            <Text style={MyUsingMyTableStyle.emptyText}>현재 이용중인 테이블이 없습니다.</Text>
          </View>
        ) : reserving ? (
          <>
            <View style={MyUsingMyTableStyle.usingView}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={MyUsingMyTableStyle.usingScrollView}
                >
                <> {/* reservation detail */}
                  <View style={MyUsingMyTableStyle.shopNameContainer}>
                    <Text style={MyUsingMyTableStyle.shopNameTitle}>스아게 강남점{reservation?.shopName}</Text>
                    <Text style={MyUsingMyTableStyle.category}>강남{reservation?.shopDistrict} · 일식{reservation?.shopCategory}</Text>
                  </View>
                  <Text style={MyUsingMyTableStyle.text}>
                    - 예약 날짜 : 2025-01-13(일){reservation?.date?.getFullYear().toString()}-
                    {reservation?.date?.getMonth().toString()}-
                    {reservation?.date?.getDate().toString()}(일)
                    </Text>
                  <Text style={MyUsingMyTableStyle.text}>
                    - 예약 시간 : 오전 09:00{reservation?.date?.getHours().toString()}
                    :{reservation?.date?.getMinutes().toString()}</Text>
                  <Text style={MyUsingMyTableStyle.text}>- 테이블 번호 : {reservation?.tableNumber}번</Text>
                  <Text style={MyUsingMyTableStyle.text}>- 머무르는 시간 : {reservation?.stayTime}분</Text>
                  <Text style={MyUsingMyTableStyle.text}>- 인원 : {reservation?.members}명</Text>
                </>

                <Line />

                <> {/* timer */}
                  <View style={MyUsingMyTableStyle.timerTitleContainer}>
                    <Text style={MyUsingMyTableStyle.timerTitle}>남은시간</Text>
                    <Text style={MyUsingMyTableStyle.timerSubTitle}>(시:분)</Text>
                  </View>

                  <View style={MyUsingMyTableStyle.timer}>
                    <Text style={MyUsingMyTableStyle.timerNumber}>{displayHour}:{displayMinutes}</Text>
                  </View>
                </>

                <Line />

                <View> {/* order detail */}
                  <View style={MyUsingMyTableStyle.orderDetailContainer}>
                    <Text style={MyUsingMyTableStyle.orderDetailText}>주문내역</Text>
                  </View>
                  {reservation?.menus.map((item, ) => (
                    <MenuOrPaymentDetailRenderItem index={item.id} menu={item}/>
                  ))}
                  {dummyMenu.map((item, ) => (
                    <>
                      <View style={MyUsingMyTableStyle.padding16}/>
                      <MenuOrPaymentDetailRenderItem index={item.id} menu={item}/>
                    </>
                  ))}
                  <View style={MyUsingMyTableStyle.padding32}/>
                </View>

              </ScrollView>
            </View>
            <View style={MyUsingMyTableStyle.callButtonView}>
              <Text style={MyUsingMyTableStyle.callButtonText}>시간 추가 및 메뉴 추가 주문은 가게와 협의 바랍니다.</Text>
              <MainButton title="직원호출"/>
            </View>
          </>
        ) : null
      }
    </>
  );
}
