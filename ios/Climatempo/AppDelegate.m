#import "AppDelegate.h"
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import <ReactNativeNavigation/ReactNativeNavigation.h>
#import <RNCPushNotificationIOS.h>
#import <MDMCore/MDMCore.h>
#import <MDMGeoBehavior/MDMGeoBehavior.h>
#import <MDMNotification/MDMNotification.h>
#import <MDMAppBehavior/MDMAppBehavior.h>
#import <AppTrackingTransparency/AppTrackingTransparency.h>
#import <AdSupport/AdSupport.h>
#import <React/RCTLinkingManager.h>

@import Firebase;

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
  
  NSURL *jsCodeLocation = [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index" fallbackResource:nil];
  [ReactNativeNavigation bootstrapWithDelegate:self launchOptions:launchOptions];

  
  // Hands SDK bundle start
//  [MDMCore setDebugMode:YES];
//  [MDMCore startWithAppId:kAppId kitModules:@[
//    [MDMGeoBehavior self],
//    [MDMNotification self],
//    [MDMAppBehavior self]
//  ]];

  // Location Manager
  self.locationManager = [[CLLocationManager alloc] init];
  self.locationManager.delegate = self;
  switch ([CLLocationManager authorizationStatus]) {
      case kCLAuthorizationStatusNotDetermined:
      case kCLAuthorizationStatusRestricted:
      case kCLAuthorizationStatusDenied:
          [self.locationManager requestAlwaysAuthorization];
          break;
      default:
          break;
  }
  
  // Notification Manager
  self.notificationCenter = [UNUserNotificationCenter currentNotificationCenter];
  self.notificationCenter.delegate = self;
  
  [self.notificationCenter requestAuthorizationWithOptions:(UNAuthorizationOptionAlert + UNAuthorizationOptionSound) completionHandler:^(BOOL granted, NSError * _Nullable error) {
      if (granted) {
          [[NSOperationQueue mainQueue] addOperationWithBlock:^{
              if (![application isRegisteredForRemoteNotifications]) {
                  [application registerForRemoteNotifications];
              }
          }];
      }
    // Call SKAdNetwork
    // The function is called here as it needs to be rendered last
    NSTimeInterval delayInSeconds = 0.5;
    dispatch_time_t popTime = dispatch_time(DISPATCH_TIME_NOW, (int64_t)(delayInSeconds * NSEC_PER_SEC));
    dispatch_after(popTime, dispatch_get_main_queue(), ^(void){
      [self requestIDFA];
    });
  }];
  
  // Customização do Inbox
//  [MDMInbox setTitle:@"Inbox"];
//  [MDMInbox setNavigationBarColor:@"#312683"];
//  [MDMInbox setTabBarColor:@"#312683"];
//  [MDMInbox setTintColor:@"#C8D400"];
//  [MDMInbox setBackgroundColor:@"#312683"];
  
  // Firebase SDK
  if([FIRApp defaultApp] == nil) {
    [FIRApp configure];
  }

                         
  return YES;
}


//SKAdNetwork
- (void)requestIDFA {

  if (@available(iOS 14, *)) {

    [ATTrackingManager requestTrackingAuthorizationWithCompletionHandler:^(ATTrackingManagerAuthorizationStatus status) {
    // call tracking ads
    }];

  } else {
    // Fallback on earlier versions
  }

}

// Location Manager listener method
//- (void)locationManager:(CLLocationManager *)manager didChangeAuthorizationStatus:(CLAuthorizationStatus)status {
//
//    if (status == kCLAuthorizationStatusAuthorizedAlways || status == kCLAuthorizationStatusAuthorizedWhenInUse) {
//      [MDMGeoBehavior start];
//
//    }
//}

// Required to register for notifications
- (void)application:(UIApplication *)application didRegisterUserNotificationSettings:(UIUserNotificationSettings *)notificationSettings
{
  [RNCPushNotificationIOS didRegisterUserNotificationSettings:notificationSettings];
}

// Register app token to receive remote notification
- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken
{
  //[MDMNotification registerToken:deviceToken];
  [RNCPushNotificationIOS didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];
}

// Handle error when register token fail
- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error
{
  //[MDMNotification unregisterToken];
  [RNCPushNotificationIOS didFailToRegisterForRemoteNotificationsWithError:error];
}

// Handle MDM remote notification
//- (void)userNotificationCenter:(UNUserNotificationCenter *)center didReceiveNotificationResponse:(UNNotificationResponse *)response withCompletionHandler:(void (^)(void))completionHandler {
//
//    NSDictionary *userInfo = response.notification.request.content.userInfo;
//    if ([MDMNotification isMDMNotification:userInfo]) {
//        [MDMNotification processNotification:userInfo];
//    }
//
//    completionHandler();
//}

// Required for the localNotification event.
- (void)application:(UIApplication *)application didReceiveLocalNotification:(UILocalNotification *)notification
{
  [RNCPushNotificationIOS didReceiveLocalNotification:notification];
}

// Present notification
- (void)userNotificationCenter:(UNUserNotificationCenter *)center willPresentNotification:(UNNotification *)notification withCompletionHandler:(void (^)(UNNotificationPresentationOptions))completionHandler {
    
    //NSDictionary *userInfo = notification.request.content.userInfo;
//    if ([MDMNotification isMDMNotification:userInfo]) {
//        [MDMNotification processNotification:userInfo];
//    }
}

// Bridge
- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index" fallbackResource:nil];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

- (NSArray<id<RCTBridgeModule>> *)extraModulesForBridge:(RCTBridge *)bridge {
  return [ReactNativeNavigation extraModulesForBridge:bridge];
}

@end
