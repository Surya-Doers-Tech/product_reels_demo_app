import { StyleSheet, Text, TouchableOpacity } from "react-native"
import { AppColors } from "../styles/AppColors"

export const AppButton = ({
    text,
    buttonColor = AppColors.black,
    textColor = AppColors.white,
    onTap = () => { }
}) => {
    return (
        <TouchableOpacity
            style={[styles.button, {
                backgroundColor: buttonColor
            }]}
            activeOpacity={0.7}
            onPress={onTap}
        >
            <Text style={[styles.text, {
                color: textColor
            }]}>{text}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        borderRadius: 4
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold'
    }
})