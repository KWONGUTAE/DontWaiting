import React from 'react';
import {ActivityIndicator, Modal, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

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
            backgroundColor: '#00000040'
          }}>
          <ActivityIndicator size="large" color="black"></ActivityIndicator>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
