import { Component, computed, inject } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { ResumeSummaryComponent } from './resume-summary/resume-summary.component';
import { ResumeEducationComponent } from './resume-education/resume-education.component';
import { ResumeProExperienceComponent } from './resume-pro-experience/resume-pro-experience.component';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
    selector: 'app-resume',
    imports: [
        SectionTitleComponent,
        ResumeSummaryComponent,
        ResumeEducationComponent,
        ResumeProExperienceComponent,
        IntersectionObserverDirective,
    ],
    templateUrl: './resume.component.html',
    styleUrl: './resume.component.css'
})
export class ResumeComponent {
  private dataService = inject(AgnibhaDataService);
  readonly agnibhaData = this.dataService.profile;
  readonly experience = this.dataService.experiences;
  readonly resumeDownloadLink = computed(
    () => this.dataService.info()[11]?.value,
  );
}
