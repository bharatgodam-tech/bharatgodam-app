import { ActivityIndicator, Dimensions, StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';

const { width, height } = Dimensions.get('window');

interface CustomButtonProps {
    text?: string;
    onPress?: () => void;
    bgcolor?: string;
    borderColor?: string;
    txtcolor?: string;
    marginT?: number;
    marginB?: number;
    role?: string;
    component?: React.FC;
    disabled?: boolean;
    loading?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, onPress, bgcolor, txtcolor, marginT, marginB, borderColor, role, component: Component, disabled, loading }) => {
    const { t } = useTranslation();
    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: bgcolor, marginTop: marginT, marginBottom: marginB, borderColor: borderColor },
                (disabled || loading) && styles.disabledContainer
            ]}
            onPress={disabled ? undefined : onPress}
            disabled={disabled || loading}
        >
            {Component && <Component />}
            {
                loading &&
                <View style={styles.loader}>
                    <ActivityIndicator size={'small'} color={'#000'} />
                </View>
            }
            <Text style={[styles.text, { color: txtcolor }, (disabled || loading) && styles.disabledText]}>
                {t(text||"")}
                {(() => {
                    if (role === 'phone') {
                        return " with mobile number";
                    }
                    if (role === 'iButton') {
                        return "";
                    } else {
                        return " with email";
                    }
                })()}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: width * 0.91,
        height: height * 0.06,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        position: 'relative'
    },
    disabledContainer: {
        backgroundColor: '#989E9A',
        borderColor: '#989E9A',
    },
    text: {
        fontFamily: 'Poppins',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 19.2,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
    disabledText: {
        color: 'black',
    },
    loader:{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default CustomButton;
