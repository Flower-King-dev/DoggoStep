import { View, Text, TextInput, StyleSheet, Platform, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker'
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker'

import Header from '../../componets/Header'
import CommonButton from '../../componets/CommonButton'

const ProfileSetting = (): React.JSX.Element => {
  // 性別の選択関連
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(null)
  const [items, setItems] = useState([
    { label : '男の子', value: 'boy' },
    { label : '女の子', value: 'girl' }
  ])
  // 誕生日の選択関連
  const [date, setDate] = useState(new Date())
  const [show, setShow] = useState(false)

  const selectedCalendar = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || date
    setShow(Platform.OS === 'ios')
    setDate(currentDate)
  }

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
          <View>
            <Text>誕生日</Text>
            <TouchableOpacity onPress={() => setShow(true)}>
              {show ? <></> : <Text>日付を選択</Text>}
            </TouchableOpacity>
            {show && (
              <DateTimePicker
                value={date}
                mode='date'
                display='default'
                onChange={selectedCalendar}
              />
            )}
          </View>
        </View>

        <View>
          <CommonButton
            label='保存'
            style={{ marginBottom: 24}}
          />
          <CommonButton
            label='キャンセル'
            style={{ backgroundColor: '#ACACAB' }
            }
          />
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
