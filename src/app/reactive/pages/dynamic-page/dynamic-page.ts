import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule, FormArray, FormControl } from '@angular/forms';
import { FromUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './dynamic-page.html',
})
export class DynamicPage {

  private fb= inject(FormBuilder);
  formUtils = FromUtils;

  myForm: FormGroup = this.fb.group({
    name: ['',[Validators.required, Validators.minLength(3)]],
    favoriteGames: this.fb.array([
      ['Metal Gear', Validators.required],
      ['Death Stranding', Validators.required],
    ],
  Validators.minLength(2)
  ),
  });

newFavorite = new FormControl ('', Validators.required);

get favoriteGames(){
  return this.myForm.get('favoriteGames') as FormArray; 
}

onAddToFavorite() {
  if( this.newFavorite.invalid) return;
  const newGame = this.newFavorite.value;
  
  this.favoriteGames.push(this.fb.control(newGame, Validators.required));

  this.newFavorite.reset();
}
onDeleteFavorite(index: number){
  this.favoriteGames.removeAt(index);
}

onSubmit(){
  console.log(this.myForm.value);
  this.myForm.markAllAsTouched();
}

  // isValidFielInArray (formArray: FormArray, index: number){
  //   return(
  //     formArray.controls[index].errors && formArray.controls[index].touched
  //   );
  // }

}
