import { JsonPipe } from '@angular/common';
import { Component,inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, } from '@angular/forms';
import { FromUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-switches-page',
  imports: [JsonPipe, ReactiveFormsModule ],
  templateUrl: './switches-page.html',
})
export class SwitchesPage {

  private fb= inject(FormBuilder);
  formUtils = FromUtils;

  myForm: FormGroup = this.fb.group({
      gender: [null, Validators.required],
      wantNotifications: [true],
      termAndConditions: [true, Validators.requiredTrue],
      
  });
onSubmit() {
  this.myForm.markAllAsTouched();
  console.log(this.myForm.value);
} 
}
