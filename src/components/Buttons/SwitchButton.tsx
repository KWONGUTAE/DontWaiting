import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { switchButtonStyles } from '../../../Styles/switchButton';

type buttonState = {
  title1: string;
  title2: string;
  myTableButton: boolean;
  onPress: () => void;
}

export function SwitchButton({title1, title2, myTableButton, onPress}: buttonState) {
  return (
    <View style={switchButtonStyles.switchButtonContainer}>
    <TouchableOpacity
      style={[
        switchButtonStyles.my_switch_button,
        switchButtonStyles.my_table_left_button,
        {backgroundColor: myTableButton ? PrimaryColor.WHITE : Gray.GRAY2},
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          switchButtonStyles.switch_button_title,
          {color: myTableButton ? PrimaryColor.BLACK : Gray.GRAY4},
        ]}>{title1}</Text>
    </TouchableOpacity>
      <TouchableOpacity
        style={[
          switchButtonStyles.my_switch_button,
          switchButtonStyles.my_table_right_button,
          {backgroundColor: myTableButton ? Gray.GRAY2 : PrimaryColor.WHITE},
        ]}
        onPress={onPress}
      >
        <Text
            style={[
              switchButtonStyles.switch_button_title,
            {color: myTableButton ? Gray.GRAY4 : PrimaryColor.BLACK},
          ]}>{title2}</Text>
      </TouchableOpacity>
    </View>
  );
}
