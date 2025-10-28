import React, { ReactNode } from 'react';
import {
  ScrollView,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import Dropdown from '../assets/Dropdown';
import CustomCheckBox from './customCheckBox';
import CustomText from './Customtext';
import textStyles from './textStyles';

interface DropdownInputProps {
  selectedValue: string | string[];
  setSelectedValue: (value: string | string[]) => void;
  items: string[];
  label: string;
  placeholder: string;
  scrollViewStyle?: StyleProp<ViewStyle>;
  onpress?: () => void;
  icon?: ReactNode;
  width?: string | number;
  height?: string | number;
  checkbox?: boolean;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  loading?: boolean;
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
  isOpen,
  setIsOpen,
  loading = false,
}) => {
  const selectedValues = Array.isArray(selectedValue)
    ? selectedValue
    : [selectedValue];

  const handleCheckboxPress = (item: string) => {
    if (selectedValues.includes(item)) {
      setSelectedValue(selectedValues.filter(value => value !== item));
    } else {
      setSelectedValue([...selectedValues, item]);
    }
  };

  return (
    <View style={{ width: width as any }}>
      <View
        style={{
          borderWidth: 1,
          borderRadius: 8,
          height: height as any,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 12,
          position: 'relative',
          zIndex: isOpen ? 1000 : 0,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setIsOpen(!isOpen);
            onpress && onpress();
          }}
          style={{
            flex: 1,
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
          <View style={{ flex: 1 }}>
            {selectedValue === '' ? null : checkbox ? null : (
              <CustomText translationKey={label} style={textStyles.bodyB4} />
            )}
            <CustomText
              translationKey={
                selectedValue === '' || checkbox ? placeholder : selectedValue
              }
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
      </View>

      {isOpen && (
        <ScrollView
          style={[
            {
              maxHeight: 200,
              borderWidth: 1,
              borderRadius: 8,
              marginTop: 4,
              backgroundColor: '#fff',
              zIndex: 1000,
              elevation: 10,
            },
            scrollViewStyle,
          ]}
          contentContainerStyle={{ paddingBottom: 10 }}
          showsVerticalScrollIndicator={true}
          nestedScrollEnabled={true}
        >
          {loading ? (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <ActivityIndicator size="small" color="#0C447D" />
            </View>
          ) : (
            items.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                style={{
                  width: '100%',
                  height: 50,
                  justifyContent: 'flex-start',
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 10,
                }}
                onPress={() => {
                  if (checkbox) {
                    handleCheckboxPress(item);
                  } else {
                    setSelectedValue(item);
                    setIsOpen(false);
                  }
                }}
              >
                {checkbox && (
                  <CustomCheckBox
                    style={{ marginRight: 10 }}
                    value={selectedValues.includes(item)}
                    onPress={() => handleCheckboxPress(item)}
                  />
                )}
                <CustomText
                  translationKey={item}
                  style={{ fontWeight: 'bold', color: 'black' }}
                />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default DropdownInput;