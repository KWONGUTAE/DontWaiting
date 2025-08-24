import React from 'react';
import {ActivityIndicator, Modal, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { PrimaryColor } from '../../../Styles/Colors/Primary';

interface props {
  modalVisible: boolean;
}

export default function SimpleModalDialog({modalVisible}: props) {
  return (
    <SafeAreaView>
      <Modal transparent={true} visible={modalVisible}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: PrimaryColor.BLACK,
          }}>
          <ActivityIndicator size="large" color="black" />
        </View>
      </Modal>
    </SafeAreaView>
  );
}
