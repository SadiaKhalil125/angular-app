import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserFormComponent } from './user-form.component';

describe('UserFormComponent', () => {
  let component: UserFormComponent;
  let fixture: ComponentFixture<UserFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit userAdded event when form is submitted with valid data', () => {
    spyOn(component.userAdded, 'emit');
    component.form.patchValue({ name: 'John Doe', email: 'john@example.com' });
    component.onSubmit();
    expect(component.userAdded.emit).toHaveBeenCalledWith({ name: 'John Doe', email: 'john@example.com' });
  });

  it('should not emit if form is invalid', () => {
    spyOn(component.userAdded, 'emit');
    component.onSubmit();
    expect(component.userAdded.emit).not.toHaveBeenCalled();
  });
});
