// src/screens/DocumentsScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import Aadhar from '../../assets/Aadhar';
import GST from '../../assets/GST';
import PAN from '../../assets/PAN';
import { RootState } from '../../redux/store';
import { authApi } from '../../service/api';
import { Verified, NotVerified } from '../../components/ProfileComponents';
import HeaderComponent from '../../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

type Documents = [string, string, React.ReactNode, string | null];

const DocumentsScreen: React.FC = () => {
  const [documents, setDocuments] = useState<Documents[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(false);
  const { t } = useTranslation();
  const variant = useSelector((state: RootState) => state.user.role);

  const formatSizeFromUrl = async (url: string): Promise<string> => {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentLength = response.headers.get('content-length');
      if (!contentLength) return 'Size not available';
      const mb = parseInt(contentLength, 10) / 1024 / 1024;
      return `${mb.toFixed(2)} MB`;
    } catch (error) {
      console.error('Error fetching file size:', error);
      return 'Error fetching size';
    }
  };

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const response = await authApi.getUserProfile();
      if (!response) return;

      setStatus(response.isKycDone);
      const kyc = response.kyc || {};

      const aadharSize = kyc.aadharcard ? await formatSizeFromUrl(kyc.aadharcard) : 'Not Uploaded';
      const panSize = kyc.pancard ? await formatSizeFromUrl(kyc.pancard) : 'Not Uploaded';
      const gstSize = kyc.gst ? await formatSizeFromUrl(kyc.gst) : 'Not Uploaded';

      const newDocuments: Documents[] = [
        [t('aadhar'), aadharSize, <Aadhar />, kyc.aadharcard || null],
        [t('pan'), panSize, <PAN />, kyc.pancard || null],
        [
          variant === 'user' ? t('goodService') : t('agreement'),
          gstSize,
          <GST />,
          kyc.gst || null,
        ],
      ];

      setDocuments(newDocuments);
    } catch (err) {
      console.error('Error fetching documents:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const openDocument = async (url: string | null) => {
    if (!url) return;
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Error opening file:', error);
    }
  };

  const renderDocuments = (item: Documents, index: number) => (
    <Pressable
      key={index}
      onPress={() => openDocument(item[3])}
      style={styles.documentOptionContainer}
      disabled={!item[3]}
    >
      <View style={styles.documentOptionPhotoContainer}>{item[2]}</View>
      <View style={styles.documentOptionDetailsContainer}>
        <Text style={styles.documentLabel}>{item[0]}</Text>
        <Text style={styles.documentSize}>{item[1]}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView>
      <HeaderComponent title={t('Documents')} />
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.headerText}>{t('Documents')}</Text>
            <View style={styles.headerRow}>
                {status ? <Verified /> : <NotVerified />}
            </View>
          </View>
          {documents.map(renderDocuments)}
        </ScrollView>
      )}
      </SafeAreaView>
    </View>
  );
};

export default DocumentsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    fontSize: 18,
  },
  documentOptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  documentOptionPhotoContainer: {
    width: 60,
    height: 60,
    marginRight: 16,
  },
  documentOptionDetailsContainer: {
    justifyContent: 'center',
  },
  documentLabel: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#000',
  },
  documentSize: {
    fontFamily: 'Noto-Serif-Regular',
    color: '#707371',
    fontSize: 14,
  },
});
