import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { ContactMeFormComponent } from './contact-me-form.component';

describe('ContactMeFormComponent', () => {
  let component: ContactMeFormComponent;
  let fixture: ComponentFixture<ContactMeFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactMeFormComponent],
      providers: [provideHttpClient()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactMeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
