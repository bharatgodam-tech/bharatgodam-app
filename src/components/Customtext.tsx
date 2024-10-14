import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTranslation } from 'react-i18next';

interface CustomTextProps extends TextProps {
  translationKey: string;  // The key for translation in JSON
  dynamicValues?: { [key: string]: string | number };  // Dynamic values for interpolation
}

const CustomText: React.FC<CustomTextProps> = ({ translationKey, dynamicValues, ...props }) => {
  const { t } = useTranslation();  // Get the translation function
  
  return (
    <Text {...props}>
      {t(translationKey, dynamicValues)} 
    </Text>
  );
};

export default CustomText;
