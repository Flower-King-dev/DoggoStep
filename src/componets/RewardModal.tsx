import { View, Modal, Text, StyleSheet } from "react-native"

import CommonButton from './CommonButton'

interface Props {
  showModal: boolean
  setShowModal: (show: boolean) => void
  point: number
}

const RewardModal = (props: Props): React.JSX.Element => {
  const { showModal, setShowModal, point } = props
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
            <Text style={styles.text}>{point}ポイントGET!</Text>
          </View>
          <View style={styles.adContainer}>
            <Text style={styles.text}>広告を表示</Text>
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
    fontWeight: 'bold'
  },
  adContainer: {
    width: '100%',
    height: 216,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginVertical: 32
  }
})

export default RewardModal
