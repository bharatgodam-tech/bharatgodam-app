import {
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderComponent from '../../components/Header';
import Searching from '../../assets/Searching';
import {getLoanRequests} from '../../service/api';
import Dropdown_btn from '../../components/Dropdown_btn';
import CustomModal from '../../components/LoadingModal';
import Table from '../../components/Admin_Table';
import Prev from '../../assets/Prev';
import Next from '../../assets/Next';

const height = Dimensions.get('window').height;

const LoanRequestsTabel = () => {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(true);
    

  const fetchLoanRequests = async () => {
    try {
      const response = await getLoanRequests();
      console.log(
        '🚀 ~ fetchLoanRequests:',
        JSON.stringify(response.data, null, 2),
      );
      setData(response.data);
    } catch (error) {
      console.log('🚀 ~ fetchLoanRequests ~ error:', error);
    }
  };

  const handleNext = () => {
    if (max + 10 > Staticdata.length) {
      if (max + 1 <= Staticdata.length) {
        setMin(max);
        setMax(max + (Staticdata.length % 10));
        setFront(false);
        setBack(true);
        setData(Staticdata.slice(max, max + (Staticdata.length % 10)));
        return;
      }
      return;
    }
    if (max + 10 === Staticdata.length) {
      setMin(max);
      setMax(max + 10);
      setFront(false);
      setBack(true);
      setData(Staticdata.slice(max, max + 10));
      return;
    }
    setMin(max);
    setMax(max + 10);
    setBack(true);
    setFront(true);
    setData(Staticdata.slice(max, max + 10));
  };
  const handlePrev = () => {


    if (max % 10 > 1) {
      setMax(max - (max % 10));
      setMin(min - 10);
      setData(Staticdata.slice(min - 10, max - (max % 10)));
      setBack(true);
      setFront(true);
      return;
    }
    if (min - 10 === 0) {
      setMax(max - 10);
      setMin(min - 10);
      setData(Staticdata.slice(min - 10, max - 10));
      setBack(false);
      setFront(true);
      return;
    }

    setMax(max - 10);
    setMin(min - 10);
    setData(Staticdata.slice(min - 10, max - 10));
  };

  const handleSearch = () => {
    if (!search || search === '') {
      setData(Staticdata.slice(min, max));
      return;
    }
    const filteredData = Staticdata.filter(item =>
      item.some(val =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );
    setData(filteredData.slice(min, max));
  };

  const headings = [
    'Name',
    'Warehouse Name',
    'Warehouse ID',
    'Commodity',
    'Start Date',
    'End Date',
    'Total Weight',
    'No of Bags',
    'Bag Size',
    'Loan Amount',
    'status',
  ]

  const getData = async () => {
    try {
      setLoading(true);
      let temp = await getLoanRequests();
      const tempy = [];
      for (const item of temp.data) {
        const data = [
          item.Name,
          item.warehouseName,
          item.warehouseId,
          item.commodity,
          formatDate(item.startDate),
          formatDate(item.endDate),
          item.totalWeight,
          item.noOfBags,
          item.bagSize,
          '₹' + item.loanAmount.toLocaleString(),
          <Dropdown_btn onSelect={(selectedOption) => {
            console.log(selectedOption, item._id);
          }} options={['Verify', 'Reject']} title={item.status.isLoanApproved
            ? 'Accepted'
            : item.status.isLoanRejected
            ? 'Rejected'
            : 'Pending'} bgcolor={item.status.isLoanApproved ? 'green' : item.status.isLoanRejected?'rgba(255, 32, 32, 1)':'#0C447D'} dropdown={false}/>,
          item._id,
        ];
        tempy.push(data);
      }
      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0)
      setStaticData(tempy);
      setData(tempy.slice(0, max));
      setReload(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const formatDate = (dateNumber: number) => {
    const dateString = dateNumber.toString();
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    return `${day}-${month}-${year}`;
  };
  // const renderItem = ({item}: {item: any}) => (
  //   <View style={styles.row}>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.Name}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.warehouseName}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.warehouseId}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <View style={styles.commotityContainer}>
  //         <Text style={styles.cell}>{item.commodity}</Text>
  //       </View>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{formatDate(item.startDate)}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{formatDate(item.endDate)}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.totalWeight} MT</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.noOfBags}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>{item.bagSize}</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.cell}>₹ {item.loanAmount.toLocaleString()}</Text>
  //     </View>
  //     <View
  //       style={[
  //         styles.statusBadge,
  //         item.status.isLoanApproved ? styles.accepted : styles.rejected,
  //       ]}>
  //       <Text style={styles.statusText}>
  //         {item.status.isLoanApproved
  //           ? 'Accepted'
  //           : item.status.isLoanRejected
  //           ? 'Rejected'
  //           : 'Pending'}
  //       </Text>
  //     </View>
  //   </View>
  // );

  // const renderHeader = () => (
  //   <View style={[styles.row, styles.headerRow]}>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Name</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Warehouse name</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Warehouse ID</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Commodity</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Start date</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>End date</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Total weight</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>No. of bags</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Bag size</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Loan amount</Text>
  //     </View>
  //     <View style={styles.cellContainer}>
  //       <Text style={styles.headerCell}>Status</Text>
  //     </View>
  //   </View>
  // );
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Loan request" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center'}}>
        <View style={styles.filterContainer}>
          <View style={styles.searchContainer}>
            <Searching />
            <TextInput
              style={styles.search}
              placeholder="Search"
              placeholderTextColor={'#707371'}
              onChangeText={text => setSearch(text)}
              onSubmitEditing={handleSearch}
            />
          </View>
        </View>
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={headings}
          data={data}
          commodity={3}
        />

        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[
              {
                backgroundColor: back ? '#0C447D' : '#E0E1E1',
              },
              styles.navButton,
            ]}
            disabled={!back}
            onPress={handlePrev}>
            <Prev color={back && 'white'} />
          </TouchableOpacity>
          <Text style={styles.navText}>
            Showing {min + 1} to {max} of {Staticdata.length}
          </Text>
          <TouchableOpacity
            style={[
              {
                backgroundColor: front ? '#0C447D' : '#E0E1E1',
              },
              styles.navButton,
            ]}
            disabled={!front}
            onPress={handleNext}>
            <Next color={!front && '#C1C4C2'} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoanRequestsTabel;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    //paddingLeft: 18,
  },
  cellContainer: {
    width: 110,
    height: 60,
    justifyContent: 'center',
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    width: '40%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  search: {
    width: '70%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    color: '#707371',
  },
  sortby: {
    width: '30%',
    height: '100%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  navigationContainer: {
    width: '90%',
    height: height * 0.15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    width: '10%',
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    flexGrow: 1,
    textAlign: 'center',
    color: 'black',
  },
  lstContainer: {
    margin: 10,
  },
  row: {
    flexDirection: 'row',
    // borderBottomWidth: 1,
    // borderColor: '#ccc',
    paddingVertical: 10,
  },
  headerRow: {
    backgroundColor: '#F7F7F7',
  },
  cell: {
    paddingHorizontal: 10,
    // textAlign: 'center',
    minWidth: 100,
    justifyContent: 'center',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 21,
  },
  headerCell: {
    paddingHorizontal: 10,
    minWidth: 100,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accepted: {
    backgroundColor: '#28a745',
    paddingHorizontal: 10,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  rejected: {
    backgroundColor: '#FF5858',
    paddingHorizontal: 12,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  statusText: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  commotityContainer: {
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE4F2',
    paddingHorizontal: 10,
  },
});

// Email: yanisem956@heweek.com
// Password: BharatGodam@123