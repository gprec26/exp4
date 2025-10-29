import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dest.html',
  styleUrls: ['./dest.css']
})
export class Dest {
  selected: string = '';

  destinations: { [key: string]: string[] } = {
    Paris: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral'],
    Tokyo: ['Tokyo Tower', 'Shinjuku Gyoen', 'Asakusa Temple'],
    'New York': ['Statue of Liberty', 'Central Park', 'Times Square'],
    Dubai: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall']
  };

  destinationImages: { [key: string]: string } = {
    Paris: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/474000/474240-Left-Bank-Paris.jpg',
    Tokyo: 'https://media.cntraveller.com/photos/6343df288d5d266e2e66f082/16:9/w_2560%2Cc_limit/tokyoGettyImages-1031467664.jpeg',
    'New York': 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Lower_Manhattan_skyline_-_June_2017.jpg',
    Dubai: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Dubai_Skyline_2020.jpg'
  };

  selectDestination(destination: string) {
    this.selected = destination;
  }
}
