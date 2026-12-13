import {
  ChangeDetectionStrategy,
  Component,
  computed,
  EventEmitter,
  inject,
  input,
  Output,
} from '@angular/core';
import { ProfileInformationComponent } from './profile-information/profile-information.component';
import { NavigationButtonsComponent } from './navigation-buttons/navigation-buttons.component';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ProfileInformationComponent, NavigationButtonsComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  activeSection = input<string>('indexSection');

  private dataService = inject(AgnibhaDataService);
  readonly socialLinks = this.dataService.socialLinks;
  readonly pfp = computed(() => this.dataService.info()[9]?.value ?? '');

  @Output() closeSidebarEvent = new EventEmitter<boolean>();

  closeSidebar(): void {
    this.closeSidebarEvent.emit(false);
  }
}
