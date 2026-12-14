import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, signal } from '@angular/core';
import { Portfolio } from '../../../shared/interface/IAgnibhaProfile.interface';

@Component({
  selector: 'app-selected-project',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './selected-project.component.html',
  styleUrl: './selected-project.component.css'
})
export class SelectedProjectComponent implements OnInit, OnDestroy {
  @Input({ required: true }) portfolio!: Portfolio;
  @Output() closed = new EventEmitter<void>();
  readonly copied = signal(false);

  ngOnInit(): void {
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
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
