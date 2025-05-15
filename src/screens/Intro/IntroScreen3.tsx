/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
import { TopButtons } from '../../components/Buttons/TopButtons';
import { MainButton } from '../../components/Buttons/MainButton';
import { IntroStyles } from '../../../Styles/IntroStyle';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';


function IntroScreen3() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressStart = () => {
    navigation.navigate('SignTab', {screen: 'SignIn'});
  };
  return (
    <View>
      <TopButtons
        back={true}
        right={false}
        onPress={{
          back: onPressBack,
        }}
      />
      <View style={IntroStyles.block}>
        <View style={IntroStyles.textView}>
          <Text style={IntroStyles.text}>Intro3</Text>
        </View>
        <MainButton
          title="시작하기"
          style={{
            marginBottom: 35,
          }}
          onPress={onPressStart} />
      </View>
    </View>
  );
}

export default IntroScreen3;
