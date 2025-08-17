import React from 'react';
import {ActivityIndicator, Modal, Text, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

interface props {
  text: string;
  modalVisible: boolean;
}

export default function ModalDialog({text, modalVisible}: props) {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Modal transparent={true} visible={modalVisible}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                margin: 10,
                padding: 30,
                backgroundColor: 'white',
              }}>
              <ActivityIndicator size="large" color="black"></ActivityIndicator>
              <Text style={{color: 'black', fontSize: 20, textAlign: 'center', marginTop: 5}}>
                {text}
              </Text>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
