import { Component, input, OnChanges, Self, SimpleChanges } from '@angular/core';
import { ControlValueAccessor, FormControl, NgControl, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash, faSpinner } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-text-input',
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: './text-input.html',
  styleUrl: './text-input.scss',
})
export class TextInput implements ControlValueAccessor, OnChanges {
  inputType = input<string>('text');
  color = input<string>();
  isTransparent = input<boolean>(false);
  label = input.required<string>();
  showValidation = input<boolean>(true);
  type = 'text';
  showLoader = input<boolean>(true);

  // Font Awesome icons
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faSpinner = faSpinner;

  constructor(@Self() public ngControl: NgControl) {
    this.ngControl.valueAccessor = this;
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.type = this.inputType();
  }
  writeValue(obj: any): void {}
  registerOnChange(fn: any): void {}
  registerOnTouched(fn: any): void {}
  setDisabledState?(isDisabled: boolean): void {}
  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  toggleIcon() {
    if (this.type == 'password') {
      this.type = 'text';
    } else {
      this.type = 'password';
    }
  }
}
