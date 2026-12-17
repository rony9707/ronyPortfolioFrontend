import {
  ApplicationConfig,
  provideZoneChangeDetection,
  APP_INITIALIZER,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ImagePreloadService } from './core/services/imagePreload/image-preload-service';
import agnibhaConfig from './core/services/agnibhaData/agnibha.config.json';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    {
      provide: APP_INITIALIZER,
      useFactory: (assetService: ImagePreloadService) => async () => {
        const profile = agnibhaConfig as typeof agnibhaConfig;
        const videoUrl =
          profile.info.find((item) => item.key === 'videoBG')?.value ?? '';
        const portfolioImages = profile.portfolios.map((item) => item.imageLink);
        const certificateImages = profile.certificates.filter(
          (certificate) => !certificate.toLowerCase().split(/[?#]/)[0].endsWith('.pdf'),
        );
        const profileImages = profile.info
          .filter((item) => item.key === 'pfp')
          .map((item) => item.value);
        const metricImages = profile.meterics.map((item) => item.svgImage);

        await Promise.all([
          assetService.preloadImages([
            ...profileImages,
            ...portfolioImages,
            ...certificateImages,
            ...metricImages,
          ]),
          assetService.preloadVideo(videoUrl),
        ]);
      },
      deps: [ImagePreloadService],
      multi: true,
    },
  ],
};
