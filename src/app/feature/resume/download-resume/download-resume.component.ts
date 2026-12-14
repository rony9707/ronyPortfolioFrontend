import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-download-resume',
    imports: [],
    templateUrl: './download-resume.component.html',
    styleUrl: './download-resume.component.css'
})
export class DownloadResumeComponent {

  @Input() resumeDownloadLink?: string;

  download(): void {
    const fileDate = new Date();
    fileDate.setDate(fileDate.getDate() - 7);
    const day = String(fileDate.getDate()).padStart(2, '0');
    const month = String(fileDate.getMonth() + 1).padStart(2, '0');
    const year = fileDate.getFullYear();

    this.triggerDownload(
      'assets/Agnibha_Chowdhury_Resume.pdf',
      `Agnibha_Chowdhury_Resume_${day}${month}${year}.pdf`
    );
  }

  private triggerDownload(url: string, filename: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

}
