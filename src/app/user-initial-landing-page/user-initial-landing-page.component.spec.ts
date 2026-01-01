import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserInitialLandingPageComponent } from './user-initial-landing-page.component';

describe('UserInitialLandingPageComponent', () => {
  let component: UserInitialLandingPageComponent;
  let fixture: ComponentFixture<UserInitialLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserInitialLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserInitialLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
