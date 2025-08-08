#import <React/RCTBridgeDelegate.h>
#import <UIKit/UIKit.h>
#import <CoreLocation/CLLocationManagerDelegate.h>
#import <UserNotifications/UserNotifications.h>

#define kAppId @"FlSR90ngDeB9+iImy/MZpj+EaXQvf04NuwEqa9PQti58qfXCrbH1q+LYCh+USDi3y7wlcH7Y4EtbNdfKwL0hasb0xT2azI0hRzhXv+cA8Vk9jBuxhnbHtr/cLVHjf3GCsdufqHXhfmUUCGmFrTy+ycU4B9P2BsbYknZEXP6UTibWsM2YlAgDIfD18cKPtziNNJw98rLO2LyI77TNKUb04MGS/46E6Xg7qbeTerVcHfwv4EwT+zeJL1U9JNz/G/0bYpuoMmro+sypL962TRKg3MsM2k3KBAJYvEVL6ZRIsvgyaJoE/jGRd87PVkk9TwuWR8GXNZ3xo/KOFUt/0idFaA=="

@interface AppDelegate : UIResponder <UIApplicationDelegate, RCTBridgeDelegate, CLLocationManagerDelegate, UNUserNotificationCenterDelegate>

@property (nonatomic, strong) UIWindow *window;
@property (strong, nonatomic) CLLocationManager *locationManager;
@property (strong, nonatomic) UNUserNotificationCenter *notificationCenter;

@end
