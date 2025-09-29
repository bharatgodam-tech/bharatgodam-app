import {NavigationProp, useNavigation} from '@react-navigation/native';
import React from 'react';
import {Dimensions, ScrollView, StyleSheet, Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Dropdown from '../assets/Dropdown';
import { useTranslation } from 'react-i18next';

const width = Dimensions.get('window').width;

interface TableProps {
  height: number;
  heading: string[];
  data: (React.ReactNode | string | boolean | undefined)[][];
  commodity?: number;
  weight?: number;
  action?: boolean;
  expiry?: number;
  grading?: number;
  componentIndexes?: number[]; // Add a prop for indexes that contain components
}

export default function Table(props: TableProps) {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const {data, heading, componentIndexes = []} = props;
  const { t, i18n } = useTranslation();

  // Calculate height and proportion based on data length
  const tableHeight =
    data.length === 0
      ? props.height * 0.1
      : props.height * ((data.length + 1) * 0.1);
  const proportion = data.length === 0 ? 100 : 100 / (data.length + 1);

  const handleAction = (
    rowData: (React.ReactNode | string | boolean | undefined)[],
  ) => {
    navigation.navigate('Action', {data: rowData});
  };

  return (
    <ScrollView
      style={[styles.container, {height: tableHeight}]}
      contentContainerStyle={{flexDirection: 'column'}}
      horizontal={true}
      showsVerticalScrollIndicator={true}>
      {/* Render heading row */}
      <View style={[styles.headingContainer, {height: `${proportion}%`}]}>
        {heading.map((item, index) => (
          <View key={`heading-${index}`} style={styles.heading}>
            <Text
              style={
                index === 7 && props.action ? styles.heading2 : styles.heading1
              }>
              {t(item)}
            </Text>
          </View>
        ))}
      </View>

      {/* Render data rows */}
      {/* {console.log(JSON.stringify())} */}
      {data.map((row, rowIndex) => (
        <View
          key={`row-${rowIndex}`}
          style={[styles.rowContainer, {height: `${proportion}%`}]}>
          {row.map((cell, cellIndex) => {
            // Skip the last item in the row if needed
            if (cellIndex === row.length - 1) return null;

            return (
              <View key={`cell-${rowIndex}-${cellIndex}`} style={styles.row}>
                {/* Render React component if cell is an element or matches a component index */}
                {React.isValidElement(cell) ||
                componentIndexes.includes(cellIndex) ? (
                  React.isValidElement(cell) ? (
                    cell
                  ) : null
                ) : // Render action button if index matches the action column
                cellIndex === 7 && props.action ? (
                  <TouchableOpacity
                    style={
                      cell === 'Accepted'
                        ? styles.accept
                        : cell === 'Rejected'
                        ? styles.reject
                        : styles.action
                    }
                    onPress={() => handleAction(row)}
                    disabled={cell !== 'Action'}>
                    <Text
                      style={cell === 'Action' ? styles.text2 : styles.text3}>
                      {cell}
                    </Text>
                    {cell === 'Action' && <Dropdown color={'white'} />}
                  </TouchableOpacity>
                ) : (
                  // Render normal text cell
                  <Text
                    style={
                      cellIndex === props.commodity
                        ? styles.commodity
                        : cellIndex === props.weight
                        ? styles.weight
                        : cellIndex === props.expiry
                        ? styles.expiry
                        : cellIndex === props.grading
                        ? styles.grading
                        : styles.text1
                    }>
                    {cellIndex === props.commodity ? t(String(cell || '')) : cell}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '95%',
    alignSelf: 'flex-end',
  },
  headingContainer: {
    backgroundColor: '#F7F7F7',
    flexDirection: 'row',
  },
  heading: {
    width: width * 0.33,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight:'800'
  },
  heading1: {
    fontFamily: 'Poppins-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
  heading2: {
    fontFamily: 'Poppins-Regular',
    color: '#0C447D',
    fontSize: 14,
    textAlign: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    borderLeftWidth: 1,
    borderColor: '#E0E1E1',
  },
  row: {
    width: width * 0.33,
    height: '100%',
    borderBottomWidth: 1,
    borderColor: '#E0E1E1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text1: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
  commodity: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 15,
    textAlign: 'center',
    backgroundColor: '#FFE4F2',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginVertical: 2,
    marginHorizontal: 2,
    overflow: 'hidden',
  },
  weight: {
    fontFamily: 'NotoSerif-Regular',
    color: '#0038FF',
    fontSize: 14,
    textAlign: 'center',
  },
  text2: {
    color: 'white',
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    marginRight: '5%',
  },
  text3: {
    color: 'white',
    fontFamily: 'Poppins-Regular',
    fontSize: 16.5,
  },
  action: {
    width: width * 0.25,
    height: '60%',
    backgroundColor: '#0C447D',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
  },
  accept: {
    width: width * 0.25,
    height: '60%',
    backgroundColor: '#00A241',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  reject: {
    width: width * 0.25,
    height: '60%',
    backgroundColor: '#FF5858',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  expiry: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: '#FFE3AC',
    padding: 4,
    borderRadius: 10,
  },
  grading: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: '#C8FFF5',
    padding: 4,
    borderRadius: 6,
  },
});
