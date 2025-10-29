import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dest } from './dest';

describe('Dest', () => {
  let component: Dest;
  let fixture: ComponentFixture<Dest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
