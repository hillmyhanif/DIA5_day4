import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html'
})
export class UserFormComponent {
  @Input() title: string = 'Add User'; // Input from parent
  @Output() userCreated = new EventEmitter<any>(); // Output to parent
  
  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      username: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      // Emit the form data to parent
      this.userCreated.emit(this.userForm.value);
      // Reset form
      this.userForm.reset();
    }
  }

  // Listen to form changes
  ngOnInit() {
    this.userForm.valueChanges.subscribe(val => {
      console.log('Form value changed:', val);
    });
  }
}