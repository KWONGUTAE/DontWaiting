import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type ReservationConfirmScreenRouteProp = RouteProp<RootStackParamList, 'ReservationConfirm'>;

function ReservationConfirmScreen() {
    const {params} = useRoute<ReservationConfirmScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default ReservationConfirmScreen;
