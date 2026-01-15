import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FromUtils } from '../../../utils/form-utils';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-register-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './register-page.html',
})

export class RegisterPage {

  fb= inject(FormBuilder);
  formUtils = FromUtils;
  myForm: FormGroup = this.fb.group({

    name:['',[Validators.required, Validators.pattern(FromUtils.namePattern)]],
    email:[
      '',
      [Validators.required ,Validators.pattern(FromUtils.emailPattern)],
      [FromUtils.checkingServerResponse]], 
    username:['', [Validators.required,Validators.minLength(6),Validators.pattern(FromUtils.notOnlySpacesPattern), FromUtils.notStrider]],
    password:['',[Validators.required,Validators.minLength(6)]],
    confirmPassword:['',Validators.required],    
  },
  {
    validators: [
    FromUtils.isFieldOneEqualFieldTwo('password','confirmPassword')
    ]
  }
);
onSubmit(){
  this.myForm.markAllAsTouched();
  console.log(this.myForm.value);
}

}
  