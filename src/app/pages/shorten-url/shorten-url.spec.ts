import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortenUrl } from './shorten-url';

describe('ShortenUrl', () => {
  let component: ShortenUrl;
  let fixture: ComponentFixture<ShortenUrl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortenUrl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortenUrl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
