import { ChangeDetectionStrategy, Component, inject, input, output, signal, OnInit, DestroyRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { REGEX } from '@core/consts/RegExp';
import { SVG } from '@core/consts/SVGs';
import { fileSizeValidator } from '@pages/public/sign-up-facility/validators/fileSizeValidator';
import { fileTypeValidator } from '@pages/public/sign-up-facility/validators/fileTypeValidator';
import { Role } from '@pages/public/sign-up-facility/enums/roles.enum';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { InputComponent } from '@shared/components/input/input.component';
import { INPUT_TYPES } from '@shared/components/input/input.consts';
import { IS_DESKTOP } from '@core/tokens/tokens';
import { OptionSelectComponent } from '@shared/components/option-select/option-select.component';
import { FilterOption } from '@core/models/city.model';
import { MOCK_CITIES_DATA, MOCK_STATES_DATA } from '@shared/mocks/cities.mock';
import { APPLICATION_ROUTES } from '@core/consts/routes';
import { confirmPasswordValidator } from '@pages/public/sign-up/validators/confirmPasswordValidator';
import { ControlErrorsPipe } from '@shared/pipes/control-errors.pipe';

import { ACCEPTED_TYPES, MAX_FILE_SIZE, DEFAULT_SIGN_UP_DATA } from './consts';

@Component({
  selector: 'mdcr-sign-up-facility-forms',
  imports: [
    ButtonComponent,
    InputComponent,
    ReactiveFormsModule,
    OptionSelectComponent,
    RouterModule,
    ControlErrorsPipe,
  ],
  templateUrl: './sign-up-facility-forms.component.html',
  styleUrl: './sign-up-facility-forms.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFacilityFormsComponent implements OnInit {
  public readonly isDesktop = inject(IS_DESKTOP);

  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  public readonly SVG = SVG;
  public readonly REGEX = REGEX;
  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly INPUT_TYPES = INPUT_TYPES;
  public readonly APPLICATION_ROUTES = APPLICATION_ROUTES;
  public readonly MAX_FILE_SIZE = MAX_FILE_SIZE;
  public readonly ACCEPTED_TYPES = ACCEPTED_TYPES;
  public readonly Role = Role;

  public readonly stage = input<number>(1);
  public readonly backOutput = output<void>();
  public readonly continueOutput = output<void>();

  public readonly selectedRole = signal<Role | null>(null);
  public readonly progress = signal<number>(0);
  public readonly file = signal<File | null>(null);

  public readonly selectedState = signal<string>('');
  public readonly selectedCity = signal<string>('');

  public readonly STATES = MOCK_STATES_DATA;
  public readonly CITIES = MOCK_CITIES_DATA;

  public facilitySignUpData = DEFAULT_SIGN_UP_DATA;

  public filteredCities: FilterOption[] = [];

  public formFacilityDetails!: FormGroup;
  public formFacilityAddress!: FormGroup;
  public formPersonalInfo!: FormGroup;

  public get confirmPasswordErrors(): ValidationErrors | null {
    const control = this.formPersonalInfo.get('confirmPassword');
    return control?.touched && this.formPersonalInfo.errors?.['passwordMismatch'] ? this.formPersonalInfo.errors : null;
  }
  public hasException(form: FormGroup, controlName: string): boolean {
    const control = form.get(controlName);
    return Boolean(control?.invalid && control?.touched);
  }

  public ngOnInit(): void {
    this.initForms();
    this.initCityFilters();
    this.patchFormsFromDto();
  }

  public onStateChange(selectedState: string): void {
    this.selectedState.set(selectedState);
    this.formFacilityAddress.patchValue({ state: selectedState, city: '' });
    this.filteredCities = this.CITIES.filter((c) => c.state === selectedState).map((c) => ({
      label: c.name,
      value: c.name,
    }));
    this.selectedCity.set('');
  }

  public onCityChange(selectedCity: string): void {
    this.selectedCity.set(selectedCity);
    this.formFacilityAddress.patchValue({ city: selectedCity });
  }

  public backToMainPage(): void {
    this.router.navigate(['/']);
  }

  public backStep(): void {
    this.saveFormsToDto();
    this.backOutput.emit();
  }

  public nextStep(): void {
    const currentStage = this.stage();

    switch (currentStage) {
      case 1:
        if (this.selectedRole() === Role.PATIENT) {
          this.router.navigate(['/sign-up']);
          return;
        }
        break;

      case 2:
        this.formFacilityDetails.markAllAsTouched();
        this.formFacilityAddress.markAllAsTouched();
        if (this.formFacilityDetails.invalid || this.formFacilityAddress.invalid) return;
        break;

      case 3:
        this.formPersonalInfo.markAllAsTouched();
        if (this.formPersonalInfo.invalid) return;
        this.router.navigate(['/coming-soon']);
        break;
    }

    this.saveFormsToDto();
    this.continueOutput.emit();
  }

  public selectRole(role: Role): void {
    this.selectedRole.set(role);
  }

  public onFileChange(event: Event): void {
    const inputFiles = (event.target as HTMLInputElement).files;
    if (!inputFiles?.length) return;

    const file = inputFiles[0];
    this.formFacilityDetails.patchValue({ file });
    this.formFacilityDetails.get('file')?.updateValueAndValidity();
    this.file.set(file);
  }

  public onDeleteFile(): void {
    this.formFacilityDetails.patchValue({ file: null });
    this.formFacilityDetails.get('file')?.markAsUntouched();
    this.file.set(null);
  }

  private saveFormsToDto(): void {
    this.facilitySignUpData.facilityAddress = this.formFacilityAddress.getRawValue();
    this.facilitySignUpData.facilityDetails = {
      ...this.formFacilityDetails.getRawValue(),
      file: this.file(),
    };
    this.facilitySignUpData.personalInfo = this.formPersonalInfo.getRawValue();
  }

  private patchFormsFromDto(): void {
    this.formFacilityAddress.patchValue(this.facilitySignUpData.facilityAddress, { emitEvent: false });
    this.formFacilityDetails.patchValue(this.facilitySignUpData.facilityDetails, { emitEvent: false });
    this.formPersonalInfo.patchValue(this.facilitySignUpData.personalInfo, { emitEvent: false });
  }

  private initForms(): void {
    this.formFacilityDetails = this.fb.group({
      type: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(REGEX.facilityType),
        ],
      ],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(REGEX.facilityType),
        ],
      ],
      licenseNumber: ['', [Validators.required, Validators.pattern(REGEX.licenseNumber)]],
      issueDate: ['', [Validators.required, Validators.pattern(REGEX.date)]],
      expireDate: ['', [Validators.required, Validators.pattern(REGEX.date)]],
      file: [null, [Validators.required, fileSizeValidator(MAX_FILE_SIZE), fileTypeValidator(ACCEPTED_TYPES)]],
      phone: ['', [Validators.required, Validators.pattern(REGEX.phone)]],
      website: ['', Validators.pattern(REGEX.website)],
    });

    this.formFacilityAddress = this.fb.group({
      state: ['', Validators.required],
      city: ['', Validators.required],
      street: ['', [Validators.required, Validators.pattern(REGEX.address)]],
    });

    this.formPersonalInfo = this.fb.group(
      {
        name: ['', [Validators.required, Validators.pattern(REGEX.firstName)]],
        surname: ['', [Validators.required, Validators.pattern(REGEX.lastName)]],
        phone: ['', [Validators.required, Validators.pattern(REGEX.phone)]],
        email: ['', [Validators.required, Validators.pattern(REGEX.email)]],
        password: ['', [Validators.required, Validators.pattern(REGEX.password)]],
        confirmPassword: ['', Validators.required],
        terms: [false, Validators.requiredTrue],
      },
      { validators: [confirmPasswordValidator()] },
    );
  }

  private initCityFilters(): void {
    const initialState = this.formFacilityAddress.get('state')?.value || '';
    this.selectedState.set(initialState);

    this.formFacilityAddress
      .get('state')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((selectedState) => {
        this.selectedState.set(selectedState);

        this.filteredCities = this.CITIES.filter((c) => c.state === selectedState).map((c) => ({
          label: c.name,
          value: c.name,
        }));

        if (selectedState !== this.facilitySignUpData.facilityAddress.state) {
          this.formFacilityAddress.get('city')?.reset('');
        }
      });

    if (initialState) {
      this.filteredCities = this.CITIES.filter((c) => c.state === initialState).map((c) => ({
        label: c.name,
        value: c.name,
      }));
    }
  }
}
