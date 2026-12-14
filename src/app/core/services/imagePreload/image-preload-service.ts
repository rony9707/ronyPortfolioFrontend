import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImagePreloadService {
  preloadImages(urls: string[]): Promise<void> {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => reject(`Failed to load ${url}`);
            img.src = url;
          }),
      ),
    ).then(() => void 0);
  }

  preloadVideo(url: string): Promise<void> {
    if (!url) return Promise.resolve();

    return new Promise((resolve) => {
      const video = document.createElement('video');
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        video.removeAttribute('src');
        video.load();
        resolve();
      };

      video.preload = 'auto';
      video.muted = true;
      video.addEventListener('canplaythrough', finish, { once: true });
      video.addEventListener('loadeddata', finish, { once: true });
      video.addEventListener('error', finish, { once: true });
      window.setTimeout(finish, 15000);
      video.src = url;
      video.load();
    });
  }
}
