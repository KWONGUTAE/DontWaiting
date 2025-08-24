import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { MenuOrPaymentDetailRenderItem } from '../RenderItem/MenuOrPaymentDetailRenderItem';
import { MyUsingMyTableStyle } from '../../../Styles/MyUsing/MyUsingMyTableStyle';
import { loadCredential } from '../../storages/auth';
import { doRequest } from '../../hooks/network/serverApi';
import { PaymentDetail, PaymentDetailResponse } from '../../type/MyUsing';
import { Gray } from '../../../Styles/Colors/Primary';
import { IconButton } from '../Buttons/IconButton';
import { SubButton } from '../Buttons/SubButton';
import { MyPaymentDetailStyle } from '../../../Styles/MyUsing/MyPaymentDetailStyle';


export function MyPayment() {
  const [paymentFetched, setPaymentFetched] = useState(false);
  const [payment, setPayment] = useState<PaymentDetail[] | null>(null);

  // 10개만 먼저
  const fetchPayment = async () => {
    const onFetchPaymentSuccess = (response: PaymentDetailResponse[]) => {
      const mappedPayments: PaymentDetail[] = response.map((item) => ({
        id: item.id,
        pay_or_use: item.pay_or_use,
        payDate: item.payDate,
        reservationDate: item.reservationDate,
        shopImage: item.shopImage,
        shopName: item.shopName,
        price: item.price,
      }));

      setPayment(mappedPayments);
      setPaymentFetched(true);
    };


    const onFetchPaymentFail = (result: object) => {
      Alert.alert('예약 정보 확인 실패');
      // setProfileFetched(false);
    };

    const sessionToken = await loadCredential('session-token');
    if (sessionToken !== null) {
      doRequest('GET', '/api/customer/me/', sessionToken, null, onFetchPaymentSuccess, onFetchPaymentFail);
    }
  };

  if (!paymentFetched) {
    fetchPayment();
    setPaymentFetched(true);
  }




  const dummyMenu = [
    {
      id: '1',
      pay_or_use: true, // true == pay(결제만 완료), false == 이용까지 완료
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
    {
      id: '2',
      pay_or_use: false,
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
    {
      id: '3',
      pay_or_use: false,
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
    {
      id: '4',
      pay_or_use: false,
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
    {
      id: '5',
      pay_or_use: false,
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
    {
      id: '6',
      pay_or_use: false,
      shopImage: 'https://reactnative.dev/img/tiny_logo.png',
      shopName: '스아게 강남점',
      payDate: '2025-01-08 08:30',
      reservationDate: '2025-01-18 13:35',
      price: '63,500',
    },
  ];

  return (
    <>
      <ScrollView style={MyPaymentDetailStyle.container}> {/* order detail */}
        {payment?.map((item, ) => (
          <MenuOrPaymentDetailRenderItem index={item.id.toString()} shopInfo={item}/>
        ))}
        {dummyMenu.map((item, ) => (
          <View style={MyPaymentDetailStyle.payDetailComponentContainer}>
            <View style={MyPaymentDetailStyle.payDetailComponentHeader}>
              <Text style={MyPaymentDetailStyle.payDetailComponentHeaderTitle}>
                {item.pay_or_use === true ? '결제완료' : '이용완료'}
              </Text>
              <IconButton block={false} IconName="window-close" color={Gray.GRAY5} />
            </View>
            <View style={MyUsingMyTableStyle.padding8}/>
            <MenuOrPaymentDetailRenderItem index={item.id} shopInfo={item} />
            <View style={MyPaymentDetailStyle.payDetailComponentBottomButtonContainer}>
              <SubButton title={item.pay_or_use === true ? '결제확정' : '리뷰쓰기'} />
              <SubButton
                title={item.pay_or_use === true ? '예약취소' : '재방문'}
                buttonStyle={{
                  backgroundColor: Gray.GRAY2,
                }}
                textStyle={{
                  color: Gray.GRAY5,
                }}
                />
              <SubButton
                title={'영수증조회'}
                // eslint-disable-next-line react-native/no-inline-styles
                buttonStyle={{
                  flex: 1.3,
                  backgroundColor: Gray.GRAY2,
                }}
                textStyle={{
                  color: Gray.GRAY5,
                }}
                />
            </View>
          </View>
        ))}
        <View style={MyUsingMyTableStyle.padding48}/>
      </ScrollView>
    </>
  );
}


