import React from 'react';
import {useTranslation} from 'react-i18next';
import {Text, TextProps} from 'react-native';

interface CustomTextProps extends TextProps {
  translationKey: string;
  dynamicValues?: {[key: string]: string | number};
}

const CustomText: React.FC<CustomTextProps> = ({
  translationKey,
  dynamicValues,
  ...props
}) => {
  const {t} = useTranslation();

  return <Text {...props} style={{padding:3}}>{t(translationKey, dynamicValues)}</Text>;
};

export default CustomText;
