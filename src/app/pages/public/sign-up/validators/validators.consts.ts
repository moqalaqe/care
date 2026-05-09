export enum ValidationErrorTypes {
  // General Errors
  REQUIRED = 'required',
  MIN_LENGTH = 'minlength',
  MAX_LENGTH = 'maxlength',
  LEADING_TRAILING_SPACE = 'leadingTrailingSpace',
  CONSECUTIVE_SPACES = 'consecutiveSpaces',
  LEADING_TRAILING_HYPHEN = 'leadingTrailingHyphen',
  CONSECUTIVE_HYPHENS = 'consecutiveHyphens',
  ADJACENT_SPACE_HYPHEN = 'adjacentSpaceHyphen',
  INVALID_CHARACTERS = 'invalidCharacters',

  // Common/Phone Number Errors
  ALREADY_IN_USE = 'alreadyInUse',
  INVALID_FORMAT = 'invalidFormat',
  INVALID_SPACES = 'invalidSpaces',
  NON_DIGIT_CHARACTERS = 'nonDigitCharacters',
  INVALID_LENGTH = 'invalidLength',

  // Last Name Errors
  LEADING_TRAILING_SPECIAL_CHAR = 'leadingTrailingSpecialChar',
  ADJACENT_SPECIAL_CHARS_OR_SPACE = 'adjacentSpecialCharsOrSpace',

  // Email Errors
  NO_SPACES = 'noSpaces',
  LOCAL_PART_LENGTH = 'localPartLength',
  INVALID_LOCAL_PART_CHARS = 'invalidLocalPartChars',
  INVALID_LOCAL_PART_CHARACTERS = 'invalidLocalPartCharacters',
  INVALID_DOMAIN = 'invalidDomain',
  DOMAIN_NAME_LENGTH = 'domainNameLength',
  INVALID_DOMAIN_NAME_CHARS = 'invalidDomainNameChars',
  INVALID_DOMAIN_NAME_CHARACTERS = 'invalidDomainNameCharacters',
  INVALID_TLD = 'invalidTld',

  // Password Errors
  LENGTH = 'length',
  STRONG_PASSWORD = 'strongPassword',
  CONSECUTIVE_CHARS = 'consecutiveChars',

  // Confirm Password Error
  PASSWORD_MISMATCH = 'passwordMismatch',
}
