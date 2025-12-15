import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UrlService } from '../../services/url.service';

@Component({
  selector: 'app-shorten-url',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shorten-url.html',
  styleUrl: './shorten-url.css',
})
export class ShortenUrl {

  longUrl = '';
  shortUrl = '';

  captcha = '';
  captchaInput = '';

  showCaptcha = false;
  showResult = false;

  constructor(private urlService: UrlService) {}

  verifyUrl() {
    if (!this.longUrl) {
      alert('Please enter a URL');
      return;
    }

    this.urlService.generateCaptcha().subscribe({
      next: (captcha: string) => {
        this.captcha = captcha;
        this.showCaptcha = true;
      },
      error: () => alert('Failed to generate captcha')
    });
  }

  generateShortUrl() {
    if (!this.captchaInput) {
      alert('Please enter captcha');
      return;
    }

    this.urlService.shortenUrl(
      this.longUrl,
      this.captchaInput
    ).subscribe({
      next: (res) => {
        this.shortUrl = res.shortUrl;
        this.showResult = true;
      },
      error: () => {
        alert('Invalid captcha or failed to shorten URL');
      }
    });
  }
}



