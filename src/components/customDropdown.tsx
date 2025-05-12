import React, {ReactNode, useEffect, useState} from 'react';
import {
  ScrollView,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import Dropdown from '../assets/Dropdown';
import CustomCheckBox from './customCheckBox';
import CustomText from './Customtext';
import textStyles from './textStyles';
import { useTouchOutside } from '../context/TouchContext';

const sharedScrollViewStyle: ViewStyle = {
  backgroundColor: 'white',
  width: '100%',
  zIndex: 100,
  position: 'absolute',
  top: '108%',
  height: 'auto',
  borderWidth: 0.5,
  borderRadius: 8,
  shadowColor: '#000',
  shadowOffset: {width: 5, height: 2},
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
  maxHeight: 450,
};

interface DropdownInputProps {
  selectedValue: string;
  setSelectedValue: (value: string) => void;
  items: string[];
  label: string;
  topp?: string|number;
  leftt?: string|number;
  placeholder: string;
  scrollViewStyle?: StyleProp<ViewStyle>;
  onpress?: () => void;
  icon?: ReactNode;
  width?: string | number; // Allow both string (percentage) and number (pixels) types
  height?: string | number;
  checkbox?: boolean
}

const DropdownInput: React.FC<DropdownInputProps> = ({
  selectedValue,
  setSelectedValue,
  items,
  label,
  placeholder,
  scrollViewStyle,
  onpress,
  width = '100%', // Default width to 100%
  icon,
  topp,
  leftt,
  height = 60,
  checkbox = false,
}) => {
  const [isClicked, setIsClicked] = useState(false);
  const sharedScrollViewStyle: ViewStyle = {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 100,
    position: 'absolute',
    left:leftt?leftt: 0,
    top: topp?topp: '108%',
    height: 'auto',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxHeight: 450,
  };
  const { register } = useTouchOutside();

  const selectedValues = Array.isArray(selectedValue)
    ? selectedValue
    : [selectedValue];

  const handleCheckboxPress = (item: string) => {
    if (selectedValues.includes(item)) {
      setSelectedValue(selectedValues.filter(value => value !== item)); // Remove from selected values
    } else {
      setSelectedValue([...selectedValues, item]); // Add to selected values
    }
  };

  useEffect(() => {
    const unsubscribe = register(() => {
      if (isClicked) {
        setIsClicked(false);
      }
    });
    return unsubscribe;
  }, [isClicked]);

  const handleClose = () => setIsClicked(false)

  return (
    <>
      <View style={{
        width: width as any, // Use the width prop here
        borderWidth: 1,
        borderRadius: 8,
        height: height as any,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 12,
        position: 'relative',
        zIndex: isClicked ? 1 : 0
      }}>
        
        <TouchableOpacity
          onPress={() => {
            setIsClicked(!isClicked)
            onpress && onpress()
          }}
          style={{
            flex: 1,
            alignItems: 'center',
            flexDirection: 'row'
          }}
        >
          {icon && (
            <View style={{ marginRight: 10 }}>
              {icon}
            </View>
          )}
          <View style={{
            flex: 1
          }}>
            {selectedValue === '' ? null : checkbox ? null : (
              <CustomText translationKey={label} style={textStyles.bodyB4} />
            )}
            <CustomText
              translationKey={selectedValue === '' || checkbox ? placeholder : selectedValue}
              style={
                selectedValue === ''
                  ? textStyles.bodyB3 as StyleProp<TextStyle>
                  : [textStyles.headingH8, { color: 'black' }]
              }
            />
          </View>
          <View style={{ marginHorizontal: 10 }}>
            <Dropdown />
          </View>
        </TouchableOpacity>
      </View>

      {isClicked && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[sharedScrollViewStyle, scrollViewStyle]}

        >
          {items?.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                width: '100%',
                borderRadius: 8,
                // backgroundColor: 'white',
                zIndex: 10000,
                height: 50,
                justifyContent: 'flex-start',
                flexDirection: 'row',
                alignItems: 'center',
                //marginVertical: 9,
              }}
              onPress={() => {
                if (checkbox) {
                  handleCheckboxPress(item);
                } else {
                  setSelectedValue(item);
                  setIsClicked(false);
                }
              }}>
              {checkbox && (
                <CustomCheckBox
                  style={{ marginLeft: 10 }}
                  value={selectedValues.includes(item)}
                  onPress={() => handleCheckboxPress(item)} // Handle toggle
                />
              )}
              <CustomText translationKey={item} style={{ fontWeight: 'bold', paddingLeft: 8, color: "black" }} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </>
  );
};

export default DropdownInput;
