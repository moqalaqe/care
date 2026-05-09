import { CAROUSEL_UNIT_STYLES } from './carousel.consts';
import { AdjustUnitsToShowModel, GetPreviewToAddModel, UnitInfo } from './carousel.model';

export const checkIfRemoveFirst = (currentOffset: number, transitionStep: number): boolean =>
  currentOffset - transitionStep > 0;

export function getAdjustedUnitsToShow(params: AdjustUnitsToShowModel): UnitInfo[] {
  let newUnitsToShow = params.unitsToShow;

  const previewToAddParams = <GetPreviewToAddModel>{
    unitsToShow: params.unitsToShow,
    unitType: params.unitType,
    moveToNext: params.moveToNext,
    initialContentLength: params.initialContentLength,
    isDesktop: params.isDesktop,
  };
  const previewToAdd = getPreviewToAdd(previewToAddParams);

  if (params.moveToNext) {
    if (checkIfRemoveFirst(params.currentOffset, params.transitionStep)) {
      newUnitsToShow.shift();
    }
    newUnitsToShow = newUnitsToShow.concat([previewToAdd]);
  } else {
    newUnitsToShow.pop();
    newUnitsToShow = [previewToAdd].concat(newUnitsToShow);
  }

  return newUnitsToShow;
}

function getPreviewToAdd(params: GetPreviewToAddModel): UnitInfo {
  if (params.moveToNext) {
    return params.unitType === CAROUSEL_UNIT_STYLES.step
      ? params.isDesktop
        ? params.unitsToShow[2]
        : params.unitsToShow[0]
      : params.unitsToShow.length === params.initialContentLength
        ? params.unitsToShow[0]
        : params.unitsToShow[1];
  }

  return params.unitType === CAROUSEL_UNIT_STYLES.step
    ? params.isDesktop
      ? params.unitsToShow[params.unitsToShow.length - 3]
      : params.unitsToShow[params.unitsToShow.length - 1]
    : params.unitsToShow.length === params.initialContentLength
      ? params.unitsToShow[params.unitsToShow.length - 1]
      : params.unitsToShow[params.unitsToShow.length - 2];
}
