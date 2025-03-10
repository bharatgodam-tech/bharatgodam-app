import React, { ReactNode, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleProp, ViewStyle, TextStyle } from 'react-native';
import textStyles from './textStyles';
import Dropdown from '../assets/Dropdown';
import { Checkbox } from 'react-native-paper';
import CheckBox from './CheckBox';
import CustomCheckBox from './customCheckBox';
import CustomText from './Customtext';

const sharedScrollViewStyle: ViewStyle = {
  backgroundColor: 'white',
  width: '100%',
  zIndex: 1,
  position: 'absolute',
  top: '108%',
  height: 'auto',
  borderWidth: 0.5,
  borderRadius: 8,
  shadowColor: '#000',
  shadowOffset: { width: 5, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
};

interface DropdownInputProps {
  selectedValue: string;
  setSelectedValue: (value: string) => void;
  items: string[];
  label: string;
  placeholder: string;
  scrollViewStyle?: StyleProp<ViewStyle>;
  onpress?: () => void;
  icon?: ReactNode;
  width?: string | number; // Allow both string (percentage) and number (pixels) types
  height?: string | number;
  checkbox?:boolean
  isOpen : boolean
  setIsOpen  : (value: boolean) => void;
}

const DropdownInput: React.FC<DropdownInputProps> = ({
    selectedValue,
    setSelectedValue,
    items,
    label,
    placeholder,
    scrollViewStyle,
    onpress,
    width = '100%',
    icon,
    height = 60,
    checkbox = false,
    isOpen, // New prop to check if this dropdown is open
    setIsOpen, // New prop to control the open state of dropdowns
  }) => {
    const selectedValues = Array.isArray(selectedValue) ? selectedValue : [selectedValue];
  
    const handleCheckboxPress = (item: string) => {
      if (selectedValues.includes(item)) {
        setSelectedValue(selectedValues.filter(value => value !== item));
      } else {
        setSelectedValue([...selectedValues, item]);
      }
    };
  
    return (
      <View
        style={{
          width: width as any,
          borderWidth: 1,
          borderRadius: 8,
          height: height as any,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 12,
          position: 'relative',
          zIndex: isOpen ? 1 : 0,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setIsOpen && setIsOpen(!isOpen); // Toggle the open state
            onpress && onpress();
          }}
          style={{
            flex: 1,
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          {icon && (
            <View style={{ marginRight: 10 }}>
              {icon}
            </View>
          )}
          <View style={{ flex: 1 }}>
            {selectedValue === '' ? null : checkbox ? null : (
              <CustomText translationKey={label} style={textStyles.bodyB4} />
            )}
            <CustomText
              translationKey={selectedValue === '' || checkbox ? placeholder : selectedValue}
              style={
                selectedValue === ''
                  ? (textStyles.bodyB3 as StyleProp<TextStyle>)
                  : [textStyles.headingH8, { color: 'black' }]
              }
            />
          </View>
          <View style={{ marginHorizontal: 10 }}>
            <Dropdown />
          </View>
        </TouchableOpacity>
        {isOpen && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={[sharedScrollViewStyle, scrollViewStyle]}
          >
            {items.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  width: '100%',
                  borderRadius: 8,
                  height: 50,
                  justifyContent: 'flex-start',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
                onPress={() => {
                  if (checkbox) {
                    handleCheckboxPress(item);
                  } else {
                    setSelectedValue(item);
                    setIsOpen && setIsOpen(false); // Close dropdown after selection
                  }
                }}
              >
                {checkbox && (
                  <CustomCheckBox
                    style={{ marginLeft: 10 }}
                    value={selectedValues.includes(item)}
                    onPress={() => handleCheckboxPress(item)}
                  />
                )}
                <CustomText translationKey={item} style={{ fontWeight: 'bold', paddingLeft: 8, color: 'black' }} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
    );
  };
  
  export default DropdownInput;
  

