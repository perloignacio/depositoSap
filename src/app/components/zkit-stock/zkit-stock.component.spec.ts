import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZkitStockComponent } from './zkit-stock.component';

describe('ZkitStockComponent', () => {
  let component: ZkitStockComponent;
  let fixture: ComponentFixture<ZkitStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZkitStockComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ZkitStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
