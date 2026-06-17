import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FTRHeaderComponent } from './ftrheader.component';

describe('FTRHeaderComponent', () => {
  let component: FTRHeaderComponent;
  let fixture: ComponentFixture<FTRHeaderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FTRHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FTRHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
