import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SelectScheduleInReservationScreenRouteProp = RouteProp<RootStackParamList, 'SelectScheduleInReservation'>;

function SelectScheduleInReservationScreen() {
    const {params} = useRoute<SelectScheduleInReservationScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SelectScheduleInReservationScreen;
