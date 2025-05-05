import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SeeRecieptScreenRouteProp = RouteProp<RootStackParamList, 'SeeReciept'>;

function SeeRecieptScreen() {
    const {params} = useRoute<SeeRecieptScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SeeRecieptScreen;
