import { combineReducers } from 'redux';
import CellsReducer from './cells-reducer';
import BundlesReducer from './bundles-reducer';


const reducers = combineReducers({
    cells: CellsReducer,
    bundles: BundlesReducer
});

export default reducers;

export type RootState = ReturnType<typeof reducers>