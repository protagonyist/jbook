import { ActionType } from "../action-types";
import { Action, Direction } from "../actions";
import { Cell, CellTypes } from "../cell";
import { Dispatch } from "redux";
import { RootState } from "../reducers";
import bundle from '../../bundler';
import axios from 'axios';


export const updateCell = (id: string, content: string): Extract<Action, { type: ActionType.UPDATE_CELL }> => {
    return {
        type: ActionType.UPDATE_CELL,
        payload: {
            id: id,
            content: content
        }
    }
};

export const deleteCell = (id: string): Extract<Action, { type: ActionType.DELETE_CELL }> => {
    return {
        type: ActionType.DELETE_CELL,
        payload: id
    }
};

export const moveCell = (id: string, direction: Direction): Extract<Action, { type: ActionType.MOVE_CELL }> => {
    return {
        type: ActionType.MOVE_CELL,
        payload: {
            id: id,
            direction: direction
        }
    }
};

export const insertCellAfter = (id: string | null, cellType: CellTypes): Extract<Action, { type: ActionType.INSERT_CELL_AFTER }> => {
    return {
        type: ActionType.INSERT_CELL_AFTER,
        payload: {
            id: id,
            type: cellType
        }
    }
};

export const createBundle = (cellId: string, input: string) => {
    return async (dispatch: Dispatch<Action>) => {
        dispatch({
            type: ActionType.BUNDLE_START,
            payload: {
                cellId
            }
        });

        const result = await bundle(input);

        dispatch({
            type: ActionType.BUNDLE_COMPLETE,
            payload: {
                cellId,
                bundle: result
            }
        });
    }
};

export const fetchCells = () => {
    return async (dispatch: Dispatch<Action>) => {
        dispatch({ type: ActionType.FETCH_CELLS });

        try {
            const { data }: { data: Cell[] } = await axios.get('/cells');

            dispatch({ type: ActionType.FETCH_CELLS_COMPLETE, payload: data })
        } catch (err) {
            if (err instanceof Error) {
                dispatch({
                    type: ActionType.FETCH_CELLS_ERROR,
                    payload: err.message
                });
            }
        }
    }
}

export const saveCells = () => {
    return async (dispatch: Dispatch<Action>, getState: () => RootState) => {
        const { cells: { data, order } } = getState();
        const cells = order.map(id => data[id]);
        try {
            await axios.post('/cells', { cells: cells });
        } catch (err) {
            if (err instanceof Error) {
                dispatch({
                    type: ActionType.SAVE_CELLS_ERROR,
                    payload: err.message
                });
            }
        }
    }
}