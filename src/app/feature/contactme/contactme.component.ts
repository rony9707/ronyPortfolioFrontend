import { Component, inject } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { AddressComponent } from './address/address.component';
import { ContactMeFormComponent } from './contact-me-form/contact-me-form.component';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
    selector: 'app-contactme',
    imports: [
        SectionTitleComponent,
        IntersectionObserverDirective,
        AddressComponent,
        ContactMeFormComponent,
    ],
    templateUrl: './contactme.component.html',
    styleUrl: './contactme.component.css'
})
export class ContactmeComponent {
  readonly agnibhaData = inject(AgnibhaDataService).profile;
}
