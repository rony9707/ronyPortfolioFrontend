import { Component, computed, inject, signal } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { PortfolioTemplateComponent } from './portfolio-template/portfolio-template.component';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    SectionTitleComponent,
    IntersectionObserverDirective,
    PortfolioTemplateComponent,
  ],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  readonly portfolios = inject(AgnibhaDataService).portfolios;
  selectedType = signal<'All' | string>('All');

  uniqueTypes = computed(() => {
    const types = this.portfolios().map((p) => p.type);
    return [...new Set(types)];
  });

  filteredPortfolios = computed(() => {
    const type = this.selectedType();
    const list = this.portfolios();
    return type === 'All' ? list : list.filter((p) => p.type === type);
  });

  filterPortfolios(type: string) {
    this.selectedType.set(type);
  }
}
