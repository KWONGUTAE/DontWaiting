import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type CartAndPaymentScreenRouteProp = RouteProp<RootStackParamList, 'CartAndPayment'>;

function CartAndPaymentScreen() {
    const {params} = useRoute<CartAndPaymentScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default CartAndPaymentScreen;
