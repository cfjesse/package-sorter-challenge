import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageTable } from './package-table';

describe('PackageTable', () => {
  let component: PackageTable;
  let fixture: ComponentFixture<PackageTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackageTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
