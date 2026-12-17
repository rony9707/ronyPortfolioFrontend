import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  ViewChild,
} from '@angular/core';
import { Metric } from '../../../shared/interface/IAgnibhaProfile.interface';
import { IntersectionObserverDirective } from '../../../shared/directive/intersection-observer.directive';
import { AgnibhaDataService } from '../../../core/services/agnibhaData/agnibha-data.service';

@Component({
    selector: 'app-metric-template',
    imports: [IntersectionObserverDirective],
    templateUrl: './metric-template.component.html',
    styleUrl: './metric-template.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MetricTemplateComponent implements AfterViewInit {
  metric = input<Metric>();
  private dataService = inject(AgnibhaDataService);
  readonly agnibhaData = this.dataService.profile;

  @ViewChild('metricCount', { static: false }) metricCount!: ElementRef;

  certificateTarget(url: string): string {
    return url.toLowerCase().endsWith('assets/aws.png')
      ? 'assets/AWS_Certified_Cloud_Practitioner.pdf'
      : url;
  }

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => this.startCounterAnimation(), 300);
          observer.disconnect();
        }
      });
    });
    observer.observe(this.metricCount.nativeElement);
  }

  startCounterAnimation(): void {
    const target = this.metric()!.count;
    let currentCount = parseFloat(this.metricCount.nativeElement.textContent);
    const difference = target - currentCount;
    const duration = 2500;
    const increment = difference / (duration / 50);

    const interval = setInterval(() => {
      currentCount += increment;

      if (
        (increment > 0 && currentCount > target) ||
        (increment < 0 && currentCount < target)
      ) {
        currentCount = target;
        clearInterval(interval);
      }

      let formattedCount =
        target % 1 === 0 ? currentCount.toFixed(0) : currentCount.toFixed(1);
      formattedCount = parseFloat(formattedCount).toString();
      this.metricCount.nativeElement.textContent = formattedCount;

      if (currentCount === target) clearInterval(interval);
    }, 50);
  }
}
