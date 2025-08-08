//
//  TodayViewController.m
//  ForecastWidget
//
//  Created by Fabio Pereira on 02/05/2018.
//

#import "TodayViewController.h"
#import <NotificationCenter/NotificationCenter.h>
@import CoreLocation;

@interface TodayViewController () <NCWidgetProviding, CLLocationManagerDelegate>
@property (strong, nonatomic) CLLocationManager *locationManager;
@end

@implementation TodayViewController

- (void)viewDidLoad {
  [super viewDidLoad];
  [self buildView];
}

- (void)didReceiveMemoryWarning {
  [super didReceiveMemoryWarning];
  // Dispose of any resources that can be recreated.
}

- (void)widgetPerformUpdateWithCompletionHandler:(void (^)(NCUpdateResult))completionHandler {
  // Perform any setup necessary in order to update the view.
  
  // If an error is encountered, use NCUpdateResultFailed
  // If there's no update required, use NCUpdateResultNoData
  // If there's an update, use NCUpdateResultNewData
  
  completionHandler(NCUpdateResultNewData);
}

- (void) buildView {
  // Add widget size
  self.preferredContentSize = CGSizeMake(0, 200);
  
  // Get device coordinates
  self.locationManager = [[CLLocationManager alloc] init];
  self.locationManager.delegate = self;
  
  // iOS 8 or higher
  if ([self.locationManager respondsToSelector:@selector(requestWhenInUseAuthorization)]) {
    [self.locationManager requestWhenInUseAuthorization];
  }
  
  // Start location monitoring
  [self.locationManager startUpdatingLocation];
}

- (void)locationManager:(CLLocationManager *)manager didUpdateLocations:(NSArray *) locations {
  CLLocation *location = [locations lastObject];
  
  // Stop location monitoring
  [self.locationManager stopUpdatingLocation];
  
  // Call API
  NSString *url = [NSString stringWithFormat:@"https://ms-gateway.climatempo.com.br/services?query={weather:getWeatherTodayWidget(coordinates:{latitude:%f,longitude:%f}){data{locale{name,uf},weather{temperature{max,min,now},textIcon{text{reducedPhrase},icon{day}},thermalSensation{thermalSensation}}}}}", location.coordinate.latitude, location.coordinate.longitude];
  NSString *response = [self getDataFrom:url];
  NSArray *responseJson = [NSJSONSerialization JSONObjectWithData:[response dataUsingEncoding:NSUTF8StringEncoding] options:0 error:NULL];
  
  NSArray *weather = [[[[[[responseJson valueForKey:@"data"] valueForKey:@"weather"] objectAtIndex:0] valueForKey:@"data"] objectAtIndex:0] valueForKey:@"weather"];
  
  NSArray *locale = [[[[[[responseJson valueForKey:@"data"] valueForKey:@"weather"] objectAtIndex:0] valueForKey:@"data"] objectAtIndex:0] valueForKey:@"locale"];
  
  // Add text now
  self.now.text = @"Agora";
  
  // Add city name
  NSString *city = [NSString stringWithFormat:@"%@ - %@", [locale valueForKey:@"name"], [locale valueForKey:@"uf"]];
  self.cityName.font = [UIFont fontWithName:@"Helvetica" size:30];
  self.cityName.text = city;
  
  // Add phrase
  self.shortPhrase.text =  [[[[weather objectAtIndex:0] valueForKey:@"textIcon"] valueForKey:@"text"] valueForKey:@"reducedPhrase"];
  
  // Add temperature
  NSString *temperature = [NSString stringWithFormat:@"%@º", [[[weather objectAtIndex:0] valueForKey:@"temperature"] valueForKey:@"now"]];
  self.temperature.text = temperature;
  
  // Add temperature max and min
  NSString *maxAndMin = [NSString stringWithFormat:@"%@º / %@º", [[[weather objectAtIndex:0] valueForKey:@"temperature"] valueForKey:@"min"], [[[weather objectAtIndex:0] valueForKey:@"temperature"] valueForKey:@"max"]];
  self.maxAndMinTemperatures.text = maxAndMin;
  
  // Add image
  NSString *icon = [[[[weather objectAtIndex:0] valueForKey:@"textIcon"] valueForKey:@"icon"] valueForKey:@"day"];
  NSDateFormatter *dateFormatter = [[NSDateFormatter alloc] init];
  [dateFormatter setDateFormat:@"HH.mm"];
  NSString *strCurrentTime = [dateFormatter stringFromDate:[NSDate date]];
  if ([strCurrentTime floatValue] >= 18.00 || [strCurrentTime floatValue]  <= 6.00){
    if([icon isEqualToString:@"3"] || [icon isEqualToString:@"5"] || [icon isEqualToString:@"6"] || [icon isEqualToString:@"7"] || [icon isEqualToString:@"8"]){
      icon = [NSString stringWithFormat:@"%@.png", icon];
    } else {
      icon = [NSString stringWithFormat:@"%@n.png", icon];
    }
  }else{
    icon = [NSString stringWithFormat:@"%@.png", icon];
  }
  self.weatherIcon.image = [UIImage imageNamed:icon];
}

// Process location error
- (void)locationManager:(CLLocationManager *) manager didFailWithError:(NSError *)error {
  NSLog(@"Erro ao recuperar a localização: %@", error.localizedDescription);
}

// Execute HTTP Request
- (NSString *) getDataFrom:(NSString *)url{
  NSMutableURLRequest *request = [[NSMutableURLRequest alloc] init];
  [request setHTTPMethod:@"GET"];
  [request setURL:[NSURL URLWithString:[url stringByAddingPercentEscapesUsingEncoding:NSUTF8StringEncoding]]];
  
  NSError *error = nil;
  NSHTTPURLResponse *responseCode = nil;
  NSData *oResponseData = [NSURLConnection sendSynchronousRequest:request returningResponse:&responseCode error:&error];
  
  if (error != nil) {
    return nil;
  }
  
  if([responseCode statusCode] != 200){
    return nil;
  }
  
  return [[NSString alloc] initWithData:oResponseData encoding:NSUTF8StringEncoding];
}

// Open APP
- (IBAction) openApp:(id) sender {
  NSURL *pjURL = [NSURL URLWithString:@"br.com.mobmidia.climatempo://"];
  NSLog(@"---------- Open APP ----------");
  [self.extensionContext openURL:pjURL completionHandler:nil];
}

- (UIEdgeInsets)widgetMarginInsetsForProposedMarginInsets:(UIEdgeInsets)defaultMa‌​rginInsets{
  return UIEdgeInsetsMake(0,0,0,0);
}

@end
