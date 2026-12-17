import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { PolicyTrackingComponent } from './policy-tracking.component';

describe('PolicyTrackingComponent', () => {
  let component: PolicyTrackingComponent;
  let fixture: ComponentFixture<PolicyTrackingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyTrackingComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyTrackingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
