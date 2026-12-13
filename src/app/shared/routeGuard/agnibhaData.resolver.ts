// user.resolver.ts
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { IAgnibhaProfile } from '../interface/IAgnibhaProfile.interface';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

export const userResolver: ResolveFn<IAgnibhaProfile> = () => {
  const userService = inject(AgnibhaDataService);

  const cachedData = userService.getUserData();
  if (cachedData) {
    return Promise.resolve(cachedData); // no need to hit API
  }

  return Promise.resolve(userService.loadProfileFromConfig());
};
