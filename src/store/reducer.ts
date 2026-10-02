import { combineReducers } from '@reduxjs/toolkit';
import {
  feedFormulasBuilderReducer,
  feedLogsBuilderReducer,
  physicalTherapyExercisesBuilderReducer,
  therapyExerciseImportBuilderReducer,
  therapyExercisesBuilderReducer,
} from './builders';
import {
  currentFeedFormulaReducer,
  currentFeedLogReducer,
  currentPhysicalTherapyExerciseReducer,
  currentTherapyExerciseReducer,
} from './current';
import {
  feedFormulasReducer,
  feedLogsReducer,
  physicalTherapyExercisesReducer,
  physicalTherapySetsReducer,
  speechTherapyConsumptionReducer,
  therapyExerciseImportAiExchangesReducer,
  therapyExerciseLogsReducer,
  therapyExercisesReducer,
} from './dumps';

export const rootReducer = combineReducers({
  therapyExercises: therapyExercisesReducer,
  therapyExerciseLogs: therapyExerciseLogsReducer,
  feedFormulas: feedFormulasReducer,
  feedLogs: feedLogsReducer,
  physicalTherapyExercises: physicalTherapyExercisesReducer,
  physicalTherapySets: physicalTherapySetsReducer,
  speechTherapyConsumption: speechTherapyConsumptionReducer,
  therapyExerciseImportAiExchanges: therapyExerciseImportAiExchangesReducer,
  therapyExerciseImportBuilder: therapyExerciseImportBuilderReducer,
  therapyExercisesBuilder: therapyExercisesBuilderReducer,
  feedFormulasBuilder: feedFormulasBuilderReducer,
  feedLogsBuilder: feedLogsBuilderReducer,
  physicalTherapyExercisesBuilder: physicalTherapyExercisesBuilderReducer,
  currentTherapyExercise: currentTherapyExerciseReducer,
  currentFeedFormula: currentFeedFormulaReducer,
  currentFeedLog: currentFeedLogReducer,
  currentPhysicalTherapyExercise: currentPhysicalTherapyExerciseReducer,
});
