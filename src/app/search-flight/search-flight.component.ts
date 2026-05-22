import { Component } from '@angular/core';
import { jsPDF } from 'jspdf';

interface Flight {
  id: string;
  sourceCity: string;
  sourceCode: string;
  destinationCity: string;
  destinationCode: string;
  departureDate: string; // yyyy-mm-dd, same format returned by <input type="date">
  basePrice: number;
  airline: string;
}

@Component({
  selector: 'app-search-flight',
  templateUrl: './search-flight.component.html',
  styleUrls: ['./search-flight.component.css']
})
export class SearchFlightComponent {
  readonly flightList: Flight[] = [
    {
      id: 'LONPAR2023-05-01',
      sourceCity: 'London',
      sourceCode: 'LON',
      destinationCity: 'Paris',
      destinationCode: 'PAR',
      departureDate: '2023-05-01',
      basePrice: 80000,
      airline: 'British Airways'
    },
    {
      id: 'BOMPAR2023-08-01',
      sourceCity: 'Bombay',
      sourceCode: 'BOM',
      destinationCity: 'Paris',
      destinationCode: 'PAR',
      departureDate: '2023-08-01',
      basePrice: 70000,
      airline: 'Air India'
    },
    {
      id: 'BOMPAR2023-08-01-SJ',
      sourceCity: 'Bombay',
      sourceCode: 'BOM',
      destinationCity: 'Paris',
      destinationCode: 'PAR',
      departureDate: '2023-08-01',
      basePrice: 85000,
      airline: 'SpiceJet'
    },
    {
      id: 'DELBAN2023-05-03',
      sourceCity: 'Delhi',
      sourceCode: 'DEL',
      destinationCity: 'Bangalore',
      destinationCode: 'BAN',
      departureDate: '2023-05-03',
      basePrice: 40000,
      airline: 'Jet Airways'
    }
  ];

  city1 = 'LON';
  city2 = 'PAR';
  datevalue = '2023-05-01';

  foundCities: Flight[] = [];
  showNoResult = false;

  selectedAirline = '';
  selecteddep_date = '';
  selectedbase_price = 0;

  firstPerson = '';
  secondPerson = '';
  firstChild = '';

  showCustomerForm = false;
  showViewConfirmationForm = false;
  ticketContent = '';
  selectedCustomers = '';

  onSearchFlights(): void {
    this.foundCities = this.flightList.filter((flight) =>
      flight.sourceCode === this.city1 &&
      flight.destinationCode === this.city2 &&
      flight.departureDate === this.datevalue
    );

    this.showNoResult = this.foundCities.length === 0;
    this.showCustomerForm = false;
    this.showViewConfirmationForm = false;
    this.ticketContent = '';
  }

  bookTickets(flight: Flight): void {
    this.showCustomerForm = true;
    this.showViewConfirmationForm = false;
    this.ticketContent = '';
    this.selectedAirline = flight.airline;
    this.selecteddep_date = flight.departureDate;
    this.selectedbase_price = flight.basePrice;
  }

  viewConfirmation(): void {
    const names = [this.firstPerson, this.secondPerson, this.firstChild]
      .map((name) => name.trim())
      .filter((name) => name.length > 0);

    this.selectedCustomers = names.join(', ');
    this.showViewConfirmationForm = true;
    this.showCustomerForm = false;
  }

  viewTicket(): void {
    this.ticketContent = [
      'Plane Ticket Purchase',
      `Booking date: ${this.selecteddep_date}`,
      `Guest name(s): ${this.selectedCustomers}`,
      `Price: ${this.formatPrice(this.selectedbase_price)}`,
      `Flight details: ${this.selectedAirline}`
    ].join('\n');
  }

  downloadTicket(): void {
    const doc = new jsPDF();
    const ticketLines = [
      'Plane Ticket Purchase',
      '',
      `Booking date: ${this.selecteddep_date}`,
      `Guest name(s): ${this.selectedCustomers}`,
      `Price: ${this.formatPrice(this.selectedbase_price)}`,
      `Flight details: ${this.selectedAirline}`
    ];

    doc.text(ticketLines, 10, 10);
    doc.save('Ticket.pdf');
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  }
}
