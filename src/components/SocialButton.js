import { Image, Pressable, StyleSheet } from "react-native"
import { AppColors } from "../styles/AppColors"

export const SocialButton = ({ imagePath, onTap }) => {
    return (
        <Pressable style={styles.container} onPress={onTap}>
            <Image
                source={imagePath}
                style={styles.img}
            />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: AppColors.white,
        borderWidth: 1,
        borderColor: AppColors.darkGreyBorder,
        borderRadius: 4,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10
    },
    img: {
        height: 30,
        width: 30
    }
})