import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { DatePipe } from '@angular/common';
import { CalculateAgePipe } from '../../shared/pipes/calculate-age.pipe';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { MetricTemplateComponent } from './metric-template/metric-template.component';
import { CommonService } from '../../shared/services/common/common.service';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
    selector: 'app-about',
    imports: [
        SectionTitleComponent,
        DatePipe,
        CalculateAgePipe,
        IntersectionObserverDirective,
        MetricTemplateComponent,
    ],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent implements OnInit {
  website: string = window.location.origin;

  public commonService = inject(CommonService);
  private dataService = inject(AgnibhaDataService);
  readonly agnibhaData = this.dataService.profile;

  ngOnInit(): void {
    const metrics = this.agnibhaData()?.meterics;
    if (!metrics?.length) return;

    const doj = '23/06/2020';
    for (const metric of metrics) {
      if (metric.type === 'itExperience') {
        metric.count = this.commonService.getYearsOfExperience(doj);
      }
      if (metric.type === 'hoursOfSupport') {
        metric.count = this.commonService.getHoursOfSupport(doj);
      }
    }
  }
}
