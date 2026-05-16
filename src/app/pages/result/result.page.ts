import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, CommonModule],
})
export class ResultPage implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}

  team: any;

  teams: any = {
    passionate: {
      name: 'Brazil 🇧🇷',
      emoji: '🔥',
      style: 'Passionate & Explosive',
      description: 'You live for the moment and love the energy of the crowd. Brazil\'s samba football and electric fans match your vibe perfectly!',
      city: 'Los Angeles & Miami',
      cityTip: 'Brazil fans throw the best street parties. Even without a ticket, the Fan Zones in Miami are legendary.',
      matches: 'Group Stage: Los Angeles, San Francisco',
    },
    tactical: {
      name: 'Germany 🇩🇪',
      emoji: '🧠',
      style: 'Tactical & Disciplined',
      description: 'You think before you act and love a good strategy. Germany\'s precision football and organised play is your perfect match.',
      city: 'New York & Boston',
      cityTip: 'Germany fans are passionate but organised — just like you. NYC Fan Zones are massive and well-run.',
      matches: 'Group Stage: New York, Philadelphia',
    },
    underdog: {
      name: 'Morocco 🇲🇦',
      emoji: '💪',
      style: 'Underdog & Fearless',
      description: 'You love a good story. Morocco shocked the world in 2022 and they\'re coming back for more. Perfect for someone who roots for the unexpected!',
      city: 'Toronto & Seattle',
      cityTip: 'Morocco\'s fans are some of the loudest at the tournament. You\'ll feel the energy even outside the stadium.',
      matches: 'Group Stage: Toronto, Seattle',
    },
    classic: {
      name: 'France 🇫🇷',
      emoji: '👑',
      style: 'Classic & Elegant',
      description: 'You appreciate quality and history. France has world-class players and a style that is both beautiful and effective. A true winner\'s choice.',
      city: 'Atlanta & Kansas City',
      cityTip: 'French fans bring style everywhere they go. Atlanta\'s Fan Zone is one of the biggest in the tournament.',
      matches: 'Group Stage: Atlanta, Kansas City',
    },
  };

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const type = params['type'] || 'passionate';
      this.team = this.teams[type];
    });
  }

  retake() {
    this.router.navigate(['/quiz']);
  }
}