import { Component } from '@angular/core';

@Component({
  selector: 'app-flight-list',
  templateUrl: './flight-list.component.html',
  styleUrls: ['./flight-list.component.css']
})
export class FlightListComponent {

  availableflights:any[]=
    [{ID:"dom1",origin:"San Diego",destination:"San Fransisco",date:"2023-11-06",price:"184",airline:"United Airlines" },

    { ID:"intl1",origin:"Los Angeles",destination:"Tokyo",date:"2023-09-01",price:"1353",airline:"Japan Airlines"},
    
    { ID:"dom2",origin:"Chicago",destination:"Miami",date:"2023-10-15",price:"341",airline:"American Airlines"},
    
    { ID:"intl2",origin:"San Fransisco",destination:"Sydney",date:"2023-11-04",price:"1132",airline:"Fiji Airways" }];
  
}
