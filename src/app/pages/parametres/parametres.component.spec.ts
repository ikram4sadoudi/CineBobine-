import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ParametresPage } from './parametres.component';  

describe('ParametresComponent', () => {
  let component: ParametresPage;  
  let fixture: ComponentFixture<ParametresPage>; 

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ParametresPage],  
    }).compileComponents();

    fixture = TestBed.createComponent(ParametresPage); 
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});