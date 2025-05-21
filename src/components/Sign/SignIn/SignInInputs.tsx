/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef } from 'react';
import { TextInput, View } from 'react-native';
import { PrimaryColor } from '../../../../Styles/Colors/Primary';
import { MainButton } from '../../Buttons/MainButton';
import { TextButton } from '../../Buttons/TextButton';
import { SignTabStyle } from '../../../../Styles/SignTabStyle';
import { TextInputStyle } from '../../../../Styles/TextInput';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../../../navigations/NavigationProps';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';

export function SignInInputs() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);

  const passwordRef = useRef<TextInput>(null);
  const focusPassWordInput = () => {
    passwordRef.current?.focus();
  };

  const Login = () => {
    fetch('http://localhost:8000/session/login/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: state.email,
        pw: state.password,
      })
    }).then(
      (value) => {
        console.log(typeof value, value)
        console.log('Status Code:', value.status)
        console.log(value.json().then(
          (value) => {
            console.log(`Session: ${value.session_token} (${value.session_expire_at})`)
            console.log(`Refresh: ${value.refresh_token} (${value.refresh_expire_at})`)
            navigation.navigate('MainTab',
              { screen: 'HomeStack',
                params: {
                  screen: 'Home',
                  //params: {},
                },
              }
            );
          },
          (reason) => {
            console.log('Parsing failed. Reason:', reason)
          }
        ))
      },
      (reason) => {
        console.log(typeof reason, reason, reason.message)
        console.log(Object.getOwnPropertyNames(reason))
      }
    )
  };

  const navigateToForgotID = () => {
    navigation.navigate('SignTab', {screen: 'ForgotID'});
  };
  const navigateToForgotPW = () => {
    navigation.navigate('SignTab', {screen: 'ForgotPW'});
  };

  return (
      <View style={SignTabStyle.SignInblock}>
        <View style={{height: 150, width: 150, borderWidth: 1, marginVertical: 15}}/>
        <TextInput
          style={TextInputStyle.TextInput}
          value={state.email}
          onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
          placeholder="이메일"
          onSubmitEditing={focusPassWordInput}
        />
        <TextInput
          ref={passwordRef}
          style={TextInputStyle.TextInput}
          value={state.password}
          onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
          placeholder="비밀번호"
        />
        <MainButton
          title="로그인"
          style={SignTabStyle.MainButton}
          textStyle={{
            titleColor: PrimaryColor.WHITE,
          }}
          onPress={Login}
        />
        <View style={SignTabStyle.forgotButtonView}>
          <TextButton
            title="아이디 찾기 / "
            style={SignTabStyle.forgotButtons}
            onPress={navigateToForgotID}
          />
          <TextButton
            title="비밀번호 찾기"
            style={SignTabStyle.forgotButtons}
            onPress={navigateToForgotPW}
          />
        </View>
      </View>
  );
}




