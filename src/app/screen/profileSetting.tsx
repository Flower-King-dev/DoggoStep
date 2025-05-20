import { View, Text, TextInput, StyleSheet } from 'react-native'
import { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker'

import Header from '../../componets/Header'

const ProfileSetting = (): React.JSX.Element => {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(null)
  const [items, setItems] = useState([
    { label : '男の子', value: 'boy' },
    { label : '女の子', value: 'girl' }
  ])

  return (
    <View style={styles.container}>
      <Header
        title='プロフィール設定'
        leftText='キャンセル'
        isRightText={false}
        isLeftText
      />

      <View>

        <View>
          <View>

          </View>
        </View>

        <View>
          <View>
            <Text>名前</Text>
            <TextInput placeholder='ユキ' />
          </View>
          <View>
            <Text>犬種</Text>
            <TextInput placeholder='柴犬' />
          </View>
          <View>
            <Text>性別</Text>
            <DropDownPicker
              open={open}
              value={value}
              items={items}
              setOpen={setOpen}
              setValue={setValue}
              setItems={setItems}
              placeholder='性別を選択'
            />
          </View>
        </View>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})

export default ProfileSetting
