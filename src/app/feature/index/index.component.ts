import { Component, computed, inject } from '@angular/core';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [],
  templateUrl: './index.component.html',
  styleUrl: './index.component.css',
})
export class IndexComponent {
  readonly videoBg = computed(
    () => inject(AgnibhaDataService).info()[12]?.value ?? '',
  );
}
