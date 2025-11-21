import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mygridtable } from './mygridtable';

describe('Mygridtable', () => {
  let component: Mygridtable;
  let fixture: ComponentFixture<Mygridtable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mygridtable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mygridtable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
