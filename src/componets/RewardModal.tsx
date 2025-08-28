import { View, Modal, Text, StyleSheet, Platform } from "react-native"
import { useEffect, useState } from "react"
import { getTrackingPermissionsAsync } from "expo-tracking-transparency"

import CommonButton from './CommonButton'
import UniversalBannerAd from '../components/UniversalBannerAd'

interface Props {
  showModal: boolean
  setShowModal: (show: boolean) => void
  point: number
  date?: string
}

const RewardModal = (props: Props): React.JSX.Element => {
  const { showModal, setShowModal, point, date } = props
  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType='fade'
      onRequestClose={() => setShowModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalInner}>
          <View style={styles.textContainer}>
            <Text style={styles.text} allowFontScaling={false}>
              {date ? `${date}の歩数${'\n'}${point}ポイントGET!` : `${point}ポイントGET!`}
            </Text>
          </View>
          <View style={styles.adContainer}>
            <UniversalBannerAd 
              size='MEDIUM_RECTANGLE'
              onAdLoaded={() => console.log('Banner ad loaded')}
              onAdFailedToLoad={(error) => console.error('Banner ad failed to load:', error)}
            />
          </View>
          <View>
            <CommonButton
              label='close'
              style={{
                width: 104,
                height: 40,
                borderRadius: 24,
                borderColor: '#999',
                borderWidth: 1,
                backgroundColor: '#fff'
              }}
              textStyle={{ color: '#555', fontSize: 16 }}
              onPress={() => setShowModal(false)}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalInner: {
    width: '75%',
    height: 400,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  textContainer: {
    alignItems: 'center'
  },
  text: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  adContainer: {
    width: '100%',
    height: 216,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40
  }
})

export default RewardModal
