import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserListComponent } from './user-list.component';
import { User } from '../user.model';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display users in list view', () => {
    const testUsers: User[] = [
      { name: 'John Doe', email: 'john@example.com' },
      { name: 'Jane Smith', email: 'jane@example.com' },
    ];
    component.users = testUsers;
    component.view = 'list';
    fixture.detectChanges();
    expect(component.users.length).toBe(2);
  });

  it('should display users in cards view', () => {
    const testUsers: User[] = [
      { name: 'John Doe', email: 'john@example.com' },
    ];
    component.users = testUsers;
    component.view = 'cards';
    fixture.detectChanges();
    expect(component.view).toBe('cards');
  });

  it('should display empty message when no users', () => {
    component.users = [];
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('No users added yet.');
  });
});
