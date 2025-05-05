import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type WriteReviewScreenRouteProp = RouteProp<RootStackParamList, 'WriteReview'>;

function WriteReviewScreen() {
    const {params} = useRoute<WriteReviewScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default WriteReviewScreen;
