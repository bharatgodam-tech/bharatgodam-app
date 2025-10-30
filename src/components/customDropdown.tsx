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
  topp?: string | number;
  leftt?: string | number;
  placeholder: string;
  scrollViewStyle?: StyleProp<ViewStyle>;
  onpress?: () => void;
  icon?: ReactNode;
  width?: string | number;
  height?: string | number;
  checkbox?: boolean;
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
  topp,
  leftt,
  height = 60,
  checkbox = false,
  loading = false,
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

  const handleCheckboxPress = (item: string) => {
    if (selectedValues.includes(item)) {
      setSelectedValue(selectedValues.filter((value) => value !== item));
    } else {
      setSelectedValue([...selectedValues, item]);
    }
  };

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
          transparent={true}
          animationType="fade"
          visible={isClicked}
          onRequestClose={handleClose}
        >
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={{ flex: 1,  }}> 
            {/* backgroundColor: 'rgba(0,0,0,0.2)' */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={[
                  sharedScrollViewStyle,
                  scrollViewStyle,
                  {
                    position: 'absolute',
                    top: dropdownPosition.y + dropdownPosition.height - 50, // Reduced by 5 pixels
                    left: leftt ?? dropdownPosition.x,
                    width: dropdownPosition.width,
                    zIndex: 1002,
                  },
                ]}
              >
                {loading ? (
                  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 100 }}>
                    <ActivityIndicator size="large" color="#0C447D" />
                  </View>
                ) : (
                  items?.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={{
                        width: '100%',
                        borderRadius: 8,
                        height: 50,
                        justifyContent: 'flex-start',
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingLeft: 38,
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