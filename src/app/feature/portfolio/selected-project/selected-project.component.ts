import { CommonModule, DatePipe } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, inject, Input, OnDestroy, OnInit, Output, signal } from '@angular/core';
import { Portfolio } from '../../../shared/interface/IAgnibhaProfile.interface';

@Component({
    selector: 'app-selected-project',
    imports: [CommonModule, DatePipe],
    templateUrl: './selected-project.component.html',
    styleUrl: './selected-project.component.css'
})
export class SelectedProjectComponent implements OnInit, OnDestroy {
  @Input({ required: true }) portfolio!: Portfolio;
  @Output() closed = new EventEmitter<void>();
  readonly copied = signal(false);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private scrollContainer: HTMLElement | null = null;
  private previousScrollOverflow = '';
  private previousBodyOverflow = '';

  ngOnInit(): void {
    document.body.appendChild(this.elementRef.nativeElement);
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    this.scrollContainer = document.querySelector<HTMLElement>('.overflow-y-scroll');
    if (this.scrollContainer) {
      this.previousScrollOverflow = this.scrollContainer.style.overflowY;
      this.scrollContainer.style.overflowY = 'hidden';
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = this.previousBodyOverflow;
    if (this.scrollContainer) {
      this.scrollContainer.style.overflowY = this.previousScrollOverflow;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  close(): void {
    this.closed.emit();
  }

  technologies(): string[] {
    return this.portfolio?.technologiesUsed
      ?.split(',')
      .map((technology) => technology.trim())
      .filter(Boolean) ?? [];
  }

  async copyInstallCommand(): Promise<void> {
    if (!this.portfolio.npmInstallCMD) return;

    await navigator.clipboard.writeText(this.portfolio.npmInstallCMD);
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1800);
  }
}
