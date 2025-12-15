import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { OriginalUrl } from './pages/original-url/original-url';
import { ShortenUrl } from './pages/shorten-url/shorten-url';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'originalUrl', component: OriginalUrl },
    { path: 'shortUrl', component: ShortenUrl },
    { path: '**', redirectTo: '' }
];
