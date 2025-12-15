import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UrlService } from '../../services/url.service';

@Component({
  selector: 'app-expand-url',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './original-url.html',
  styleUrl: './original-url.css',
})
export class OriginalUrl {

  shortUrl = '';
  originalUrl = '';
  showResult = false;

  constructor(private urlService: UrlService) {}

  getOriginalUrl() {
    if (!this.shortUrl) {
      alert('Please enter short URL');
      return;
    }

    // extract short code if full URL is entered
    const shortCode = this.shortUrl.split('/').pop()!;

    this.urlService.getOriginalUrl(shortCode).subscribe({
      next: (res: string) => {
        this.originalUrl = res;
        this.showResult = true;
      },
      error: () => {
        alert('Invalid or expired short URL');
      }
    });
  }
}
