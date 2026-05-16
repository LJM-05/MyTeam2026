import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonButtons, IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonButtons, IonHeader, IonToolbar, IonTitle, CommonModule],
})
export class ResultPage implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}

  allTeams: any = {
    passionate: [
      {
        flag: '🇧🇷', name: 'Brazil', emoji: '🔥', style: 'Passionate & Explosive',
        description: 'You live for the moment and love the energy of the crowd. Brazil\'s samba football and electric fans match your vibe perfectly!',
        city: 'Los Angeles & Miami', cityTip: 'Brazil fans throw the best street parties. Even without a ticket, the Fan Zones in Miami are legendary.',
        matches: 'Group Stage: Los Angeles, San Francisco',
        player: { name: 'Vinicius Jr.', number: 7, role: 'Forward' },
        facts: ['🏆 Won the World Cup 5 times — more than any other nation', '⚽ Known for their attacking, creative style of play', '🌍 Has qualified for every single World Cup in history'],
      },
      {
        flag: '🇦🇷', name: 'Argentina', emoji: '💫', style: 'Passionate & Legendary',
        description: 'Defending World Cup champions! Argentina\'s passionate fanbase and attacking football make every game an event.',
        city: 'Dallas & New York', cityTip: 'Argentina fans are legendary — expect singing, flags, and pure passion everywhere they go.',
        matches: 'Group Stage: Dallas, New York',
        player: { name: 'Lautaro Martínez', number: 22, role: 'Forward' },
        facts: ['🏆 2022 World Cup Champions — the best team in the world right now', '🐐 Home of football legends across generations', '📣 Known for having the most passionate fans in the world'],
      },
      {
        flag: '🇲🇽', name: 'Mexico', emoji: '🌮', style: 'Passionate & Electric',
        description: 'As a host nation, Mexico will have incredible home support. The atmosphere at their games will be absolutely electric!',
        city: 'Mexico City & Guadalajara', cityTip: 'Mexico is a host nation — the entire country will be celebrating. Fan zones will be massive!',
        matches: 'Group Stage: Mexico City, Guadalajara',
        player: { name: 'Santiago Giménez', number: 9, role: 'Forward' },
        facts: ['🏠 One of three host nations for 2026', '📣 Famous for the "El Grito" — the loudest chant in football', '⚽ Has qualified for the World Cup Round of 16 seven times in a row'],
      },
    ],
    tactical: [
      {
        flag: '🇩🇪', name: 'Germany', emoji: '🧠', style: 'Tactical & Disciplined',
        description: 'You think before you act and love a good strategy. Germany\'s precision football and organised play is your perfect match.',
        city: 'New York & Philadelphia', cityTip: 'Germany fans are passionate but organised — just like you. NYC Fan Zones are massive and well-run.',
        matches: 'Group Stage: New York, Philadelphia',
        player: { name: 'Jamal Musiala', number: 10, role: 'Midfielder' },
        facts: ['🏆 4-time World Cup winners with a legacy of consistency', '🤖 Famous for their tactical discipline and teamwork', '📊 Has reached the semi-finals more than any other team'],
      },
      {
        flag: '🇪🇸', name: 'Spain', emoji: '🎯', style: 'Tactical & Beautiful',
        description: 'Spain\'s tiki-taka style is pure tactical genius. If you love smart, controlled football, Spain is your team.',
        city: 'Los Angeles & San Francisco', cityTip: 'Spanish fans bring a festival atmosphere. Expect flamenco, great food, and passionate support.',
        matches: 'Group Stage: Los Angeles, San Francisco',
        player: { name: 'Pedri', number: 8, role: 'Midfielder' },
        facts: ['🏆 Won the World Cup in 2010 with beautiful passing football', '🎨 Invented the tiki-taka style that changed football forever', '⭐ Consistently produces the best midfielders in the world'],
      },
      {
        flag: '🇯🇵', name: 'Japan', emoji: '⚡', style: 'Tactical & Fearless',
        description: 'Japan combines incredible discipline with fearless attacking play. A perfect match for someone who loves smart, organised football.',
        city: 'Seattle & Vancouver', cityTip: 'Japanese fans are famous for cleaning up after matches — the most respectful fans in the world.',
        matches: 'Group Stage: Seattle, Vancouver',
        player: { name: 'Takefusa Kubo', number: 10, role: 'Forward' },
        facts: ['🌟 Shocked Germany and Spain in the 2022 World Cup group stage', '🧹 Japanese fans are famous for cleaning up stadiums after games', '📈 The fastest improving football nation in Asia'],
      },
    ],
    underdog: [
      {
        flag: '🇲🇦', name: 'Morocco', emoji: '💪', style: 'Underdog & Fearless',
        description: 'You love a good story. Morocco shocked the world in 2022 and they\'re coming back for more!',
        city: 'Toronto & Seattle', cityTip: 'Morocco\'s fans are some of the loudest at the tournament. You\'ll feel the energy even outside the stadium.',
        matches: 'Group Stage: Toronto, Seattle',
        player: { name: 'Achraf Hakimi', number: 2, role: 'Defender' },
        facts: ['🌟 First African nation to reach a World Cup semi-final in 2022', '🛡️ One of the best defensive teams in the world', '🔥 Their fans create the most electric atmosphere in the stadium'],
      },
      {
        flag: '🇺🇸', name: 'USA', emoji: '🦅', style: 'Underdog & Hungry',
        description: 'As a host nation, USA will have massive home support and something to prove. The perfect underdog story!',
        city: 'New York & Los Angeles', cityTip: 'USA fans will be everywhere as a host nation. This could be their breakthrough World Cup!',
        matches: 'Group Stage: New York, Los Angeles',
        player: { name: 'Christian Pulisic', number: 10, role: 'Forward' },
        facts: ['🏠 One of three host nations for 2026', '📈 The fastest growing football market in the world', '🌟 Has a generation of talented young players ready to shine'],
      },
      {
        flag: '🇰🇷', name: 'South Korea', emoji: '🔴', style: 'Underdog & Relentless',
        description: 'South Korea never gives up. Their relentless energy and never-say-die attitude make every game exciting!',
        city: 'Los Angeles & Seattle', cityTip: 'Korean fans travel in huge numbers and create incredible atmospheres with their red shirts.',
        matches: 'Group Stage: Los Angeles, Seattle',
        player: { name: 'Son Heung-min', number: 7, role: 'Forward' },
        facts: ['🌟 Reached the semi-finals as hosts in 2002 — one of the biggest upsets ever', '❤️ The "Red Devils" fanbase is one of the most organised in the world', '⚡ Known for their incredible fitness and never giving up'],
      },
    ],
    classic: [
      {
        flag: '🇫🇷', name: 'France', emoji: '👑', style: 'Classic & Elegant',
        description: 'You appreciate quality and history. France has world-class players and a style that is both beautiful and effective.',
        city: 'Atlanta & Kansas City', cityTip: 'French fans bring style everywhere they go. Atlanta\'s Fan Zone is one of the biggest in the tournament.',
        matches: 'Group Stage: Atlanta, Kansas City',
        player: { name: 'Kylian Mbappé', number: 10, role: 'Forward' },
        facts: ['🏆 2-time World Cup champions, 1998 and 2018', '⭐ Home to some of the most talented players in the world', '🎨 Known for their elegant and effective style of play'],
      },
      {
        flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', name: 'England', emoji: '🦁', style: 'Classic & Determined',
        description: 'It\'s coming home! England\'s passionate fanbase and attacking football make them one of the most exciting teams to follow.',
        city: 'Miami & Atlanta', cityTip: 'England fans travel in massive numbers and bring incredible atmosphere. Expect lots of singing!',
        matches: 'Group Stage: Miami, Atlanta',
        player: { name: 'Jude Bellingham', number: 10, role: 'Midfielder' },
        facts: ['🏆 Won the World Cup in 1966 — and they\'ve been dreaming about it ever since', '📣 Known for having the most passionate and vocal fans', '⭐ Has one of the most talented generations of players in their history'],
      },
      {
        flag: '🇵🇹', name: 'Portugal', emoji: '🌟', style: 'Classic & Star-Powered',
        description: 'Portugal plays with flair and has star quality throughout the squad. Perfect for someone who appreciates talent and style.',
        city: 'Kansas City & Boston', cityTip: 'Portuguese fans are incredibly passionate and create a festival atmosphere wherever they go.',
        matches: 'Group Stage: Kansas City, Boston',
        player: { name: 'Bruno Fernandes', number: 8, role: 'Midfielder' },
        facts: ['🌟 Home to some of the most technically gifted players in the world', '🏆 Won Euro 2016 and the UEFA Nations League', '⚽ Known for producing world-class players generation after generation'],
      },
    ],
  };

  team: any = null;
  teamType: string = '';

  ngOnInit() {
  const type = this.route.snapshot.queryParamMap.get('type') || 'passionate';
  this.teamType = type;
  const options = this.allTeams[type];
  this.team = options[Math.floor(Math.random() * options.length)];
}

  retake() {
    this.router.navigate(['/quiz']);
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  exploreCities() {
    this.router.navigate(['/cities'], {
      queryParams: {
        type: this.teamType,
        team: this.team.name
      }
    });
  }

  shared = false;

  shareResult() {
  const text = `I just found my 2026 World Cup team! I got ${this.team.flag} ${this.team.name} — ${this.team.style}. Find your team at MyTeam2026!`;
  navigator.clipboard.writeText(text);
  this.shared = true;
  setTimeout(() => this.shared = false, 2000);
}
}