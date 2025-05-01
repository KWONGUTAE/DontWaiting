import React from 'react';
import { Button, StyleSheet } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';

interface props {
    title: string;
    style: string;
    color: string | null;
}

export const MainButton = ({title, color } : props) => {
    return (
        <Button
            style={styles.backgroud}
            title={title} />
    );
};

const styles = StyleSheet.create({
    backgroud: {
        backgroundColor: PrimaryColor.PRIMARY,
    },

});


