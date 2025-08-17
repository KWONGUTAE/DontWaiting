import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { SignInInputs } from '../../components/Sign/SignIn/SignInInputs';
import { SignInButtons } from '../../components/Sign/SignIn/SignInButtons';
import ModalDialog from '../../components/RenderItem/ModalDialog';

type Props = NativeStackScreenProps<SignTabParamList, 'SignIn'>;

function SignInScreen({}: Props) {
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  
  return (
    <ScrollView>
      <ModalDialog text='로그인 중' modalVisible={loginModalVisible} ></ModalDialog>
      <SignInInputs setLoginModalVisible={setLoginModalVisible} />
      <SignInButtons />
    </ScrollView>
  );
}

export default SignInScreen;
