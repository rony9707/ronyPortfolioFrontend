import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { SkillTemplateComponent } from './skill-template/skill-template.component';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
    selector: 'app-skills',
    imports: [
        SectionTitleComponent,
        IntersectionObserverDirective,
        SkillTemplateComponent,
    ],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  readonly skills = inject(AgnibhaDataService).skills;
}
