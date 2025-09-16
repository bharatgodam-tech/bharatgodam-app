import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import { Platform, Alert } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import Share from 'react-native-share';


async function requestStoragePermission() {
   if (Platform.OS === 'android') {
      // const result = await check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);

      // if (result === RESULTS.GRANTED) return true;

      // const requestResult = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
      // return requestResult === RESULTS.GRANTED;
      return true
   }

   return true; // iOS doesn't need write permission for this case
}

// export async function downloadPDF(file, fileName) {
//    const hasPermission = await requestStoragePermission();
//    if (!hasPermission) {
//       Alert.alert('Permission Denied', 'Storage permission is required to save the PDF.');
//       return;
//    }
//    try {
//       const destinationPath =
//          Platform.OS === 'android'
//             ? `${RNFS.DownloadDirectoryPath}/${fileName}.pdf`
//             : `${RNFS.DocumentDirectoryPath}/${fileName}.pdf`;

//       await RNFS.moveFile(file.filePath, destinationPath);

//       Alert.alert('Success', `PDF saved to:\n${destinationPath}`);
//       console.log('PDF saved to:', destinationPath);
//    } catch (error) {
//       console.error('PDF saving failed:', error);
//       Alert.alert('Error', 'Failed to generate or save the PDF.');
//    }
// }

export async function downloadPDF(file, fileName) {
  try {
    const destinationPath =
      Platform.OS === 'android'
        ? `${RNFS.DownloadDirectoryPath}/${fileName}.pdf`
        : `${RNFS.DocumentDirectoryPath}/${fileName}.pdf`;

    // Move file into app directory first
    
    if (Platform.OS === 'android') {
       await RNFS.moveFile(file.filePath, destinationPath);
      Alert.alert('Success', `PDF saved to:\n${destinationPath}`);
      console.log('PDF saved to:', destinationPath);
      } else {
      // iOS → trigger Share sheet so user can "Save to Files"
      await Share.open({
        url: `file://${destinationPath}`,
        type: 'application/pdf',
        filename: fileName,
        saveToFiles: true,
      });
    }
  } catch (error) {
    console.error('PDF saving failed:', error);
    Alert.alert('Error', 'Failed to generate or save the PDF.');
  }
}
