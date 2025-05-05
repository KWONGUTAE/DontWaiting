import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SelectScheduleInSearchScreenRouteProp = RouteProp<RootStackParamList, 'SelectScheduleInSearch'>;

function SelectScheduleInSearchScreen() {
    const {params} = useRoute<SelectScheduleInSearchScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SelectScheduleInSearchScreen;
