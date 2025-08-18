import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView } from 'react-native';
import { SignTabParamList } from '../../navigations/types';
import { SignInInputs } from '../../components/Sign/SignIn/SignInInputs';
import { SignInButtons } from '../../components/Sign/SignIn/SignInButtons';
import SimpleModalDialog from '../../components/RenderItem/SimpleModalDialog';

type Props = NativeStackScreenProps<SignTabParamList, 'SignIn'>;

function SignInScreen({}: Props) {
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  
  return (
    <ScrollView>
      <SimpleModalDialog modalVisible={loginModalVisible} ></SimpleModalDialog>
      <SignInInputs setLoginModalVisible={setLoginModalVisible} />
      <SignInButtons />
    </ScrollView>
  );
}

export default SignInScreen;
