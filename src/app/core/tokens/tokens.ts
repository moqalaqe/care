import { inject, InjectionToken } from '@angular/core';

import { DeviceDetectorService } from 'ngx-device-detector';

export const IS_DESKTOP = new InjectionToken<boolean>('desktop detection', {
  factory: () => inject(DeviceDetectorService).isDesktop(),
});

export const IS_TABLET = new InjectionToken<boolean>('tablet detection', {
  factory: () => inject(DeviceDetectorService).isTablet(),
});

export const IS_MOBILE = new InjectionToken<boolean>('mobile detection', {
  factory: () => inject(DeviceDetectorService).isMobile(),
});
