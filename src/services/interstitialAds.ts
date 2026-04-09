import {
  AdEventType,
  InterstitialAd,
  TestIds,
} from "react-native-google-mobile-ads";

const PROD_INTERSTITIAL_ID = "ca-app-pub-4216862763820451/6653455753";
const INTERSTITIAL_UNIT_ID = __DEV__ ? TestIds.INTERSTITIAL : PROD_INTERSTITIAL_ID;

let interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_UNIT_ID);
let loaded = false;

const setupListeners = () => {
  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    loaded = true;
  });

  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    loaded = false;
    interstitial.load();
  });

  interstitial.addAdEventListener(AdEventType.ERROR, () => {
    loaded = false;
  });
};

export const preloadInterstitialAd = () => {
  setupListeners();
  interstitial.load();
};

export const showInterstitialAd = async () => {
  if (!loaded) {
    interstitial.load();
    return;
  }

  await interstitial.show();
};
