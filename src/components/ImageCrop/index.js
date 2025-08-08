/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import ImagePicker from 'react-native-image-crop-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import React, {useEffect} from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';

import ImageBase64 from '~/components/ImageBase64';
import {UserEvents} from '~/lib/Analytics';
import {ActionCreators as ImageActions} from '~/lib/Store/Ducks/Image';
import {translate} from '~/lib/I18n';
import Colors from '~/lib/Colors';

import type {ImageCropProps, ImageData} from './_types';
import Styles from './styles';

const ImageCrop = (props: ImageCropProps): React$Node => {
  const {width, height} = props;

  // Dispatch and location state
  const dispatch = useDispatch();
  const image = useSelector(state => state.image);

  // Try get profile image
  useEffect((): void => {
    dispatch(ImageActions.get());
  }, []);

  // Open gallery
  function SelecImage(): void {
    UserEvents.AddPhotoProfileScreen();
    const config = {
      cropperCancelText: translate('cancel'),
      cropperChooseText: translate('ok'),
      cropperToolbarTitle: translate('cut-image'),
      cropping: true,
      height,
      includeBase64: true,
      width,
    };

    ImagePicker.openPicker(config).then((result: ImageData): void => {
      const {mime, data} = result;
      dispatch(ImageActions.change({data, mime}));
    });
  }

  return (
    <View style={Styles.Box}>
      <ImageBase64
        data={image.data}
        mime={image.mime}
        style={Styles.Image}
        resizeMode={'contain'}
      />
      <TouchableOpacity style={Styles.Touch} onPress={SelecImage}>
        <Ionicons color={Colors.White} name="md-camera" size={30} />
      </TouchableOpacity>
    </View>
  );
};

export default ImageCrop;
