import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react"
import { ActivityIndicator, Dimensions, Image, PanResponder, Pressable, Share, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Video from "react-native-video"
import { CacheManager } from "../utils/CacheManager"
import { AppColors } from "../styles/AppColors"
import { ReelsOptions } from "./ReelsOptions"

const media = Dimensions.get('window')

const ReelsView = ({ item, isView, swipeVerticle }, ref) => {

    var [paused, setPaused] = useState(false)
    var [orientation, setOrientation] = useState('landscape')
    var [buffering, setBuffering] = useState(false)
    var [itemIndex, setItemIndex] = useState(0)
    var [cachedUri, setCachedUri] = useState('')
    var [textExpand, setTextExpand] = useState(false)


    const onShareTapped = async () => {
        try {
            await Share.share({
                message: `Explore product ${item?.data[itemIndex]?.url}`,
                url: item?.data[itemIndex]?.url,
                title: 'Product name'
            })
        } catch (e) {
            alert(e)
        }
    }

    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: (evt, gestureState) => true,
        onPanResponderRelease: (evt, gestureState) => {
            const x = gestureState.dx;
            const y = gestureState.dy;
            if (Math.abs(x) > Math.abs(y)) {
                if (x > 0) {
                    loadPrevItem();
                }
                else {
                    loadNextItem()
                }
            } else {
                if (y === 0) {
                    // if (item?.data[itemIndex]?.type === 'vdo') {
                    //     setPaused(!paused)
                    // }
                }
                else if (y > 0) {
                    swipeVerticle('down')
                }
                else {
                    swipeVerticle('top')
                }
            }
        }
    }));

    const loadPrevItem = useCallback(() => {
        if (itemIndex > 0) {
            setItemIndex(count => count - 1)
        }
    }, [itemIndex])

    const loadNextItem = useCallback(() => {
        if (itemIndex < item?.data?.length - 1) {
            setItemIndex(count => count + 1)
        }
    }, [itemIndex])

    useImperativeHandle(
        ref,
        () => ({
            pauseVideo: () => {
                setPaused(true)
            },
            playVideo: () => {
                // setPaused(false)
            },
        })
    )

    useEffect(() => {
        if (isView) {
            setCachedUri('')
            if (item?.data[itemIndex]?.type === 'vdo') {
                const vdoSplit = item?.data[itemIndex]?.url.split('/')
                const name = vdoSplit[vdoSplit.length - 1]
                CacheManager(name, item?.data[itemIndex]?.url).then(uri => {
                    if (uri) {
                        setCachedUri(uri)
                    }
                })
            }
        }
    }, [isView, itemIndex])

    return (
        <View {...panResponder.panHandlers} style={styles.root}>
            {item?.data[itemIndex]?.type === 'vdo' ?
                <Video
                    source={{ uri: cachedUri !== "" ? cachedUri : item?.data[itemIndex]?.url }}
                    style={styles.video}
                    paused={isView ? paused : true}
                    resizeMode={orientation === 'landscape' ? 'contain' : "cover"}
                    onLoad={(e) => {
                        setOrientation(e.naturalSize.orientation);
                        setPaused(false)
                    }}
                    repeat
                    onBuffer={(e) => {
                        setBuffering(e.isBuffering)
                        if (e.isBuffering) {
                            setPaused(true)
                        } else {
                            setPaused(false)
                        }
                    }}
                    bufferConfig={{
                        minBufferMs: 2200, // Minimum buffer before playback starts
                        maxBufferMs: 3000, // Maximum buffer allowed
                        bufferForPlaybackMs: 2200, // Buffer required to start playback
                        bufferForPlaybackAfterRebufferMs: 2200, // Buffer required after rebuffering
                    }}
                /> :
                <Image
                    source={{ uri: item?.data[itemIndex]?.url }}
                    style={styles.video}
                    resizeMode='contain'
                />
            }
            {buffering && item?.data[itemIndex]?.type === 'vdo' ?
                <ActivityIndicator
                    color={'red'}
                    size={45}
                    style={styles.loader}
                /> : <></>
            }
            <View style={styles.footerView}>
                <View style={styles.detailsView}>
                    <Text style={styles.nameText}>Prdouct name</Text>
                    <Pressable onPress={() => setTextExpand(!textExpand)}>
                        <Text style={styles.descText} numberOfLines={!textExpand ? 3 : null}>
                            Product description goes here it describes about the products information it could be multi lined
                            Product description goes here it describes about the products information it could be multi lined
                        </Text>
                    </Pressable>
                </View>
                <ReelsOptions
                    onPlayOrPauseTap={() => setPaused(!paused)}
                    paused={paused}
                    showPauseOption={item?.data[itemIndex]?.type === 'vdo'}
                    onCartTap={() => alert('Cart')}
                    onFavTap={() => alert('Fav')}
                    onShareTap={onShareTapped}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        height: media.height,
        width: media.width,
        backgroundColor: AppColors.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    video: {
        height: '100%',
        width: '100%'
    },
    loader: {
        position: 'absolute',
        // top: 10
    },
    detailsView: {
        flex: 1,
        padding: 10,
        borderRadius: 10
    },
    nameText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10
    },
    descText: {
        color: '#fff',
        fontSize: 14,
        marginTop: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 5,
    },
    moreBtn: {
        marginTop: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    footerView: {
        position: 'absolute',
        bottom: 25,
        flexDirection: 'row',
        alignItems: 'flex-end',
        padding: 10
    }
})

export default forwardRef(ReelsView)