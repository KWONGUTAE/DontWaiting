import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';
import { HomeAd } from '../../../components/ad/HomeAd';
import { CategoryButton } from '../../../components/HomeStack/CategoryButton/CategoryButton';
import { HomeStyle } from '../../../../Styles/HomeStyle';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

function HomeScreen({}: HomeProps) {
  return (
    <ScrollView style={HomeStyle.scrollView}>
      <HomeAd />
      <CategoryButton indexNum={16} Category={false} />
    </ScrollView>
  );
}

export default HomeScreen;
