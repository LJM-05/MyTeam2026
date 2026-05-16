import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cities',
  templateUrl: './cities.page.html',
  styleUrls: ['./cities.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButton, CommonModule],
})
export class CitiesPage implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}

  teamName = '';
  cities: any[] = [];

  allCities: any = {
    passionate: [
      {
        name: 'Los Angeles',
        emoji: '🌴',
        country: 'USA',
        description: 'The city of stars hosts some of the most exciting group stage matches. Brazil fans will light up SoFi Stadium.',
        stadium: 'SoFi Stadium',
        capacity: '70,000',
        mustSee: 'Santa Monica Beach, Hollywood Walk of Fame, Griffith Observatory',
        fanZone: 'LA Live Entertainment District',
      },
      {
        name: 'Miami',
        emoji: '🌊',
        country: 'USA',
        description: 'Miami\'s vibrant Latin culture makes it the perfect home for Brazil\'s passionate fanbase. Expect street parties everywhere!',
        stadium: 'Hard Rock Stadium',
        capacity: '65,000',
        mustSee: 'South Beach, Little Havana, Wynwood Walls',
        fanZone: 'Bayfront Park',
      },
    ],
    tactical: [
      {
        name: 'New York',
        emoji: '🗽',
        country: 'USA',
        description: 'The biggest city in the USA brings the biggest atmosphere. Germany fans will find a massive and well-organised fan scene.',
        stadium: 'MetLife Stadium',
        capacity: '82,500',
        mustSee: 'Central Park, Times Square, Brooklyn Bridge',
        fanZone: 'Hudson Yards',
      },
      {
        name: 'Philadelphia',
        emoji: '🔔',
        country: 'USA',
        description: 'The city of brotherly love is known for passionate sports fans. A perfect match for Germany\'s disciplined style.',
        stadium: 'Lincoln Financial Field',
        capacity: '69,000',
        mustSee: 'Liberty Bell, Old City, Reading Terminal Market',
        fanZone: 'Penn\'s Landing',
      },
    ],
    underdog: [
      {
        name: 'Toronto',
        emoji: '🍁',
        country: 'Canada',
        description: 'Canada\'s biggest city is incredibly diverse and welcoming. Morocco fans will feel right at home in this multicultural hub.',
        stadium: 'BMO Field',
        capacity: '45,000',
        mustSee: 'CN Tower, Distillery District, Kensington Market',
        fanZone: 'Nathan Phillips Square',
      },
      {
        name: 'Seattle',
        emoji: '☕',
        country: 'USA',
        description: 'Seattle\'s passionate sports culture and stunning scenery make it a must-visit. Perfect for Morocco\'s fearless fanbase.',
        stadium: 'Lumen Field',
        capacity: '68,000',
        mustSee: 'Pike Place Market, Space Needle, Chihuly Garden',
        fanZone: 'Seattle Center',
      },
    ],
    classic: [
      {
        name: 'Atlanta',
        emoji: '🍑',
        country: 'USA',
        description: 'Atlanta is one of the fastest growing cities in the USA with one of the biggest stadiums in the world. France fans will love it.',
        stadium: 'Mercedes-Benz Stadium',
        capacity: '75,000',
        mustSee: 'Georgia Aquarium, Martin Luther King Jr. Site, Ponce City Market',
        fanZone: 'Centennial Olympic Park',
      },
      {
        name: 'Kansas City',
        emoji: '🎷',
        country: 'USA',
        description: 'Known for its jazz, BBQ, and passionate sports fans. A hidden gem of the World Cup that France fans will love.',
        stadium: 'Arrowhead Stadium',
        capacity: '76,000',
        mustSee: 'Country Club Plaza, Nelson-Atkins Museum, Jazz District',
        fanZone: 'Power & Light District',
      },
    ],
  };

  ngOnInit() {
    const type = this.route.snapshot.queryParamMap.get('type') || 'passionate';
    this.teamName = this.route.snapshot.queryParamMap.get('team') || 'Your Team';
    this.cities = this.allCities[type];
  }

  goBack() {
    this.router.navigate(['/result'], { queryParams: { type: this.route.snapshot.queryParamMap.get('type') } });
  }
}