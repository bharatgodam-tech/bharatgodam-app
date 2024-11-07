import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTranslation } from 'react-i18next';

interface CustomTextProps extends TextProps {
  translationKey: string;  
  dynamicValues?: { [key: string]: string | number };  
}

const CustomText: React.FC<CustomTextProps> = ({ translationKey, dynamicValues, ...props }) => {
  const { t } = useTranslation();  
  
  return (
    <Text {...props}>
      {t(translationKey, dynamicValues)} 
    </Text>
  );
};

export default CustomText;
