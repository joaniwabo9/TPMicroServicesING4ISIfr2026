import { Component } from '@angular/core';
import { CalculatorService } from '../services/calculator.service';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css']
})
export class CalculatorComponent {
  a: number = 0;
  b: number = 0;

  selectedOperation: string = 'all';

  operations = [
    { value: 'add',       label: 'Addition (+)' },
    { value: 'sub',       label: 'Soustraction (-)' },
    { value: 'mult',      label: 'Multiplication (×)' },
    { value: 'div',       label: 'Division (÷)' },
    { value: 'composite', label: 'Toutes les opérations' },
  ];

  result: any = null;
  resultLabel: string = '';
  errorMsg: string = '';

  constructor(private readonly calculatorService: CalculatorService) {}

  calculate(): void {
    this.result = null;
    this.errorMsg = '';

    switch (this.selectedOperation) {
      case 'add':
        this.resultLabel = 'Addition';
        this.calculatorService.add(this.a, this.b).subscribe({
          next: data => this.result = data,
          error: () => this.errorMsg = 'Erreur lors du calcul'
        });
        break;

      case 'sub':
        this.resultLabel = 'Soustraction';
        this.calculatorService.sub(this.a, this.b).subscribe({
          next: data => this.result = data,
          error: () => this.errorMsg = 'Erreur lors du calcul'
        });
        break;

      case 'mult':
        this.resultLabel = 'Multiplication';
        this.calculatorService.mult(this.a, this.b).subscribe({
          next: data => this.result = data,
          error: () => this.errorMsg = 'Erreur lors du calcul'
        });
        break;

      case 'div':
        this.resultLabel = 'Division';
        this.calculatorService.div(this.a, this.b).subscribe({
          next: data => this.result = data,
          error: () => this.errorMsg = 'Erreur lors du calcul (division par zéro ?)'
        });
        break;

      case 'composite':
        this.resultLabel = 'Toutes les opérations';
        this.calculatorService.composite(this.a, this.b).subscribe({
          next: data => this.result = data,
          error: () => this.errorMsg = 'Erreur composite'
        });
        break;
    }
  }

  isComposite(): boolean {
    return this.selectedOperation === 'composite';
  }
}
