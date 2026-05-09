import { CAROUSEL_UNIT_STYLES } from './carousel.consts';
import {
  MOCK_STEP_UNITS_DESKTOP,
  MOCK_STEP_UNITS_DESKTOP_NEXT,
  MOCK_STEP_UNITS_DESKTOP_NEXT_SAVE_FIRST,
  MOCK_STEP_UNITS_DESKTOP_PREV,
  MOCK_UNITS,
  MOCK_UNITS_NEXT,
  MOCK_UNITS_PREV,
  MOCK_UNITS_SAVE_FIRST,
  MOCK_UNITS_SAVE_FIRST_NEXT,
  MOCK_UNITS_SAVE_FIRST_PREV,
} from './carousel.mock';
import { AdjustUnitsToShowModel } from './carousel.model';
import { checkIfRemoveFirst, getAdjustedUnitsToShow } from './carousel.utils';

describe('checkIfRemoveFirst', () => {
  it('should return true', () => {
    const currentOffset = 140;
    const transitionStep = 70;
    const result = checkIfRemoveFirst(currentOffset, transitionStep);
    expect(result).toBe(true);
  });

  it('should return false', () => {
    const currentOffset = 20;
    const transitionStep = 70;
    const result = checkIfRemoveFirst(currentOffset, transitionStep);
    expect(result).toBe(false);
  });
});

describe('getAdjustedUnitsToShow', () => {
  // isDesktop affects only steps
  it('should return right newUnitsToShow for: card, moveToNext, units with initial length, should delete first', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.card,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_NEXT;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: card, moveToNext, units with initial length, should not delete first', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.card,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 20,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_SAVE_FIRST;
    expect(newUnits).toEqual(expectedResult);
  });

  // there's no way 'should not delete fist' situation would appear twice; 'units with not initial length' reffers that this situation already appeared
  it('should return right newUnitsToShow for: card, moveToNext, units with not initial length, should delete first', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS_SAVE_FIRST],
      unitType: CAROUSEL_UNIT_STYLES.card,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_SAVE_FIRST_NEXT;
    expect(newUnits).toEqual(expectedResult);
  });

  // should or not delete first can happen only for moveToNext
  it('should return right newUnitsToShow for: card, moveToPrev, units with initial length', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.card,
      moveToNext: false,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_PREV;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: card, moveToPrev, units with not initial length', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS_SAVE_FIRST],
      unitType: CAROUSEL_UNIT_STYLES.card,
      moveToNext: false,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_SAVE_FIRST_PREV;
    expect(newUnits).toEqual(expectedResult);
  });

  // initialContentLength affects only cards
  it('should return right newUnitsToShow for: step, moveToNext, desktop, should delete first', () => {
    const params = {
      unitsToShow: [...MOCK_STEP_UNITS_DESKTOP],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_STEP_UNITS_DESKTOP_NEXT;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: step, moveToNext, desktop, should not delete first', () => {
    const params = {
      unitsToShow: [...MOCK_STEP_UNITS_DESKTOP],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 0,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_STEP_UNITS_DESKTOP_NEXT_SAVE_FIRST;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: step, moveToNext, not desktop, should delete first', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: false,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_NEXT;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: step, moveToNext, not desktop, should not delete first', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: true,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: false,
      currentOffset: 0,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_SAVE_FIRST;
    expect(newUnits).toEqual(expectedResult);
  });

  // should or not delete first can happen only for moveToNext
  it('should return right newUnitsToShow for: step, moveToPrev, desktop', () => {
    const params = {
      unitsToShow: [...MOCK_STEP_UNITS_DESKTOP],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: false,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: true,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_STEP_UNITS_DESKTOP_PREV;
    expect(newUnits).toEqual(expectedResult);
  });

  it('should return right newUnitsToShow for: step, moveToPrev, not desktop', () => {
    const params = {
      unitsToShow: [...MOCK_UNITS],
      unitType: CAROUSEL_UNIT_STYLES.step,
      moveToNext: false,
      initialContentLength: MOCK_UNITS.length,
      isDesktop: false,
      currentOffset: 140,
      transitionStep: 70,
    } as AdjustUnitsToShowModel;

    const newUnits = getAdjustedUnitsToShow(params);
    const expectedResult = MOCK_UNITS_PREV;
    expect(newUnits).toEqual(expectedResult);
  });
});
