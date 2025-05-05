import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SelectTableOrTimeScreenRouteProp = RouteProp<RootStackParamList, 'SelectTableOrTime'>;

function SelectTableOrTimeScreen() {
    const {params} = useRoute<SelectTableOrTimeScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SelectTableOrTimeScreen;
