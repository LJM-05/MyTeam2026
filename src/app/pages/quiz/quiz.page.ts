import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonProgressBar, ViewWillEnter } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonProgressBar, CommonModule],
})
export class QuizPage implements ViewWillEnter {
  constructor(private router: Router) {}

  currentQuestion = 0;
  scores = { passionate: 0, tactical: 0, underdog: 0, classic: 0 };

  ionViewWillEnter() {
    this.currentQuestion = 0;
    this.scores = { passionate: 0, tactical: 0, underdog: 0, classic: 0 };
  }

  questions = [
    {
      question: 'What kind of person are you?',
      options: [
        { text: '😎 Cool and steady under pressure', type: 'tactical' },
        { text: '🔥 Passionate and love taking risks', type: 'passionate' },
        { text: '🧠 Smart and strategic thinker', type: 'tactical' },
        { text: '🤝 Team player, no ego', type: 'underdog' },
      ],
    },
    {
      question: 'At the World Cup, you are most excited about?',
      options: [
        { text: '🏟️ The insane stadium atmosphere', type: 'passionate' },
        { text: '🍜 Exploring local food and culture', type: 'classic' },
        { text: '🎉 Celebrating with strangers', type: 'passionate' },
        { text: '📸 Taking amazing photos', type: 'classic' },
      ],
    },
    {
      question: 'Last minute, your team is losing 1-0. You?',
      options: [
        { text: '😰 Too nervous to watch', type: 'classic' },
        { text: '📣 Stand up and scream support', type: 'passionate' },
        { text: '😌 Trust the tactics, stay calm', type: 'tactical' },
        { text: '🙏 Hug a stranger and pray', type: 'underdog' },
      ],
    },
    {
      question: 'Which jersey style do you like?',
      options: [
        { text: '⚪ Classic simple colours', type: 'classic' },
        { text: '🌈 Bold and loud patterns', type: 'passionate' },
        { text: '🖤 Dark and sleek', type: 'tactical' },
        { text: '💛 Bright underdog colours', type: 'underdog' },
      ],
    },
    {
      question: 'You prefer to support?',
      options: [
        { text: '👑 A top 5 ranked powerhouse', type: 'classic' },
        { text: '💪 The underdog nobody believes in', type: 'underdog' },
        { text: '⭐ A team with one superstar', type: 'passionate' },
        { text: '🤖 A perfectly drilled machine', type: 'tactical' },
      ],
    },
    {
      question: 'In a new city, you usually?',
      options: [
        { text: '🗺️ Plan everything in advance', type: 'tactical' },
        { text: '🚶 Wander and see what happens', type: 'underdog' },
        { text: '👥 Ask locals for tips', type: 'passionate' },
        { text: '🎊 Find the most crowded place', type: 'classic' },
      ],
    },
  ];

  selectAnswer(type: string) {
    this.scores[type as keyof typeof this.scores]++;
    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++;
    } else {
      this.goToResult();
    }
  }

  goToResult() {
    const result = Object.entries(this.scores).reduce((a, b) =>
      a[1] > b[1] ? a : b
    )[0];
    this.router.navigate(['/result'], { queryParams: { type: result } });
  }

  get progress() {
    return (this.currentQuestion + 1) / this.questions.length;
  }
}