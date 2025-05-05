import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type AlarmScreenRouteProp = RouteProp<RootStackParamList, 'Alarm'>;

function AlarmScreen() {
    const {params} = useRoute<AlarmScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default AlarmScreen;
