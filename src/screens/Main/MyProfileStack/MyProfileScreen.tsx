import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';

type MyProfileProps = NativeStackScreenProps<MyProfileStackParamList, 'MyProfile'>;

function MyProfileScreen({}: MyProfileProps) {
  return (
    <Text>{}</Text>
  );
}

export default MyProfileScreen;
