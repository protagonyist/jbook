import produce from "immer";
import { ActionType } from "../action-types";
import { Action } from "../actions";
import { Cell } from "../cell";

interface CellsState {
    loading: boolean;
    error: string | null;
    order: string[];
    data: {
        [key: string]: Cell;
    };
}

const initialState: CellsState = {
    loading: false,
    error: null,
    order: [],
    data: {}
}

const reducer = produce((state: CellsState = initialState, action: Action): CellsState => {
    switch (action.type) {
        case ActionType.DELETE_CELL: {
            delete state.data[action.payload];
            state.order = state.order.filter(item => item !== action.payload);
            return state;
        }
        case ActionType.UPDATE_CELL: {
            const { id, content } = action.payload;
            state.data[id].content = content;
            return state;
        }
        case ActionType.MOVE_CELL: {
            const { direction } = action.payload;
            const cellIndex = state.order.indexOf(action.payload.id);
            if (
                cellIndex === -1 ||
                (direction === 'up' && cellIndex === 0) ||
                (direction === 'down' && cellIndex === state.order.length - 1)
            ) { return state; }
            const targetCellIndex = direction === 'up' ? cellIndex - 1 : cellIndex + 1;
            const targetCell = state.order[targetCellIndex];
            state.order[targetCellIndex] = action.payload.id;
            state.order[cellIndex] = targetCell;
            return state;
        }
        case ActionType.INSERT_CELL_AFTER: {
            const { type } = action.payload;
            const newCell: Cell = {
                id: crypto.randomUUID(),
                type: type,
                content: ''
            };
            state.data[newCell.id] = newCell;
            const cellIndex = action.payload.id ? state.order.indexOf(action.payload.id) : -1;
            state.order.splice(cellIndex + 1, 0, newCell.id);
            return state;
        }
        case ActionType.FETCH_CELLS: {
            state.loading = true;
            state.error = null;
            return state;
        }
        case ActionType.FETCH_CELLS_COMPLETE: {
            state.order = action.payload.map((cell) => cell.id);
            state.data = action.payload.reduce<CellsState['data']>(
                (data, cell) => {
                    data[cell.id] = cell;
                    return data
                },
                {}
            )
            state.loading = false;
            state.error = null;
            return state;
        }
        case ActionType.FETCH_CELLS_ERROR: {
            state.loading = false;
            state.error = action.payload;
            return state;
        }
        case ActionType.SAVE_CELLS_ERROR: {
            state.error = action.payload;
            return state;
        }
        default:
            return state;
    }
}, initialState)

export default reducer;