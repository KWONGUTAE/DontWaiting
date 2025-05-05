import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type ProfileScreenRouteProp = RouteProp<RootStackParamList, 'Profile'>;

function ProfileScreen() {
    const {params} = useRoute<ProfileScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default ProfileScreen;
