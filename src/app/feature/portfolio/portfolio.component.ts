import { Component, computed, inject, signal } from '@angular/core';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { IntersectionObserverDirective } from '../../shared/directive/intersection-observer.directive';
import { PortfolioTemplateComponent } from './portfolio-template/portfolio-template.component';
import { AgnibhaDataService } from '../../core/services/agnibhaData/agnibha-data.service';
import { Portfolio } from '../../shared/interface/IAgnibhaProfile.interface';
import { SelectedProjectComponent } from './selected-project/selected-project.component';

@Component({
    selector: 'app-portfolio',
    imports: [
        SectionTitleComponent,
        IntersectionObserverDirective,
        PortfolioTemplateComponent,
        SelectedProjectComponent,
    ],
    templateUrl: './portfolio.component.html',
    styleUrl: './portfolio.component.css'
})
export class PortfolioComponent {
  readonly portfolios = inject(AgnibhaDataService).portfolios;
  selectedType = signal<'All' | string>('All');
  selectedPortfolio = signal<Portfolio | null>(null);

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

  openPortfolio(portfolio: Portfolio): void {
    this.selectedPortfolio.set(portfolio);
  }

  closePortfolio(): void {
    this.selectedPortfolio.set(null);
  }
}
