/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { SleepImgComponent } from './sleepImg.component';

describe('SleepImgComponent', () => {
  let component: SleepImgComponent;
  let fixture: ComponentFixture<SleepImgComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SleepImgComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SleepImgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
