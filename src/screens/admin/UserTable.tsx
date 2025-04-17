import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
  Image,
  SafeAreaView,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import Sort from '../../assets/Sort';
import Searching from '../../assets/Searching';
import { ScrollView } from 'react-native-gesture-handler';
import NavBar from '../../components/NavBar';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import { convertDate } from '../../utils/date';
import { Booking, authApi, getallusers, verifyKYC, updateUserStatus } from '../../service/api';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { ActivityIndicator } from 'react-native-paper';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import Dropdown_btn from '../../components/Dropdown_btn';
import Toast from 'react-native-toast-message';
import { Linking } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DocumentPicker, { DocumentPickerResponse } from 'react-native-document-picker';
import { FileType, UploadUserData } from '../../service/fileupload';
import { ImageBackground } from 'react-native';
import { useTranslation } from 'react-i18next';

const height = Dimensions.get('window').height;

const User_table = ({ route }) => {
  const { t, i18n } = useTranslation();
  //const { variant } = route.params;
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<FileType | null>(null);

  const [selectedOptionActive, setSelectedOptionActive] = useState(true);
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  let heading = [
    'Profilephoto',
    'Name',
    'Role',
    'Aadhaar',
    'GST',
    'PAN',
    'Verify',
    'Active',
  ];
  // if (variant === 'accepted') {
  //   heading.pop();
  //   heading = ['Booking ID', ...heading];
  // }

  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here


  const handleSelect = async (option: string, userId: string) => {
    if (option === 'Verify') {
      try {
        const res = await verifyKYC(userId);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'KYC verified successfully',
        })
        getData();
      } catch (error: any) {
        Toast.show({
          type: 'error',
          text1: 'Oops!',
          text2: error.response.data.error || 'An error occurred while verifying KYC',
        })
      }
    } else {
      console.log(option);
      console.log(userId);
    }
  }

  const openFile = async (fileUrl) => {
    console.log(fileUrl)

    try {
      // Open the file using the default browser or app
      await Linking.openURL(fileUrl);
    } catch (error) {
      console.error('Error opening file:', error);
    }
  };

  const handlePress = async (url: string) => {
    console.log(url);

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log('Could not open URL');

      }
    } catch (error) {
      console.error('An error occurred while trying to open the URL:', error);
    }
  };

  const pickDocument = async (): Promise<void> => {
    try {
      // const res: DocumentPickerResponse[] = await DocumentPicker.pick({
      //   type: [DocumentPicker.types.csv, DocumentPicker.types.pdf],
      // });
      const res: DocumentPickerResponse[] = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles], // Allow all file types
      });

      if (res.length > 0) {
        const file = res[0];
        console.log("File selected:", file);

        setFile(file);
        setFileUri(file.uri);
        setFileName(file.name);
      }
    } catch (err: unknown) {
      if (DocumentPicker.isCancel(err)) {
        console.log("User canceled the picker");
      } else {
        console.error("DocumentPicker Error: ", err instanceof Error ? err.message : err);
      }
    }
  };


  const truncateFileName = (name: string | null): string => {
    if (!name) return '';
    return name.length > 10 ? `${name.substring(0, 10)}...` : name;
  };

  const removeDocument = () => {
    setFileUri(null);
    setFileName(null);
  };

  const uploadDocument = async () => {
    if (!file) {
      console.log("No file selected!");
      return;
    }

    console.log("Uploading file:", file);

    try {
      const res = await UploadUserData(file);
      console.log("Upload response:", res);

      setFileUri(null);
      setFileName(null);
    } catch (error) {
      console.error("Upload failed:", error);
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
  // const renderDropdownOptions = (option: string) => {
  //   return (
  //     <TouchableOpacity
  //       style={styles.dropDownOptions}
  //       onPress={() => handleSort(option)}>
  //       <Text style={styles.dropDownText}>{option}</Text>
  //     </TouchableOpacity>
  //   );
  // };




  const getData = async () => {
    try {
      setLoading(true);
      let temp = await getallusers();

      // Filter users based on their role and KYC status
      temp = temp.filter((item) => item.role !== 'admin' && item.kyc);

      const handleActiveStatusChange = async (selectedOption: string, userId: string) => {

        const isActive = selectedOption === 'Active';
        // console.log(isActive)

        // Update the `temp` array directly
        // const updatedTemp = temp.map(item => {
        //   if (item._id === userId) {
        //     return { ...item, isActive };
        //   }
        //   return item;
        // });

        // Call the API to update user status
        try {
          await updateUserStatus(userId, selectedOption); // No need to pass token, as per your request
          getData();
          // console.log(`User ${userId} status updated to ${selectedOption}`);
        } catch (error) {
          console.error("Error updating user status:", error);
        }

        // Rebuild the `tempy` array after updating the status
        // const tempy = updatedTemp.map(item => {
        //   return [
        //     <Image
        //       source={{ uri: item.profilePicture || '' }}
        //       style={{ width: 40, height: 40, borderRadius: 99, backgroundColor: '#00000033' }}
        //     />,
        //     item.firstName,
        //     item.role,
        //     <TouchableOpacity
        //       style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }}
        //       onPress={async () => await handlePress(item.kyc.aadharcard)}
        //     />,
        //     <TouchableOpacity style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }} />,
        //     <TouchableOpacity
        //       style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }}
        //       onPress={async () => await handlePress(item.kyc.pancard)}
        //     />,
        //     <Dropdown_btn
        //       onSelect={(selectedOption) => {
        //         handleSelect(selectedOption, item._id);
        //       }}
        //       options={['Verify', 'Reject']}
        //       title={item.isKycDone ? 'verified' : 'rejected'}
        //       bgcolor={item.isKycDone ? 'green' : 'rgba(255, 32, 32, 1)'}
        //     />,
        //     <Dropdown_btn
        //       onSelect={(selectedOption) => handleActiveStatusChange(selectedOption, item._id)}
        //       options={['Active', 'Inactive']}
        //       title={item.isActive ? 'Active' : 'Inactive'}
        //     />,
        //     item._id,
        //   ];
        // });

        // // Update the states to trigger a UI update
        // const max = tempy.length >= 10 ? 10 : tempy.length;
        // const condition = tempy.length >= 10;
        // setFront(condition);
        // setMax(max);
        // setMin(0);
        // setStaticData(tempy);
        // setData(tempy.slice(0, max));
        // setReload(false);
      };

      console.log('temp', temp)

      const tempy = temp.map(item => {
        console.log('item', item)
        return [
          <Image
            source={{ uri: item.profilePicture || '' }}
            style={{ width: 40, height: 40, borderRadius: 99, backgroundColor: '#00000033' }}
          />,
          item.firstName,
          item.role,
          <TouchableOpacity
            style={{ width: 40, height: 40, backgroundColor: '#D9D9D9', }}
            onPress={async () => await openFile(item.kyc.aadharcard)}
          >
            <ImageBackground
              source={require('../../assets/images/aadhar.png')}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
            />
          </TouchableOpacity>,
          <TouchableOpacity
            style={{ width: 40, height: 40, backgroundColor: '#D9D9D9', }}
            onPress={async () => await openFile(item.kyc.gst)}
          >
            <ImageBackground
              source={require('../../assets/images/gst.png')}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
            />
          </TouchableOpacity>,
          <TouchableOpacity
            style={{ width: 40, height: 40, backgroundColor: '#D9D9D9', }}
            onPress={async () => await openFile(item.kyc.pancard)}
          >
            <ImageBackground
              source={require('../../assets/images/pancard.png')}
              style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
            />
          </TouchableOpacity>,
          <Dropdown_btn
            onSelect={(selectedOption) => {
              handleSelect(selectedOption, item._id);
            }}
            options={['Verify', 'Reject']}
            title={item.isKycDone ? 'verified' : 'rejected'}
            bgcolor={item.isKycDone ? 'green' : 'rgba(255, 32, 32, 1)'}
          />,
          <Dropdown_btn
            onSelect={(selectedOption) => handleActiveStatusChange(selectedOption, item._id)}
            options={['Active', 'Inactive']}
            title={item.isActive ? 'Active' : 'Inactive'}
          />,
          item._id,
        ];
      });

      // Update the states for front pagination and the actual data
      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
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
  }, [route.params]);


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ alignItems: 'center' }}>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={styles.rowContainer}>
          <Text style={styles.heading}>{t('Admin Panel')}</Text>
          <TouchableOpacity style={styles.sortContainer} onPress={() => pickDocument()}>
            <Text style={[textStyles.headingH6_5, { color: 'white' }]}>{t('Upload Data')}</Text>
          </TouchableOpacity>
        </View>
        {fileUri && fileName && (
          <View style={styles.fileContainer}>
            <Icon name="insert-drive-file" size={30} color="#000" />
            <View style={styles.fileInfo}>
              <Text style={styles.fileName}>{truncateFileName(fileName)}</Text>
              {/* <Text style={styles.fileUri}>{fileUri}</Text> */}
            </View>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              <TouchableOpacity onPress={removeDocument} style={styles.removeButton}>
                <Icon name="delete" size={24} color="#FF6347" />
              </TouchableOpacity>
              <TouchableOpacity onPress={uploadDocument} style={styles.removeButton}>
                <Icon name="upload" size={24} color="#FF6347" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        <View style={styles.userKycContainer}>
          <Text style={textStyles.headingH6_5}>{t('User KYC Details')}</Text>
        </View>
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={heading}
          data={data}
          componentIndexes={[0, 3, 4, 5, 6, 7]}
        //action={true}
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
            {t('Showing')} {min + 1} {t('to')} {max} {t('of')} {Staticdata.length}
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
        <Modal visible={menu} transparent={true}>
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification
            exitCallBack={handleNotification}
          //Notification={[]}
          />
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default User_table;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  heading: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    marginBottom: 14
  },
  userKycContainer: {
    width: '90%',
    marginTop: 10,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    //width: '40%',
    height: '100%',
    //borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  sortContainer: {
    width: '40%',
    height: 40,
    borderWidth: 1,
    borderColor: '#707371',
    backgroundColor: 'rgba(12, 68, 125, 1)',
    borderRadius: 8,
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
    width: 40,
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
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    width: '100%',
    justifyContent: 'space-between',
  },
  fileInfo: {
    marginLeft: 10,
    flexShrink: 1,
  },
  fileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  fileUri: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
});