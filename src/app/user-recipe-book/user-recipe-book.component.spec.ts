import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserRecipeBookComponent } from './user-recipe-book.component';

describe('UserRecipeBookComponent', () => {
  let component: UserRecipeBookComponent;
  let fixture: ComponentFixture<UserRecipeBookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserRecipeBookComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserRecipeBookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
