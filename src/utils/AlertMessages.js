import { Alert } from "react-native"

export const showAlertMessage = (
    title = 'Alert',
    msg = '',
    okBtn = 'OKAY',
) => {
    Alert.alert(title, msg, [
        {
            text: okBtn,
        }
    ])
}

export const showConfirmAlert = (
    title = 'Alert',
    msg = '',
    okBtn = 'OKAY',
    onTap = () => { }
) => {
    Alert.alert(title, msg, [
        {
            text: 'CANCEL'
        },
        {
            text: okBtn,
            onPress: onTap
        }
    ])
}