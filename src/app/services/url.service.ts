import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'C:/Users/Gayathri/Projects/shortify-ui/src/environments/environment';


@Injectable({
  providedIn: 'root',
})
export class UrlService {

    private apiUrl = environment.apiUrl;


  private baseUrl = 'http://localhost:8080/api/v1/url';

  constructor(private http: HttpClient) {}

  // POST: create short URL
  shortenUrl(longUrl: string, captcha: string) {
  return this.http.post<any>(
    'http://localhost:8080/api/v1/url/shorten',
    {
      originalurl: longUrl,
      captcha: captcha
    },
    {
      withCredentials: true   // 🔥 REQUIRED
    }
  );
}


  // GET: redirect / fetch original URL
  getOriginalUrl(shortCode: string) {
  return this.http.get(
    `http://localhost:8080/api/v1/url/${shortCode}/details`,
    { responseType: 'text' }
  );
}



  generateCaptcha() {
  return this.http.get(
    'http://localhost:8080/api/v1/captcha',
    {
      responseType: 'text',
      withCredentials: true   // 🔥 REQUIRED
    }
  );
}


}
