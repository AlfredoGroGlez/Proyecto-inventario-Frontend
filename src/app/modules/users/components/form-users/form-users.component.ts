import { Component, model } from '@angular/core';

@Component({
  selector: 'app-form-users',
  standalone: true,
  imports: [],
  templateUrl: './form-users.component.html',
  styleUrl: './form-users.component.css'
})
export class FormUsersComponent {
  visibleModalInput = model.required<boolean>();

  constructor() { 

  }

  closeModal() {
    this.visibleModalInput.set(false);
  }
}
