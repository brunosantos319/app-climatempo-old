//
//  TodayViewController.h
//  ForecastWidget
//
//  Created by Fabio Pereira on 02/05/2018.
//

#import <UIKit/UIKit.h>

@interface TodayViewController : UIViewController
@property (weak, nonatomic) IBOutlet UILabel *shortPhrase;
@property (weak, nonatomic) IBOutlet UILabel *temperature;
@property (weak, nonatomic) IBOutlet UILabel *maxAndMinTemperatures;
@property (weak, nonatomic) IBOutlet UIImageView *weatherIcon;
@property (weak, nonatomic) IBOutlet UILabel *cityName;
@property (weak, nonatomic) IBOutlet UILabel *now;
- (IBAction) openApp:(id) sender;

@end
