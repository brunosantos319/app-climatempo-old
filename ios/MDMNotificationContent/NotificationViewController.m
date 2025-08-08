//
//  NotificationViewController.m
//  MDMNotificationContent
//
//  Created by Fábio Pereira on 04/05/20.
//  Copyright © 2020 Facebook. All rights reserved.
//

#import "NotificationViewController.h"

@implementation NotificationViewController

- (void)viewDidLoad {
    [super viewDidLoad];
}

- (void)didReceiveNotification:(UNNotification *)notification {
    self.isHandsPush = [MDMNotification isMDMNotification:notification.request.content.userInfo];

    [MDMCore setDebugMode:YES];
  
    if (self.isHandsPush) {
        [super didReceiveNotification:notification];
    }
}

- (void)didReceiveNotificationResponse:(UNNotificationResponse *)response completionHandler:(void (^)(UNNotificationContentExtensionResponseOption))completion {
    
    [MDMCore setDebugMode:YES];
    
    if (self.isHandsPush) {
        [super didReceiveNotificationResponse:response completionHandler:completion];
    }
}

@end
