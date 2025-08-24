import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { switchButtonStyles } from '../../../Styles/switchButton';
import { ShadowStyle } from '../../../Styles/Shadow';

type buttonState = {
  title1: string;
  title2: string;
  title1Button: boolean;
  title2Button: boolean;
  onPress: Array<() => void>;
}

export function SwitchButton({title1, title2, title1Button, title2Button, onPress}: buttonState) {
  return (
    <View style={switchButtonStyles.switchButtonContainer}>
    <TouchableOpacity
      style={[
        switchButtonStyles.my_switch_button,
        switchButtonStyles.my_table_left_button,
        {backgroundColor: title1Button ? PrimaryColor.WHITE : Gray.GRAY2},
        title1Button && ShadowStyle.container,
      ]}
      onPress={onPress[0]}
    >
      <Text
        style={[
          switchButtonStyles.switch_button_title,
          {color: title1Button ? PrimaryColor.BLACK : Gray.GRAY4},
        ]}>{title1}</Text>
    </TouchableOpacity>
      <TouchableOpacity
        style={[
          switchButtonStyles.my_switch_button,
          switchButtonStyles.my_table_right_button,
          {backgroundColor: title2Button ? PrimaryColor.WHITE : Gray.GRAY2},
          title2Button && ShadowStyle.container,
        ]}
        onPress={onPress[1]}
        >
        <Text
            style={[
              switchButtonStyles.switch_button_title,
            {color: title2Button ? PrimaryColor.BLACK : Gray.GRAY4},
          ]}>{title2}</Text>
      </TouchableOpacity>
    </View>
  );
}
