import { StyleSheet, Text, View, ScrollView, Dimensions } from 'react-native';
import React from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Dropdown from '../assets/Dropdown';
import { useNavigation, NavigationProp } from '@react-navigation/native';

const width = Dimensions.get('window').width;

interface TableProps {
  height: number;
  heading: string[];
  data: (React.ReactNode | string | boolean | undefined)[][] | undefined;
  commodity?: number;
  weight?: number;
  action?: boolean;
  expiry?: number;
  grading?: number;
  componentIndexes?: number[];
}

export default function Table(props: TableProps) {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const { data = [], heading, componentIndexes = [] } = props;

  // Calculate height and proportion based on data length
  const tableHeight =
    data.length === 0
      ? props.height * 0.1
      : props.height * ((data.length + 1) * 0.1);
  const proportion = data.length === 0 ? 100 : 100 / (data.length + 1);

  const handleAction = (rowData: (React.ReactNode | string | boolean | undefined)[]) => {
    navigation.navigate('Action', { data: rowData });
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
              style={[
                index === 7 && props.action ? styles.heading2 : styles.heading1,
                { fontWeight: 'bold' },
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>
      {Array.isArray(data) &&
        data.map((row, rowIndex) => (
          <View
            key={`row-${rowIndex}`}
            style={[styles.rowContainer, { height: `${proportion}%` }]}
          >
            {Array.isArray(row) &&
              row.map((cell, cellIndex) => {
                if (cellIndex === row.length - 1) return null;
                return (
                  <View key={`cell-${rowIndex}-${cellIndex}`} style={styles.row}>
                    {React.isValidElement(cell) || componentIndexes.includes(cellIndex) ? (
                      React.isValidElement(cell) ? (
                        cell
                      ) : null
                    ) : cellIndex === 7 && props.action ? (
                      <TouchableOpacity
                        style={
                          cell === 'Accepted'
                            ? styles.accept
                            : cell === 'Rejected'
                            ? styles.reject
                            : styles.action
                        }
                        onPress={() => handleAction(row)}
                        disabled={cell !== 'Action'}
                      >
                        <Text style={cell === 'Action' ? styles.text2 : styles.text3}>
                          {cell}
                        </Text>
                        {cell === 'Action' && <Dropdown color={'white'} />}
                      </TouchableOpacity>
                    ) : cellIndex === props.commodity ? (
                      <View style={styles.commodity}>
                        <Text style={styles.commodityText}>{cell}</Text>
                      </View>
                    ) : cellIndex === props.expiry ? (
                      <View style={styles.expiry}>
                        <Text style={styles.expiryText}>{cell}</Text>
                      </View>
                    ) : cellIndex === props.grading ? (
                      <View style={styles.grading}>
                        <Text style={styles.gradingText}>{cell}</Text>
                      </View>
                    ) : (
                      <Text
                        style={
                          cellIndex === props.weight
                            ? styles.weight
                            : styles.text1
                        }
                      >
                        {cell}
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
    backgroundColor: '#FFE4F2',
    padding: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commodityText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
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
    backgroundColor: '#FFE3AC',
    padding: 4,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expiryText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
  grading: {
    backgroundColor: '#C8FFF5',
    padding: 4,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradingText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
});
