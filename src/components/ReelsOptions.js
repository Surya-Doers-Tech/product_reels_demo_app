import { Pressable, StyleSheet, View } from "react-native"
import MatiIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import { AppColors } from "../styles/AppColors"
import { SizedBox } from "./SizedBox"

export const ReelsOptions = ({
    onCartTap,
    onFavTap,
    onShareTap,
    onPlayOrPauseTap,
    paused,
    showPauseOption,
}) => {
    return (
        <View style={styles.container}>
            <Pressable onPress={onCartTap}>
                <MatiIcon
                    name='cart-plus'
                    color={'rgba(0,0,0,0.3)'}
                    size={35}
                />
                <View style={styles.dublicateLayer}>
                    <MatiIcon
                        name='cart-plus'
                        color={AppColors.white}
                        size={35}
                    />
                </View>
            </Pressable>
            <SizedBox height={20} />
            <Pressable onPress={onFavTap}>
                <MatiIcon
                    name='star-check-outline'
                    color={'rgba(0,0,0,0.3)'}
                    size={35}
                />
                <View style={styles.dublicateLayer}>
                    <MatiIcon
                        name='star-check-outline'
                        color={AppColors.white}
                        size={35}
                    />
                </View>
            </Pressable>
            <SizedBox height={20} />
            <Pressable onPress={onShareTap}>
                <MatiIcon
                    name='share-variant-outline'
                    color={'rgba(0,0,0,0.3)'}
                    size={34}
                />
                <View style={styles.dublicateLayer}>
                    <MatiIcon
                        name='share-variant-outline'
                        color={AppColors.white}
                        size={34}
                    />
                </View>
            </Pressable>
            <SizedBox height={20} />
            {showPauseOption ?
                <Pressable onPress={onPlayOrPauseTap}>
                    <MatiIcon
                        name={paused ? 'play' : 'pause'}
                        color={'rgba(0,0,0,0.3)'}
                        size={35}
                    />
                    <View style={styles.dublicateLayer}>
                        <MatiIcon
                            name={paused ? 'play' : 'pause'}
                            color={AppColors.white}
                            size={35}
                        />
                    </View>
                </Pressable> :
                <Pressable>
                    <MatiIcon
                        name={'dots-vertical'}
                        color={'rgba(0,0,0,0.3)'}
                        size={35}
                    />
                    <View style={styles.dublicateLayer}>
                        <MatiIcon
                            name={'dots-vertical'}
                            color={AppColors.white}
                            size={35}
                        />
                    </View>
                </Pressable>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 5,
    },
    dublicateLayer: {
        position: 'absolute',
        bottom: 2
    }
})