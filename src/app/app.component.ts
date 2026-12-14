import {
  Component,
  inject,
  OnDestroy,
  OnInit,
  signal,
  AfterViewInit,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import {
  Event,
  NavigationEnd,
  NavigationStart,
  Router,
  RouterOutlet,
} from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  //Declare Variables here--------------------------------
  showloader = signal(false);
  private routerSubscription?: Subscription;
  private router = inject(Router);
  private meta = inject(Meta);

  ngOnInit(): void {
    this.meta.addTags([
      {
        name: 'keywords',
        content:
          'Agnibha Chowdhury, Angular Developer, Web Developer, Portfolio, India',
      },
      { name: 'author', content: 'Agnibha Chowdhury' },
    ]);
  }

  ngAfterViewInit() {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.remove();
    }
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
