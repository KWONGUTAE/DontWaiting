import React from 'react';
import { Text } from 'react-native';
import { RootStackParamList } from '../../navigations/types';
import { RouteProp, useRoute } from '@react-navigation/native';

type IntroScreenRouteProp = RouteProp<RootStackParamList, 'Intro1'>;

function IntroScreen1() {
    const {params} = useRoute<IntroScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default IntroScreen1;
