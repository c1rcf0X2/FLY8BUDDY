import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { SearchFlightComponent } from './search-flight.component';

describe('SearchFlightComponent', () => {
  let component: SearchFlightComponent;
  let fixture: ComponentFixture<SearchFlightComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [SearchFlightComponent]
    });
    fixture = TestBed.createComponent(SearchFlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should find matching flights', () => {
    component.city1 = 'LON';
    component.city2 = 'PAR';
    component.datevalue = '2023-05-01';
    component.onSearchFlights();

    expect(component.foundCities.length).toBe(1);
    expect(component.showNoResult).toBeFalse();
  });
});
