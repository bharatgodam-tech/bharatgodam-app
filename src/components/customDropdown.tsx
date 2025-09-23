import React, { ReactNode, useState, useRef, useEffect } from 'react';
import {
  ScrollView,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import Dropdown from '../assets/Dropdown';
import CustomCheckBox from './customCheckBox';
import CustomText from './Customtext';
import textStyles from './textStyles';

interface DropdownInputProps {
  selectedValue: string | string[];
  setSelectedValue: (value: string | string[]) => void;
  items?: string[];
  label: string;
  topp?: string | number;
  leftt?: string | number;
  placeholder: string;
  scrollViewStyle?: StyleProp<ViewStyle>;
  onpress?: () => void;
  icon?: ReactNode;
  width?: string | number;
  height?: string | number;
  checkbox?: boolean;
}

const DropdownInput: React.FC<DropdownInputProps> = ({
  selectedValue,
  setSelectedValue,
  items = [],
  label,
  placeholder,
  scrollViewStyle,
  onpress,
  width = '100%',
  icon,
  topp,
  leftt,
  height = 60,
  checkbox = false,
}) => {
  const [isClicked, setIsClicked] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const buttonRef = useRef<View>(null);

  // Measure the button's position to place the dropdown
  useEffect(() => {
    if (isClicked && buttonRef.current) {
      buttonRef.current.measure((fx, fy, width, height, px, py) => {
        setDropdownPosition({ x: px, y: py, width, height });
      });
    }
  }, [isClicked]);

  const sharedScrollViewStyle: ViewStyle = {
    backgroundColor: 'white',
    width: '100%',
    maxHeight: 450,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  };

  const selectedValues = Array.isArray(selectedValue)
    ? selectedValue
    : [selectedValue];

  // Sort items to show selected values at the top, then reverse for latest first
  const sortedItems = [...items].reverse().sort((a, b) => {
    const aSelected = selectedValues.includes(a);
    const bSelected = selectedValues.includes(b);
    if (aSelected && !bSelected) return -1;
    if (!aSelected && bSelected) return 1;
    return 0; // Keep reversed order for non-selected items
  });

  const handleClose = () => {
    setIsClicked(false);
  };

  return (
    <View
      style={{
        width,
        position: 'relative',
        zIndex: isClicked ? 1000 : 0,
      }}
    >
      <View
        ref={buttonRef}
        style={{
          width: '100%',
          borderWidth: 1,
          borderRadius: 8,
          height,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 12,
          zIndex: 1001,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setIsClicked(!isClicked);
            onpress?.();
          }}
          style={{
            flex: 1,
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
          <View style={{ flex: 1 }}>
            {selectedValue === '' || checkbox ? null : (
              <CustomText translationKey={label} style={textStyles.bodyB4} />
            )}
            <CustomText
              translationKey={
                selectedValue === '' || checkbox ? placeholder : selectedValue
              }
              style={
                selectedValue === ''
                  ? textStyles.bodyB3
                  : [textStyles.headingH8, { color: 'black' }]
              }
            />
          </View>
          <View style={{ marginHorizontal: 10 }}>
            <Dropdown />
          </View>
        </TouchableOpacity>
      </View>

      {isClicked && dropdownPosition && (
        <Modal
          transparent={true} // <-- Fix: make modal background transparent
          animationType="fade"
          visible={isClicked}
          onRequestClose={handleClose}
        >
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={{ flex: 1 }}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={[
                  sharedScrollViewStyle,
                  scrollViewStyle,
                  {
                    position: 'absolute',
                    top: dropdownPosition.y + dropdownPosition.height,
                    left: typeof leftt === 'number' ? leftt : dropdownPosition.x,
                    width: dropdownPosition.width,
                    zIndex: 1002,
                    backgroundColor: 'white', 
                  },
                ]}
              >
                {!items || items.length === 0 ? (
                  <View style={{ padding: 16 }}>
                    <View
                      style={{
                        width: '100%',
                        height: 50,
                        borderRadius: 8,
                        backgroundColor: '#E0E0E0',
                        marginBottom: 8,
                      }}
                    />
                    <View
                      style={{
                        width: '100%',
                        height: 50,
                        borderRadius: 8,
                        backgroundColor: '#E0E0E0',
                        marginBottom: 8,
                      }}
                    />
                    <View
                      style={{
                        width: '100%',
                        height: 50,
                        borderRadius: 8,
                        backgroundColor: '#E0E0E0',
                        marginBottom: 8,
                      }}
                    />
                  </View>
                ) : (
                  sortedItems.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={{
                        width: '100%',
                        borderRadius: 8,
                        height: 50,
                        justifyContent: 'flex-start',
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingLeft: 8,
                      }}
                      onPress={() => {
                        if (checkbox) {
                          handleCheckboxPress(item);
                        } else {
                          setSelectedValue(item);
                          handleClose();
                        }
                      }}
                    >
                      {checkbox && (
                        <CustomCheckBox
                          style={{ marginRight: 8 }}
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
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </View>
  );
};

export default DropdownInput;