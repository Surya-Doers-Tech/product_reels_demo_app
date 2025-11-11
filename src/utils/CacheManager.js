import RNFS from 'react-native-fs';

export const CacheManager = async (fileName, url) => {

    const path = `${RNFS.CachesDirectoryPath}/${fileName}`
    const isFileExists = await RNFS.exists(path)

    if (isFileExists) {
        return `file://${path}`
    }

    if (!isFileExists) {
        await RNFS.downloadFile({
            fromUrl: url,
            toFile: path
        }).promise
    }
}

export const ClearAppCacheDir = async () => {
    const path = RNFS.CachesDirectoryPath;
    let res = await RNFS.readDir(path)
    let files = res.filter(e => e.isFile())
    files.forEach(file => {
        RNFS.unlink(file.path).then(null)
    })
}