import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OriginalUrl } from './original-url';

describe('OriginalUrl', () => {
  let component: OriginalUrl;
  let fixture: ComponentFixture<OriginalUrl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OriginalUrl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OriginalUrl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
