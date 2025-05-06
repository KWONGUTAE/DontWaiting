import React from 'react';
import { Text } from 'react-native';
import { RootStackParamList } from '../../navigations/types';
import { RouteProp, useRoute } from '@react-navigation/native';

type MainIntroScreenRouteProp = RouteProp<RootStackParamList, 'MainIntro'>;

function MainIntroScreen() {
    const {params} = useRoute<MainIntroScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default MainIntroScreen;
