import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import Video from 'react-native-video';
import Cross from '../../assets/Cross';

// Define the props type
interface VideoStreamModalProps {
  visible: boolean;
  onClose: () => void;
  streamUrl: string;
}

const VideoStreamModal: React.FC<VideoStreamModalProps> = ({
  visible,
  onClose,
  streamUrl,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <Video
          source={{uri: streamUrl}}
          style={styles.video}
          controls
          resizeMode="contain"
        />
        <TouchableOpacity
          style={[styles.closeButton, { top: 60 }]} // Move down from the notch
          onPress={onClose}
        >
          <Cross color={'white'} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: 300,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
});

export default VideoStreamModal;
