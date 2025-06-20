import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardTypeOptions,
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from 'react-native';
import CustomText from './Customtext';
import textStyles from './textStyles';

interface PhoneInputProps extends TextInputProps {
  onTextChange?: (text: string) => void;
  PlaceHolder?: string;
  color?: string;
  txt?: string;
  component?: React.FC;
  keyboard?: KeyboardTypeOptions;
  metric?: string;
  triggerClear?: boolean;
  readonly?: boolean;
  limit?:number;
}

const CustomInputText: React.FC<PhoneInputProps> = ({
  onTextChange,
  component: Component,
  PlaceHolder,
  color,
  txt,
  keyboard,
  metric,
  readonly = false,
  triggerClear,
  limit,
  ...props
}) => {
  const metrics = metric ? metric : '';
  const [text, setText] = useState(txt == undefined ? '' : txt);
  const [isFocus, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  if (triggerClear) {
    setText('');
  }
  const handleTextChange = (input: string) => {
    setText(input);
    if (onTextChange) {
      onTextChange(input); 
    }
  };

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const {t} = useTranslation();

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      {Component && <Component />}
      <View style={styles.inputContainer}>
        {text !== '' && (
          <CustomText
            translationKey={PlaceHolder || ''}
            style={[textStyles.bodyB4, styles.text]}
          />
        )}
        <TextInput
          importantForAutofill="no"
          autoComplete="off"
          autoCorrect={false}
          readOnly={readonly}
          ref={inputRef}
          maxLength={limit}
          style={[
            text === '' ? textStyles.bodyB3 : textStyles.headingH8,
            {color: 'black'},
          ]}
          placeholder={t(PlaceHolder || '')}
          onFocus={() => setIsFocused(true)}
          keyboardType={keyboard}
          placeholderTextColor="gray"
          onChangeText={handleTextChange}
          value={t(text) || t(txt || '')}
          {...props}
        />
      </View>
      {metrics && text !== '' && (
        <CustomText translationKey={metrics} style={styles.metrics} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 55,
    flexDirection: 'row',
  },
  inputContainer: {
    width: '90%',
    height: '100%',
    flexDirection: 'column',
    paddingLeft: 11.5,
    justifyContent: 'center',
  },
  text: {
    fontSize: 12,
    color: '#696969',
    lineHeight: 33,
    padding: 0,
    margin: 0,
    height: 25,
  },
  metrics: {
    alignSelf: 'center',
    color: '#696969',
    fontWeight: 'bold',
  },
});

export default CustomInputText;
