import React from 'react';
import { MapMarker, MapView } from '@draftbit/maps';
import {
  Button,
  Icon,
  ScreenContainer,
  SimpleStyleFlatList,
  TextInput,
  Touchable,
  withTheme,
} from '@draftbit/ui';
import { ActivityIndicator, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as DraftbitApi from '../apis/DraftbitApi.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useIsFocused from '../utils/useIsFocused';
import useNavigation from '../utils/useNavigation';
import useParams from '../utils/useParams';
import useWindowDimensions from '../utils/useWindowDimensions';

const TrackingDetailsScreen = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const [textInputValue, setTextInputValue] = React.useState('');

  return (
    <ScreenContainer
      hasBottomSafeArea={false}
      hasSafeArea={true}
      hasTopSafeArea={false}
      scrollable={false}
    >
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { backgroundColor: theme.colors.background.base, flex: 1, gap: 32 },
          dimensions.width
        )}
      >
        {/* Tracking Details View */}
        <View
          style={StyleSheet.applyWidth(
            { gap: 24, overflow: 'hidden' },
            dimensions.width
          )}
        >
          {/* MapWrapper */}
          <View
            style={StyleSheet.applyWidth(
              { height: 220, overflow: 'hidden' },
              dimensions.width
            )}
          >
            <MapView
              autoClusterMarkers={false}
              autoClusterMarkersDistanceMeters={10000}
              loadingEnabled={true}
              moveOnMarkerPress={true}
              rotateEnabled={true}
              scrollEnabled={true}
              showsPointsOfInterest={true}
              zoom={8}
              zoomEnabled={true}
              apiKey={process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}
              followsUserLocation={true}
              latitude={26.2389}
              loadingIndicatorColor={palettes.ShipIt['App Green']}
              longitude={73.0243}
              showsCompass={true}
              showsUserLocation={true}
            >
              <MapMarker
                androidUseDefaultIconImplementation={false}
                pinImageSize={50}
                tracksViewChanges={true}
                description={'My Test Address'}
                flat={true}
                latitude={26.2389}
                longitude={73.0243}
                pinColor={palettes.ShipIt['App Green']}
                title={'Arvind Limba'}
              />
            </MapView>
          </View>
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
                marginLeft: 32,
                marginRight: 32,
                opacity: 1,
                overflow: 'hidden',
                padding: 16,
              },
              dimensions.width
            )}
            value={textInputValue}
          />
          <View style={StyleSheet.applyWidth({ gap: 8 }, dimensions.width)}>
            <Text
              accessible={true}
              selectable={false}
              style={StyleSheet.applyWidth(
                {
                  color: theme.colors.text.strong,
                  fontFamily: 'Inter_400Regular',
                  marginLeft: 32,
                  marginRight: 32,
                },
                dimensions.width
              )}
            >
              {'On Going'}
            </Text>
            {/* Button Solid */}
            <Button
              accessible={true}
              iconPosition={'left'}
              disabled={false}
              style={StyleSheet.applyWidth(
                {
                  backgroundColor: palettes.ShipIt['App Green'],
                  borderRadius: 12,
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 16,
                  height: 50,
                  marginLeft: 32,
                  marginRight: 32,
                  textAlign: 'center',
                  textTransform: 'capitalize',
                },
                dimensions.width
              )}
              title={'cibadak karang tengah 213'}
            />
          </View>
        </View>
        {/* Timeline View */}
        <View style={StyleSheet.applyWidth({ gap: 12 }, dimensions.width)}>
          <View
            style={StyleSheet.applyWidth(
              { paddingLeft: 32, paddingRight: 32 },
              dimensions.width
            )}
          >
            {/* heading */}
            <Text
              accessible={true}
              selectable={false}
              style={StyleSheet.applyWidth(
                {
                  color: theme.colors.text.strong,
                  fontFamily: 'Inter_500Medium',
                  fontSize: 18,
                },
                dimensions.width
              )}
            >
              {'In Process'}
            </Text>
          </View>
          {/* Timeline */}
          <View
            style={StyleSheet.applyWidth(
              { gap: 8, paddingBottom: 32 },
              dimensions.width
            )}
          >
            <DraftbitApi.FetchPostsGET limit={4}>
              {({ loading, error, data, refetchPosts }) => {
                const fetchData = data?.json;
                if (loading) {
                  return <ActivityIndicator />;
                }

                if (error || data?.status < 200 || data?.status >= 300) {
                  return <ActivityIndicator />;
                }

                return (
                  <SimpleStyleFlatList
                    data={(() => {
                      const e = fetchData;
                      console.log(e);
                      return e;
                    })()}
                    decelerationRate={'normal'}
                    horizontal={false}
                    inverted={false}
                    keyExtractor={(listData, index) =>
                      listData?.id ??
                      listData?.uuid ??
                      index?.toString() ??
                      JSON.stringify(listData)
                    }
                    keyboardShouldPersistTaps={'never'}
                    listKey={'Container->Timeline View->Timeline->Fetch->List'}
                    nestedScrollEnabled={false}
                    numColumns={1}
                    onEndReachedThreshold={0.5}
                    pagingEnabled={false}
                    renderItem={({ item, index }) => {
                      const listData = item;
                      return (
                        <>
                          {/* Status view */}
                          <Touchable>
                            {/* Container */}
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  alignItems: 'center',
                                  flexDirection: 'row',
                                  gap: 12,
                                },
                                dimensions.width
                              )}
                            >
                              {/* image */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    alignItems: 'center',
                                    alignSelf: 'flex-start',
                                    backgroundColor:
                                      palettes.ShipIt['App Green'],
                                    borderRadius: 10,
                                    height: 55,
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    width: 55,
                                  },
                                  dimensions.width
                                )}
                              >
                                <Icon
                                  color={palettes.ShipIt['Custom Color']}
                                  name={'Feather/send'}
                                  size={20}
                                />
                              </View>
                              {/* Text */}
                              <View
                                style={StyleSheet.applyWidth(
                                  { flex: 1, gap: 6 },
                                  dimensions.width
                                )}
                              >
                                {/* tab name */}
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  ellipsizeMode={'tail'}
                                  numberOfLines={1}
                                  style={StyleSheet.applyWidth(
                                    {
                                      color: theme.colors.text.strong,
                                      fontFamily: 'Inter_500Medium',
                                      fontSize: 14,
                                      opacity: 1,
                                    },
                                    dimensions.width
                                  )}
                                >
                                  {'Recipient City'}
                                </Text>
                                {/* tab name */}
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  ellipsizeMode={'tail'}
                                  numberOfLines={1}
                                  style={StyleSheet.applyWidth(
                                    {
                                      color: theme.colors.text.strong,
                                      fontFamily: 'Inter_400Regular',
                                      fontSize: 12,
                                      opacity: 0.6,
                                      textTransform: 'capitalize',
                                    },
                                    dimensions.width
                                  )}
                                >
                                  {'Perumahan griya sakihan 2 no c14'}
                                </Text>
                              </View>
                              {/* tab name */}
                              <Text
                                accessible={true}
                                selectable={false}
                                style={StyleSheet.applyWidth(
                                  {
                                    color: theme.colors.text.strong,
                                    fontFamily: 'Inter_400Regular',
                                    fontSize: 12,
                                    opacity: 0.6,
                                  },
                                  dimensions.width
                                )}
                              >
                                {'22:00'}
                              </Text>
                            </View>
                            {/* Vertical line */}
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  borderColor: palettes.ShipIt['App Green'],
                                  borderLeftWidth: 2,
                                  borderStyle: 'dashed',
                                  height: 35,
                                  marginLeft: 27,
                                  marginTop: 0,
                                  width: 2,
                                },
                                dimensions.width
                              )}
                            />
                          </Touchable>
                        </>
                      );
                    }}
                    showsHorizontalScrollIndicator={true}
                    showsVerticalScrollIndicator={true}
                    snapToAlignment={'start'}
                    style={StyleSheet.applyWidth(
                      { paddingLeft: 32, paddingRight: 32 },
                      dimensions.width
                    )}
                  />
                );
              }}
            </DraftbitApi.FetchPostsGET>
            {/* text */}
            <View
              style={StyleSheet.applyWidth(
                {
                  backgroundColor: theme.colors.background.brand,
                  height: 40,
                  justifyContent: 'center',
                  marginTop: -35,
                },
                dimensions.width
              )}
            >
              <Text
                accessible={true}
                selectable={false}
                style={StyleSheet.applyWidth(
                  {
                    color: theme.colors.text.strong,
                    fontFamily: 'Inter_400Regular',
                    fontSize: 14,
                    opacity: 0.5,
                    textAlign: 'center',
                  },
                  dimensions.width
                )}
              >
                {"I'll be there soon"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(TrackingDetailsScreen);
