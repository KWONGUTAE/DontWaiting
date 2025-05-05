import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type PostScreenRouteProp = RouteProp<RootStackParamList, 'Post'>;

function PostScreen() {
    const {params} = useRoute<PostScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default PostScreen;
