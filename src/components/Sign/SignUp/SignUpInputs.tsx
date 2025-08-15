/* eslint-disable react-native/no-inline-styles */
import React, { useReducer, useRef, useState } from 'react';
import { TextInput, View } from 'react-native';
import { PrimaryColor } from '../../../../Styles/Colors/Primary';
import { MainButton } from '../../Buttons/MainButton';
import { SignTabStyle } from '../../../../Styles/SignTabStyle';
import { TextInputStyle } from '../../../../Styles/TextInput';
import { authFormReducer, initialAuthState } from '../../../reducers/authFormReducer';

export function SignUpInputs() {
  const [state, dispatch] = useReducer(authFormReducer, initialAuthState);
  const [openExtraTextInput, setOpenExtraTextInput] = useState(false);

  const passwordRef = useRef<TextInput>(null);
  const passwordConfirmRef = useRef<TextInput>(null);
  const lastNameRef = useRef<TextInput>(null);
  const firstNameRef = useRef<TextInput>(null);
  const nickNameRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);

  const focusPassWordInput = () => {
    passwordRef.current?.focus(); // 안전하게 접근
  };
  const focusPWConfirmInput = () => {
    passwordConfirmRef.current?.focus(); // 안전하게 접근
  };
  const focusLastNameInput = () => {
    setOpenExtraTextInput(true);
    lastNameRef.current?.focus(); // 안전하게 접근
  };
  const focusFirstNameInput = () => {
    firstNameRef.current?.focus(); // 안전하게 접근
  };
  const focusNickNameInput = () => {
    nickNameRef.current?.focus(); // 안전하게 접근
  };
  const focusPhoneInput = () => {
    phoneRef.current?.focus(); // 안전하게 접근
  };

  const SignUp = () => {
    // 회원가입
    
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
              onSubmitEditing={focusPWConfirmInput}
              secureTextEntry={true}
            />
            <TextInput
              ref={passwordConfirmRef}
              style={TextInputStyle.TextInput}
              value={state.passwordConfirm}
              onChangeText={(text) => dispatch({ type: 'SET_PASSWORD_CONFIRM', payload: text })}
              placeholder="비밀번호 확인"
              onSubmitEditing={focusLastNameInput}
              secureTextEntry={true}
            />
            {openExtraTextInput &&
              <>
                <TextInput
                  ref={lastNameRef}
                  style={TextInputStyle.TextInput}
                  value={state.lastName}
                  onChangeText={(text) => dispatch({ type: 'SET_LASTNAME', payload: text })}
                  placeholder="성"
                  onSubmitEditing={focusLastNameInput}
                />
                <TextInput
                  ref={firstNameRef}
                  style={TextInputStyle.TextInput}
                  value={state.firstName}
                  onChangeText={(text) => dispatch({ type: 'SET_FIRSTNAME', payload: text })}
                  placeholder="이름"
                  onSubmitEditing={focusFirstNameInput}
                />
                <TextInput
                  ref={nickNameRef}
                  style={TextInputStyle.TextInput}
                  value={state.nickName}
                  onChangeText={(text) => dispatch({ type: 'SET_NICKNAME', payload: text })}
                  placeholder="닉네임"
                  onSubmitEditing={focusNickNameInput}
                />
                <TextInput
                  ref={phoneRef}
                  style={TextInputStyle.TextInputLast}
                  value={state.phone}
                  onChangeText={(text) => dispatch({ type: 'SET_PHONE', payload: text })}
                  placeholder="휴대폰 번호"
                  onSubmitEditing={focusPhoneInput}
                />
              </>
            }
            <MainButton
              title="회원가입"
              style={SignTabStyle.MainButton}
              textStyle={{
                titleColor: PrimaryColor.WHITE,
              }}
              onPress={SignUp}
            />
          </View>
  );
}




