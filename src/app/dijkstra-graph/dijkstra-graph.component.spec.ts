import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DijkstraGraphComponent } from './dijkstra-graph.component';

describe('DijkstraGraphComponent', () => {
  let component: DijkstraGraphComponent;
  let fixture: ComponentFixture<DijkstraGraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DijkstraGraphComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DijkstraGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
