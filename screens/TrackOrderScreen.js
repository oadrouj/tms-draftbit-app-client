import React from 'react';
import {
  Button,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { Text, View } from 'react-native';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useNavigation from '../utils/useNavigation';
import useParams from '../utils/useParams';
import useWindowDimensions from '../utils/useWindowDimensions';

const TrackOrderScreen = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const [SelectedTab, setSelectedTab] = React.useState('idName');
  const [textInputValue, setTextInputValue] = React.useState('');

  return (
    <ScreenContainer
      hasBottomSafeArea={false}
      hasSafeArea={true}
      scrollable={true}
      style={StyleSheet.applyWidth({ padding: 32 }, dimensions.width)}
    >
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { backgroundColor: theme.colors.background.base, flex: 1 },
          dimensions.width
        )}
      >
        <SimpleStyleKeyboardAwareScrollView
          enableAutomaticScroll={false}
          enableOnAndroid={false}
          enableResetScrollToCoords={false}
          keyboardShouldPersistTaps={'never'}
          showsVerticalScrollIndicator={true}
          viewIsInsideTabBar={false}
          style={StyleSheet.applyWidth({ gap: 32 }, dimensions.width)}
        >
          {/* Tabs View */}
          <View
            style={StyleSheet.applyWidth(
              { flexDirection: 'row' },
              dimensions.width
            )}
          >
            {/* ID Name */}
            <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
              {/* Active */}
              <>
                {!(SelectedTab === 'idName') ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    disabled={true}
                    style={StyleSheet.applyWidth(
                      {
                        backgroundColor: palettes.ShipIt['App Green'],
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 0,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 0,
                        fontFamily: 'Inter_600SemiBold',
                        fontSize: 14,
                        height: 50,
                      },
                      dimensions.width
                    )}
                    title={'ID Name'}
                  />
                )}
              </>
              {/* Inactive */}
              <>
                {SelectedTab === 'idName' ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setSelectedTab('idName');
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    style={StyleSheet.applyWidth(
                      {
                        backgroundColor: palettes.ShipIt['BG Gray'],
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 0,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 0,
                        color: theme.colors.text.medium,
                        fontFamily: 'Inter_600SemiBold',
                        fontSize: 14,
                        height: 50,
                      },
                      dimensions.width
                    )}
                    title={'ID Name'}
                  />
                )}
              </>
            </View>
            {/* Item Code */}
            <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
              {/* Active */}
              <>
                {!(SelectedTab === 'itemCode') ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    disabled={true}
                    style={StyleSheet.applyWidth(
                      {
                        backgroundColor: palettes.ShipIt['App Green'],
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 12,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 12,
                        fontFamily: 'Inter_600SemiBold',
                        fontSize: 14,
                        height: 50,
                      },
                      dimensions.width
                    )}
                    title={'Item Code'}
                  />
                )}
              </>
              {/* Inactive */}
              <>
                {SelectedTab === 'itemCode' ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setSelectedTab('itemCode');
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    style={StyleSheet.applyWidth(
                      {
                        backgroundColor: palettes.ShipIt['BG Gray'],
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 12,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 12,
                        color: theme.colors.text.medium,
                        fontFamily: 'Inter_600SemiBold',
                        fontSize: 14,
                        height: 50,
                        opacity: 1,
                        overflow: 'hidden',
                      },
                      dimensions.width
                    )}
                    title={'Item Code'}
                  />
                )}
              </>
            </View>
          </View>
          {/* Tracking Details View */}
          <View style={StyleSheet.applyWidth({ gap: 20 }, dimensions.width)}>
            {/* heading */}
            <Text
              accessible={true}
              selectable={false}
              style={StyleSheet.applyWidth(
                {
                  color: theme.colors.text.strong,
                  fontFamily: 'Inter_400Regular',
                  lineHeight: 20,
                  opacity: 0.3,
                },
                dimensions.width
              )}
            >
              {'This is test dummy text used as shipit app placeholder.'}
            </Text>
            <>
              {!(SelectedTab === 'idName') ? null : (
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newTextInputValue => {
                    try {
                      setTextInputValue(newTextInputValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  autoFocus={true}
                  placeholder={'ID Name'}
                  placeholderTextColor={palettes.ShipIt['text placeholder']}
                  style={StyleSheet.applyWidth(
                    {
                      backgroundColor: palettes.ShipIt['BG Gray'],
                      borderBottomWidth: 1,
                      borderColor: theme.colors.border.brand,
                      borderLeftWidth: 1,
                      borderRadius: 12,
                      borderRightWidth: 1,
                      borderTopWidth: 1,
                      color: palettes.ShipIt['Custom Color_2'],
                      fontFamily: 'Inter_500Medium',
                      fontSize: 14,
                      height: 50,
                      opacity: 1,
                      overflow: 'hidden',
                      padding: 16,
                    },
                    dimensions.width
                  )}
                  value={textInputValue}
                  webShowOutline={false}
                />
              )}
            </>
            <>
              {!(SelectedTab === 'itemCode') ? null : (
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newTextInputValue => {
                    try {
                      setTextInputValue(newTextInputValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  autoFocus={true}
                  placeholder={'Item Code'}
                  placeholderTextColor={palettes.ShipIt['text placeholder']}
                  style={StyleSheet.applyWidth(
                    {
                      backgroundColor: palettes.ShipIt['BG Gray'],
                      borderBottomWidth: 1,
                      borderColor: theme.colors.border.brand,
                      borderLeftWidth: 1,
                      borderRadius: 12,
                      borderRightWidth: 1,
                      borderTopWidth: 1,
                      color: palettes.ShipIt['Custom Color_2'],
                      fontFamily: 'Inter_500Medium',
                      fontSize: 14,
                      height: 50,
                      opacity: 1,
                      overflow: 'hidden',
                      padding: 16,
                    },
                    dimensions.width
                  )}
                  value={textInputValue}
                />
              )}
            </>
          </View>
          {/* Track Shipment */}
          <Button
            accessible={true}
            iconPosition={'left'}
            onPress={() => {
              try {
                navigation.navigate('TrackingDetailsScreen');
              } catch (err) {
                console.error(err);
              }
            }}
            style={StyleSheet.applyWidth(
              {
                backgroundColor: palettes.ShipIt['App Green'],
                borderRadius: 12,
                fontFamily: 'Inter_600SemiBold',
                fontSize: 16,
                height: 50,
                textTransform: 'capitalize',
              },
              dimensions.width
            )}
            title={'track shipment'}
          />
        </SimpleStyleKeyboardAwareScrollView>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(TrackOrderScreen);
