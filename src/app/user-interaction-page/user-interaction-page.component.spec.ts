import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserInteractionPageComponent } from './user-interaction-page.component';

describe('UserInteractionPageComponent', () => {
  let component: UserInteractionPageComponent;
  let fixture: ComponentFixture<UserInteractionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserInteractionPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserInteractionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
