/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { PrimaryColor } from '../../../Styles/Colors/Primary';
import { MainButton } from '../../components/Buttons/MainButton';
import { TextColor } from '../../../Styles/Colors/Text';

type Props = NativeStackScreenProps<SignTabParamList, 'SignIn'>;

function SignInScreen({}: Props) {
  return (
    <ScrollView>
      <View style={SignTabStyle.SignInblock}>
        <View style={{height: 150, width: 150, borderWidth: 1, marginVertical: 15}}/>
        <TextInput
          
        />
      </View>
      <View style={SignTabStyle.SignInblock}>
        <MainButton
          title="카카오로 로그인"
          style={{
            marginTop: 16,
            backgroundColor: '#FFE812',
            parentPadding: 8 * 3,
          }}
          textStyle={{
            titleColor: PrimaryColor.BLACK,
          }}
        />
        <MainButton
          title="네이버로 로그인"
          style={{
            marginTop: 8,
            backgroundColor: '#00B900',
            parentPadding: 8 * 3,
          }}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
        />
        <MainButton
          title="애플로 로그인"
          style={{
            marginTop: 8,
            backgroundColor: PrimaryColor.BLACK,
            parentPadding: 8 * 3,
          }}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
        />
        <MainButton
          title="구글로 로그인"
          style={{
            marginTop: 8,
            backgroundColor: PrimaryColor.WHITE,
            borderWidth: 1,
            borderColor: TextColor.textInputBorderColor,
            parentPadding: 8 * 3,
            marginBottom: 16,
          }}
          textStyle={{
            titleColor: PrimaryColor.BLACK,
          }}
        />
      </View>
    </ScrollView>
  );
}

const SignTabStyle = StyleSheet.create({
  SignInblock: {
    backgroundColor: PrimaryColor.WHITE,
    marginHorizontal: 8,
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: 50,
    marginBottom: 16,
  },
  textInput: {
    borderColor: TextColor.textInputBorderColor,
  },

});

export default SignInScreen;
