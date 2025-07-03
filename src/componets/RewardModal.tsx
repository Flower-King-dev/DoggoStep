import { View, Modal, Text, StyleSheet, LayoutChangeEvent, Platform, ActivityIndicator } from "react-native"
import { BannerAd, TestIds } from "react-native-google-mobile-ads"
import { useEffect, useState } from "react"
import { getTrackingPermissionsAsync } from "expo-tracking-transparency"

import CommonButton from './CommonButton'

interface Props {
  showModal: boolean
  setShowModal: (show: boolean) => void
  point: number
  date?: string
}

const adUnitId = __DEV__ ? TestIds.BANNER : Platform.OS === 'ios'
  ? 'ca-app-pub-3277177834083128/1598695079' // iOSのバナー広告ユニットID
  : 'ca-app-pub-3277177834083128/6341969456' // Androidのバナー広告ユニットID

const RewardModal = (props: Props): React.JSX.Element => {
  const { showModal, setShowModal, point, date } = props
  const [trackingStatus, setTrackingStatus] = useState<{status: string}>({ status: 'unavailable' })
  const [adSize, setAdSize] =
    useState<{width: number, height: number}>({width: 320, height: 100})
  const [adReady, setAdReady] = useState(false)

  const onAdContainerLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout
    setAdSize({ width, height })
  }
  useEffect(() => {
    const fetchTrackingStatus = async () => {
      const status = await getTrackingPermissionsAsync()
      setTrackingStatus(status)
    }
    fetchTrackingStatus()
  }, [])
  // showModalが開くたびにadReadyをリセット
  useEffect(() => {
    if (showModal) setAdReady(false)
  }, [showModal])
  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType='fade'
      onRequestClose={() => setShowModal(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalInner}>
          {!adReady ? (
            <>
              <ActivityIndicator size="large" />
            </>
          ) : (
            <>
              <View style={styles.textContainer}>
                <Text style={styles.text} allowFontScaling={false}>
                  {date ? `${date}の歩数${'\n'}${point}ポイントGET!` : `${point}ポイントGET!`}
                </Text>
              </View>
              <View style={styles.adContainer} onLayout={onAdContainerLayout}>
                <BannerAd
                  unitId={adUnitId}
                  size={`${Math.round(adSize.width)}x${Math.round(adSize.height)}`}
                  requestOptions={{
                    requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
                  }}
                  onAdLoaded={() => setAdReady(true)}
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
            </>
          )}
          {/* BannerAdは常にマウントしておくことでonAdLoadedが発火 */}
          {!adReady && (
            <View style={{height: 0, width: 0, overflow: 'hidden'}}>
              <BannerAd
                unitId={adUnitId}
                size={`${Math.round(adSize.width)}x${Math.round(adSize.height)}`}
                requestOptions={{
                  requestNonPersonalizedAdsOnly: trackingStatus.status !== 'granted'
                }}
                onAdLoaded={() => setAdReady(true)}
              />
            </View>
          )}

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
    marginVertical: 32
  }
})

export default RewardModal
