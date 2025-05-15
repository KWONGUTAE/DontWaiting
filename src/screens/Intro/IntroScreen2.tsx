/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { TopButtons } from '../../components/Buttons/TopButtons';
import { MainButton } from '../../components/Buttons/MainButton';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { IntroStyles } from '../../../Styles/IntroStyle';

function IntroScreen2() {
        const navigation = useNavigation<RootStackNavigationProp>();
        const onPressBack = () => {
          navigation.goBack();
        };
        const onPressNext = () => {
          navigation.navigate('Intro3');
        };
        const onPressSign = () => {
          navigation.navigate('SignTab', {screen: 'SignIn'});
        };
  return (
    <View>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="건너뛰기"
        onPress={{
          back: onPressBack,
          right: onPressSign,
        }}
      />
      <View style={IntroStyles.block}>
        <View style={IntroStyles.textView}>
          <Text style={IntroStyles.text}>Intro2</Text>
        </View>
        <MainButton
          title="다음"
          style={{
            marginBottom: 35,
          }}
          onPress={onPressNext} />
      </View>
    </View>
  );
}

export default IntroScreen2;
