import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import textStyles from './textStyles';

interface PhoneInputProps {
    onTextChange?: (text: string) => void;
    PlaceHolder?: string;
    color?: string;
    txt?: string;
    component?: React.FC;
}

const CustomInputText: React.FC<PhoneInputProps> = ({ onTextChange, component: Component, PlaceHolder, color, txt }) => {
    const [text, setText] = useState(txt == undefined ? '' : txt);
    const [isFocus, setIsFocused] = useState(false);
    const inputRef = useRef<TextInput>(null);

    const handleTextChange = (input: string) => {
        setText(input);
        if (onTextChange) {
            onTextChange(input); // Notify parent component of the text change
        }
    };

    const handlePress = () => {
        inputRef.current?.focus();
    };

    return (
        <TouchableOpacity style={styles.container} onPress={handlePress}>
            {Component && <Component />}
            <View style={styles.inputContainer}>
                {text !== '' && <Text style={[textStyles.bodyB4, styles.text]}>{PlaceHolder}</Text>}
                <TextInput
                    ref={inputRef}
                    style={[text === '' ? textStyles.bodyB3 : textStyles.headingH8, { color: color }]}
                    placeholder={PlaceHolder}
                    onFocus={() => setIsFocused(true)}
                    placeholderTextColor="gray"
                    onChangeText={handleTextChange}
                    value={text || txt}
                />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 55,
        flexDirection: 'row',
    },
    inputContainer: {
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        paddingLeft: 11.5,
        justifyContent: 'center',
    },
    text: {
        fontSize: 12,
        lineHeight: 33,
        padding: 0,
        margin: 0,
        height: 25
    }
});

export default CustomInputText;
