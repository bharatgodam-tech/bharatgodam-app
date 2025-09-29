import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import CheckBox from '../../components/CheckBox';
import CheckButton from '../../components/CheckButton';
import HeaderComponent from '../../components/Header';
import Slider from '../../components/Slider';
import {RootStackParamList} from '../../types/navigationTypes';
import textStyles from '../../components/textStyles';
import {useTranslation} from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setFacilities } from '../../redux/slices/user';
import { RootState } from '../../redux/store';

type FilterProps = NativeStackScreenProps<RootStackParamList, 'Filter'>;

type filters = [string, string[]];
interface warehouselicense {
  'WDRA license': boolean;
  'FSSAI license': boolean;
  'Procurement license': boolean;
  'Storage license': boolean;
}
interface ancillaryservices {
  'Warehouse Management': boolean;
  Finance: boolean;
  'Quality Testing': boolean;
  Fumigation: boolean;
  Monitoring: boolean;
  Insurance: boolean;
}
interface amenties {
  'Pakka room': boolean;
  'Kacha room': boolean;
}
interface bookingoption {
  Full: boolean;
  Partial: boolean;
}
interface warehousestructure {
  RCC: boolean;
  PEB: boolean;
  Hybrid: boolean;
}
interface checkbutton {
  Yes: boolean;
  No: boolean;
}
interface filterTextData {
  'Warehouse license': warehouselicense;
  'Ancillary Services': ancillaryservices;
  Amenties: amenties;
  'Booking Option': bookingoption;
  'Warehouse structure': warehousestructure;
  'Seperate guard room': checkbutton;
  'Brokerage room': checkbutton;
}
interface filterNumericData {
  'Distance from rake point (km)': number[];
  'Distance from APMC point (km)': number[];
}
type AllKeys =
  | keyof warehouselicense
  | keyof ancillaryservices
  | keyof amenties
  | keyof bookingoption
  | keyof warehousestructure
  | keyof checkbutton;

const Filter: React.FC<FilterProps> = ({navigation}) => {
  const [filterTextData, setFilterTextData] = useState<filterTextData>({
    'Warehouse license': {
      'WDRA license': false,
      'FSSAI license': false,
      'Procurement license': false,
      'Storage license': false,
    },
    'Ancillary Services': {
      'Warehouse Management': false,
      Finance: false,
      'Quality Testing': false,
      Fumigation: false,
      Monitoring: false,
      Insurance: false,
    },
    Amenties: {
      'Pakka room': false,
      'Kacha room': false,
    },
    'Booking Option': {
      Full: false,
      Partial: false,
    },
    'Warehouse structure': {
      RCC: false,
      PEB: false,
      Hybrid: false,
    },
    'Seperate guard room': {
      Yes: false,
      No: false,
    },
    'Brokerage room': {
      Yes: false,
      No: false,
    },
  });
    const facilities = useSelector((state: RootState) => state.user.facilities);    
    const Dispatch =useDispatch()
  // min max data should be changed based on the data from client
  const [filterNumericData, setFilterNumericData] = useState<filterNumericData>(
    {
      'Distance from rake point (km)': [0, 10],
      'Distance from APMC point (km)': [0, 10],
    },
  );

  const handleTextFilter = (option: keyof filterTextData, value: AllKeys) => {
    const temp = filterTextData;
    temp[option][value] = !temp[option][value];
    setFilterTextData(temp);
  };
  const handleNumericFilter = (
    option: keyof filterNumericData,
    data: number,
    variant: string,
  ) => {
    const temp = filterNumericData;
    if (variant === 'min') {
      temp[option][0] = data;
    } else {
      temp[option][1] = data;
    }
    setFilterNumericData(temp);
  };
  const filtersWithCheckBox: filters[] = [
    [
      'Warehouse license',
      [
        'WDRA license',
        'FSSAI license',
        'Procurement license',
        'Storage license',
      ],
    ],
  ];
  const filtersWithCheckButton: string[] = [
    'Seperate guard room',
    'Brokerage room',
  ];
  const renderFilterWithCheckBox = (
    filterHeader: string,
    filterContent: string[],
  ) => {
    return (
      <View style={styles.filter}>
        <Text style={styles.filterHeader}>{filterHeader}</Text>
        {filterContent.map((content: string) => {
          return (
            <View style={styles.filterOption}>
              <CheckBox
                onPress={() =>
                  handleTextFilter(
                    filterHeader as keyof filterTextData,
                    content as AllKeys,
                  )
                }
              />
              <Text style={styles.filterOptionText}>{content}</Text>
            </View>
          );
        })}
      </View>
    );
  };
  const renderFilterWithCheckButton = (filterHeader: string) => {
    return (
      <View style={styles.filter}>
        <Text style={styles.filterHeader}>{filterHeader}</Text>
        <View style={styles.filterOptionContainer}>
          {['Yes', 'No'].map((content: string) => {
            return (
              <View style={styles.filterOption}>
                <CheckButton
                  onPress={() =>
                    handleTextFilter(
                      filterHeader as keyof filterTextData,
                      content as AllKeys,
                    )
                  }
                />
                <Text style={styles.filterOptionText}>{content}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };
  // min max data should be changed based on the data from client
  const renderFilterWithSilder = (filterHeader: string) => {
    return (
      <View style={styles.filter}>
        <Text style={styles.filterHeader}>{filterHeader}</Text>
        <Slider
          min={0}
          max={10}
          onChange={handleNumericFilter}
          option={filterHeader}
        />
      </View>
    );
  };
  const {t} = useTranslation();
  const [facilitiesArr, setFacilitiesArr] = useState<string[]>([])
  console.log('[facilitiesArr]', facilitiesArr);

  const filtersWithSilder: string[] = [
    t('Distance from rake point (km)'),
    t('Distance from APMC point (km)'),
  ];

  // write search logic here for now it goes back to the search page
  // facilitiesArr and filterNumericData contains all filter data for query
  const handleSearch = () => {
    console.log('13== [filterNumericData]', filterNumericData);
    console.log('13== [facilitiesArr]', facilitiesArr);
        // console.log('13==',temp);
    Dispatch(setFacilities(facilitiesArr))
    // setFacilitiesArr(facilitiesArr)

    // return
    navigation.goBack();
  };

useEffect(() => {
  if (facilities && facilities.length > 0) {
    setFacilitiesArr(facilities);
  }
}, [facilities]);
  const handleFacilitiesChange = (value: string) => {    
    setFacilitiesArr(prevFacilities => {
      if (prevFacilities.includes(value)) {
        // Remove the value
        return prevFacilities.filter(item => item !== value);
      } else {
        // Add the value
        return [...prevFacilities, value];
      }
    });
  };
  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title={'Filters'} />
      <ScrollView contentContainerStyle={styles.filterContainer}>
        <View style={styles.filter}>
          <Text style={styles.filterHeader}>{t('Facilities')}</Text>

          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Security')}
            defaultValue={facilitiesArr.includes('Security')}
            />
            <Text style={styles.filterOptionText}>24 x 7 {t('security')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Cold storage')}
            defaultValue={facilitiesArr.includes('Cold storage')}
            />
            <Text style={styles.filterOptionText}>{t('Cold_storage')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Dry storage')}
            defaultValue={facilitiesArr.includes('Dry storage')}
            />
            <Text style={styles.filterOptionText}>{t('Dry_storage')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Bank Loan')}
            defaultValue={facilitiesArr.includes('Bank Loan')}
            />
            <Text style={styles.filterOptionText}>{t('Bank_loan')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('license')}
            defaultValue={facilitiesArr.includes('license')}
            />
            <Text style={styles.filterOptionText}>{t('license')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Logistics')}
            defaultValue={facilitiesArr.includes('Logistics')}
            />
            <Text style={styles.filterOptionText}>{t('Logistics')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Climate control')}
            defaultValue={facilitiesArr.includes('Climate control')}
            />
            <Text style={styles.filterOptionText}>{t('Climate_control')}</Text>
          </View>
          <View style={styles.filterOption}>
            <CheckBox  onPress={() => handleFacilitiesChange('Fire safety')}
            defaultValue={facilitiesArr.includes('Fire safety')}
            />
            <Text style={styles.filterOptionText}>{t('Fire_safety')}</Text>
          </View>
        </View>
        {/* {filtersWithCheckBox
          .slice(0, 4)
          .filter(i => i !== undefined)
          .map(item => renderFilterWithCheckBox(item[0], item[1]))} */}

        {/* {filtersWithCheckButton.map(item => renderFilterWithCheckButton(item))}

        {renderFilterWithCheckBox(
          filtersWithCheckBox[0][0],
          filtersWithCheckBox[0][1],
        )} */}
        {filtersWithSilder.map(item => renderFilterWithSilder(item))}
        <TouchableOpacity style={styles.filterButton} onPress={handleSearch}>
          <Text style={styles.filterButtonText}>{t('View Warehouses')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Filter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f6',
  },
  filterContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  filter: {
    backgroundColor: 'white',
    width: '90%',
    justifyContent: 'center',
    borderRadius: 10,
    padding: '3.5%',
    marginBottom: '3%',
  },
  filterHeader: {
    color: 'black',
    fontFamily: 'Poppins-Regular',
    marginBottom: '1.2%',
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '1.7%',
    flex: 1,
  },
  filterOptionText: {
    color: 'black',
    fontFamily: 'NotoSerif-Regular',
    marginLeft: '2%',
  },
  filterOptionSilderText: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: '2%',
  },
  filterOptionContainer: {
    flexDirection: 'row',
  },
  filterInput: {
    width: '90%',
    aspectRatio: 2.5,
    borderWidth: 1,
    borderColor: '#939CA3',
    borderRadius: 8,
    color: 'black',
    fontFamily: 'NotoSerif-Regular',
    paddingLeft: '8%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButton: {
    width: '80%',
    aspectRatio: 5,
    borderRadius: 10,
    backgroundColor: '#0C447D',
    marginTop: '1.5%',
    marginBottom: '4%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterButtonText: {
    color: 'white',
    fontFamily: 'Poppins-Regular',
  },
});
