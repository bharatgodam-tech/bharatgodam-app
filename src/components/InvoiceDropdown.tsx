import React, {useEffect, useRef, useState} from 'react';
import { useTranslation } from 'react-i18next';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface InvoiceDropdownProps {
  onSelect: (selectedOption: string) => void;
}

const width = Dimensions.get('window').width;

const InvoiceDropdown: React.FC<InvoiceDropdownProps> = ({onSelect}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonLayout, setButtonLayout] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const buttonRef = useRef<TouchableOpacity>(null);

  const options = ['Generate Bill', 'Generate Invoice', 'Download Invoice'];

  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.measure((fx, fy, width, height, px, py) => {
        setButtonLayout({x: px, y: py, width, height});
      });
    }
  }, [isOpen]);

  const handleSelect = (option: string) => {
    setIsOpen(false);
    onSelect(option);
  };

  const {t} = useTranslation(); 

  return (
    <View style={{position: 'relative'}}>
      <TouchableOpacity
        ref={buttonRef}
        style={styles.dropdownButton}
        onPress={() => setIsOpen(!isOpen)} // Toggle dropdown
      >
        <Text style={styles.text}>{t('Actions')}</Text>
      </TouchableOpacity>

      {/* Show dropdown if open */}
      {buttonLayout && (
        <Modal
          transparent={true}
          animationType="fade"
          visible={isOpen}
          onRequestClose={() => setIsOpen(false)}>
          <TouchableOpacity
            onPress={() => {
              setIsOpen(false);
            }}
            style={styles.overlay}>
            <View
              style={[
                styles.dropdown,
                {
                  top: buttonLayout.y + buttonLayout.height,
                  left: buttonLayout.x,
                },
              ]}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelect(option)}
                  style={styles.dropdownItem}>
                  <Text style={styles.dropdownText}>{t(option)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

export default InvoiceDropdown;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  dropdownButton: {
    width: width * 0.25,
    height: 50,
    backgroundColor: '#0C447D',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    zIndex: 2, // Ensure this button is above the dropdown
  },
  text: {
    color: 'white',
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
  },
  dropdown: {
    width: width * 0.25,
    backgroundColor: 'white',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    position: 'absolute',
  },
  dropdownItem: {
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    minHeight: 50,
    justifyContent: 'center',
    paddingHorizontal: 10, // Added padding for better touch area
  },
  dropdownText: {
    color: '#333',
    fontSize: 16,
  },
});
