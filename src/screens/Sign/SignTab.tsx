import React from 'react';
import { SignTabParamList } from '../../navigations/types';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';
import ForgotIDScreen from './ForgotIDScreen';
import ForgotPWScreen from './ForgotPWScreen';


const Tab = createBottomTabNavigator<SignTabParamList>();

function SignTab() {
  return (
    <Tab.Navigator>
        <Tab.Screen name="SignIn" component={SignInScreen} />
        <Tab.Screen name="SignUp" component={SignUpScreen} />
        <Tab.Screen name="ForgotID" component={ForgotIDScreen} />
        <Tab.Screen name="ForgotPW" component={ForgotPWScreen} />
    </Tab.Navigator>
  );
}

export default SignTab;
